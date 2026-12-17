import crypto from 'node:crypto';
import {
  collectUrlsFromLocalOut,
  collectUrlsFromRemote,
  loadManifestHashes,
  loadState,
  parseCliArgs,
  saveState,
  selectUrlsToSubmit,
  SITE_URL,
  waitForUrlsLive,
} from './indexing-utils.mjs';

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const INDEXING_ENDPOINT = 'https://indexing.googleapis.com/v3/urlNotifications:publish';
const DEFAULT_DAILY_LIMIT = 200;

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
  const argv = process.argv.slice(2);
  if (!argv.includes('--confirm-jobposting-or-livestream')) {
    console.warn(
      '[BLOCKED BY POLICY] Google Indexing API v3 (indexing.googleapis.com) is restricted exclusively to JobPosting and livestream BroadcastEvent pages.\n' +
        'Ordinary education, college, course, board, and exam URLs must NOT be submitted here.\n' +
        'Use the compliant Search Console workflow instead:\n' +
        '  npm run seo:audit\n' +
        '  npm run seo:gsc-sync\n' +
        '  npm run seo:indexnow\n' +
        'Pass --confirm-jobposting-or-livestream only if submitting eligible JobPosting or BroadcastEvent URLs.',
    );
    return;
  }
  const opts = parseCliArgs(argv);
  const limit = opts.limit ?? DEFAULT_DAILY_LIMIT;

  const allUrls = opts.useLocal ? await collectUrlsFromLocalOut() : await collectUrlsFromRemote();
  const [state, manifestHashes] = await Promise.all([loadState(), loadManifestHashes()]);

  const { selected, explicitCount, unsubmittedCount, changedCount, loopedCount } = selectUrlsToSubmit({
    allUrls,
    submittedAt: state.submittedAt,
    submittedHashes: state.submittedHashes,
    manifestHashes,
    explicitUrls: opts.explicitUrls,
    changedOnly: opts.changedOnly,
    limit,
  });

  console.log(
    `[Google Indexing] Total: ${allUrls.length} | Explicit new: ${explicitCount} | Unsubmitted: ${unsubmittedCount} | Changed: ${changedCount} | Looped: ${loopedCount} | Batch: ${selected.length} (${opts.useLocal ? 'local out/' : SITE_URL}${opts.changedOnly ? ', changed-only' : ''})`,
  );

  if (selected.length === 0) {
    console.log('No new or updated URLs require Google Indexing submission.');
    return;
  }

  if (opts.isDryRun) {
    console.log('Dry run enabled. First 10 queued URLs:', selected.slice(0, 10));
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

  let toPublish = selected;
  if (opts.waitLive) {
    const waitTargets =
      opts.explicitUrls.length > 0 && selected.length > 25 ? opts.explicitUrls : selected.slice(0, 25);
    const liveTargets = new Set(await waitForUrlsLive(waitTargets, opts.waitSeconds));
    toPublish = selected.filter((u) => !waitTargets.includes(u) || liveTargets.has(u));
    if (toPublish.length === 0) {
      console.log('No target URLs returned HTTP 200 within wait window; skipping submission.');
      return;
    }
  }

  const accessToken = await getGoogleAccessToken(serviceAccount);
  let okCount = 0;
  let failCount = 0;

  for (const url of toPublish) {
    const res = await publishUrl(url, accessToken);
    if (res.ok) {
      okCount++;
      state.submittedAt[url] = new Date().toISOString();
      if (manifestHashes[url]) {
        state.submittedHashes[url] = manifestHashes[url];
      }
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
