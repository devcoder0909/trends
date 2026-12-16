import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = 'https://trendingrightnow.online';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const INDEXING_ENDPOINT = 'https://indexing.googleapis.com/v3/urlNotifications:publish';
const STATE_PATH = path.resolve('data/seo/indexing-state.json');
const DEFAULT_DAILY_LIMIT = 200;

function extractLocs(xml) {
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/gi)).map((m) => m[1].trim());
}

async function collectUrlsFromRemote() {
  const indexRes = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!indexRes.ok) {
    throw new Error(`Failed to fetch ${SITE_URL}/sitemap.xml: HTTP ${indexRes.status}`);
  }
  const indexXml = await indexRes.text();
  const childSitemaps = extractLocs(indexXml);
  if (childSitemaps.length === 0) return extractLocs(indexXml);

  const urls = new Set();
  for (const smUrl of childSitemaps) {
    const res = await fetch(smUrl);
    if (!res.ok) throw new Error(`Failed to fetch ${smUrl}: HTTP ${res.status}`);
    for (const loc of extractLocs(await res.text())) urls.add(loc);
  }
  return Array.from(urls);
}

async function collectUrlsFromLocalOut() {
  const outDir = path.resolve('out');
  const indexXml = await fs.readFile(path.join(outDir, 'sitemap.xml'), 'utf8');
  const childSitemaps = extractLocs(indexXml);
  const urls = new Set();
  for (const smUrl of childSitemaps) {
    const filename = new URL(smUrl).pathname.replace(/^\//, '');
    const xml = await fs.readFile(path.join(outDir, filename), 'utf8');
    for (const loc of extractLocs(xml)) urls.add(loc);
  }
  return Array.from(urls);
}

async function loadState() {
  try {
    const raw = await fs.readFile(STATE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return { submittedAt: parsed.submittedAt && typeof parsed.submittedAt === 'object' ? parsed.submittedAt : {} };
  } catch {
    return { submittedAt: {} };
  }
}

async function saveState(state) {
  await fs.mkdir(path.dirname(STATE_PATH), { recursive: true });
  await fs.writeFile(STATE_PATH, JSON.stringify(state, null, 2) + '\n', 'utf8');
}

function prioritizeUrls(allUrls, submittedAt, limit) {
  const neverSubmitted = [];
  const previouslySubmitted = [];

  for (const url of allUrls) {
    const ts = submittedAt[url];
    if (!ts) {
      neverSubmitted.push(url);
    } else {
      previouslySubmitted.push({ url, ts });
    }
  }

  // Oldest-submitted URLs loop next after all unindexed/new URLs are queued first
  previouslySubmitted.sort((a, b) => a.ts.localeCompare(b.ts) || a.url.localeCompare(b.url));

  const ordered = [
    ...neverSubmitted,
    ...previouslySubmitted.map((item) => item.url),
  ];

  return {
    selected: ordered.slice(0, limit),
    unsubmittedCount: neverSubmitted.length,
    loopedCount: Math.max(0, Math.min(limit, ordered.length) - neverSubmitted.length),
  };
}

function base64Url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getGoogleAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64Url(
    JSON.stringify({
      iss: serviceAccount.client_email,
      scope: 'https://www.googleapis.com/auth/indexing',
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    }),
  );
  const unsigned = `${header}.${payload}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  const signature = base64Url(signer.sign(serviceAccount.private_key));
  const assertion = `${unsigned}.${signature}`;

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`Google OAuth token exchange failed: ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function publishUrl(url, accessToken) {
  const res = await fetch(INDEXING_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ url, type: 'URL_UPDATED' }),
  });
  const text = await res.text();
  return { ok: res.ok, status: res.status, body: text };
}

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes('--dry-run');
  const useLocal = args.includes('--local');
  const limitArg = args.find((a) => a.startsWith('--limit='));
  const limit = limitArg ? Number(limitArg.split('=')[1]) : DEFAULT_DAILY_LIMIT;

  const allUrls = useLocal ? await collectUrlsFromLocalOut() : await collectUrlsFromRemote();
  const state = await loadState();
  const { selected, unsubmittedCount, loopedCount } = prioritizeUrls(allUrls, state.submittedAt, limit);

  console.log(
    `Total URLs: ${allUrls.length} | Unsubmitted-first: ${Math.min(unsubmittedCount, limit)} | Looped oldest: ${loopedCount} | Batch: ${selected.length}`,
  );

  if (isDryRun) {
    console.log('Dry run enabled. First 5 queued URLs:', selected.slice(0, 5));
    return;
  }

  const rawKey = process.env.GOOGLE_INDEXING_KEY_JSON;
  if (!rawKey) {
    throw new Error('Missing GOOGLE_INDEXING_KEY_JSON environment variable (Service Account JSON).');
  }
  const serviceAccount = JSON.parse(rawKey);
  if (!serviceAccount.client_email || !serviceAccount.private_key) {
    throw new Error('Invalid GOOGLE_INDEXING_KEY_JSON: missing client_email or private_key.');
  }

  const accessToken = await getGoogleAccessToken(serviceAccount);
  let okCount = 0;
  let failCount = 0;

  for (const url of selected) {
    const res = await publishUrl(url, accessToken);
    if (res.ok) {
      okCount++;
      state.submittedAt[url] = new Date().toISOString();
    } else {
      failCount++;
      console.error(`FAIL [${res.status}] ${url}: ${res.body}`);
      if (res.status === 429) {
        console.error('Daily Google Indexing API quota reached (HTTP 429). Saving progress and stopping batch.');
        break;
      }
    }
  }

  await saveState(state);
  console.log(`Google Indexing API complete: ${okCount} succeeded, ${failCount} failed.`);
  if (okCount === 0 && failCount > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
