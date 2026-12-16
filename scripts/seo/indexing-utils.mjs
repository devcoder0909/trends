import fs from 'node:fs/promises';
import path from 'node:path';

export const SITE_HOST = 'trendingrightnow.online';
export const SITE_URL = `https://${SITE_HOST}`;
export const STATE_PATH = path.resolve('data/seo/indexing-state.json');
export const MANIFEST_PATH = path.resolve('data/seo/sitemap-manifest.json');

export function extractLocs(xml) {
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/gi)).map((m) => m[1].trim());
}

export async function collectUrlsFromRemote() {
  const indexRes = await fetch(`${SITE_URL}/sitemap.xml`, { cache: 'no-store' });
  if (!indexRes.ok) {
    throw new Error(`Failed to fetch ${SITE_URL}/sitemap.xml: HTTP ${indexRes.status}`);
  }
  const indexXml = await indexRes.text();
  const childSitemaps = extractLocs(indexXml);
  if (childSitemaps.length === 0) return extractLocs(indexXml);

  const urls = new Set();
  for (const smUrl of childSitemaps) {
    const res = await fetch(smUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Failed to fetch ${smUrl}: HTTP ${res.status}`);
    for (const loc of extractLocs(await res.text())) urls.add(loc);
  }
  return Array.from(urls);
}

export async function collectUrlsFromLocalOut() {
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

export async function loadManifestHashes() {
  try {
    const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const hashes = {};
    for (const [routePath, entry] of Object.entries(parsed)) {
      if (entry && typeof entry === 'object' && typeof entry.hash === 'string') {
        hashes[`${SITE_URL}${routePath}`] = entry.hash;
      }
    }
    return hashes;
  } catch {
    return {};
  }
}

export async function loadState() {
  try {
    const raw = await fs.readFile(STATE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      submittedAt: parsed.submittedAt && typeof parsed.submittedAt === 'object' ? parsed.submittedAt : {},
      submittedHashes:
        parsed.submittedHashes && typeof parsed.submittedHashes === 'object' ? parsed.submittedHashes : {},
      indexNowSubmittedAt:
        parsed.indexNowSubmittedAt && typeof parsed.indexNowSubmittedAt === 'object'
          ? parsed.indexNowSubmittedAt
          : {},
      indexNowHashes:
        parsed.indexNowHashes && typeof parsed.indexNowHashes === 'object' ? parsed.indexNowHashes : {},
    };
  } catch {
    return {
      submittedAt: {},
      submittedHashes: {},
      indexNowSubmittedAt: {},
      indexNowHashes: {},
    };
  }
}

export async function saveState(state) {
  await fs.mkdir(path.dirname(STATE_PATH), { recursive: true });
  await fs.writeFile(STATE_PATH, JSON.stringify(state, null, 2) + '\n', 'utf8');
}

export function normalizeTargetUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const cleanPath = trimmed === '/' ? '/' : `/${trimmed.replace(/^\/+|\/+$/g, '')}/`;
  return `${SITE_URL}${cleanPath}`;
}

export function parseCliArgs(argv) {
  const isDryRun = argv.includes('--dry-run');
  const useLocal = argv.includes('--local');
  const changedOnly = argv.includes('--changed-only');
  const waitLive = argv.includes('--wait-live');
  const limitArg = argv.find((a) => a.startsWith('--limit='));
  const limit = limitArg ? Number(limitArg.split('=')[1]) : null;
  const waitArg = argv.find((a) => a.startsWith('--wait-seconds='));
  const waitSeconds = waitArg ? Number(waitArg.split('=')[1]) : 240;
  const urlsArg = argv.find((a) => a.startsWith('--urls='));
  const explicitUrls = urlsArg
    ? Array.from(
        new Set(
          urlsArg
            .slice('--urls='.length)
            .split(',')
            .map(normalizeTargetUrl)
            .filter(Boolean),
        ),
      )
    : [];

  return {
    isDryRun,
    useLocal,
    changedOnly,
    waitLive,
    waitSeconds: Number.isFinite(waitSeconds) && waitSeconds > 0 ? waitSeconds : 240,
    limit: limit && Number.isFinite(limit) && limit > 0 ? limit : null,
    explicitUrls,
  };
}

/**
 * Selects URLs in strict priority order:
 * 1) Explicit --urls (e.g., freshly pushed news posts / pages)
 * 2) Never-submitted URLs (missing from submittedAt)
 * 3) Modified URLs (manifest hash changed since last submission)
 * 4) Oldest-submitted URLs (only when changedOnly is false — daily loop)
 */
export function selectUrlsToSubmit({
  allUrls,
  submittedAt,
  submittedHashes = {},
  manifestHashes = {},
  explicitUrls = [],
  changedOnly = false,
  limit = Infinity,
}) {
  const explicitSet = new Set(explicitUrls);
  const allSet = new Set([...allUrls, ...explicitUrls]);

  const prioritizedExplicit = [];
  const neverSubmitted = [];
  const hashChanged = [];
  const previouslySubmitted = [];

  for (const url of allSet) {
    if (explicitSet.has(url)) {
      prioritizedExplicit.push(url);
      continue;
    }
    const ts = submittedAt[url];
    const currentHash = manifestHashes[url];
    const prevHash = submittedHashes[url];

    if (!ts) {
      neverSubmitted.push(url);
    } else if (currentHash && prevHash && currentHash !== prevHash) {
      hashChanged.push(url);
    } else if (!changedOnly) {
      previouslySubmitted.push({ url, ts });
    }
  }

  previouslySubmitted.sort((a, b) => a.ts.localeCompare(b.ts) || a.url.localeCompare(b.url));

  const ordered = [
    ...prioritizedExplicit,
    ...neverSubmitted,
    ...hashChanged,
    ...previouslySubmitted.map((item) => item.url),
  ];

  const selected = ordered.slice(0, limit);
  const freshAndChangedCount =
    prioritizedExplicit.length + neverSubmitted.length + hashChanged.length;

  return {
    selected,
    explicitCount: prioritizedExplicit.length,
    unsubmittedCount: neverSubmitted.length,
    changedCount: hashChanged.length,
    loopedCount: Math.max(0, selected.length - freshAndChangedCount),
  };
}

export async function waitForUrlsLive(urls, maxWaitSeconds = 240, intervalMs = 15000) {
  if (urls.length === 0) return urls;
  const deadline = Date.now() + maxWaitSeconds * 1000;
  const pending = new Set(urls);

  while (pending.size > 0) {
    for (const url of Array.from(pending)) {
      try {
        const res = await fetch(url, { method: 'HEAD', redirect: 'follow', cache: 'no-store' });
        if (res.ok) {
          pending.delete(url);
        } else if (res.status === 405) {
          const getRes = await fetch(url, { method: 'GET', redirect: 'follow', cache: 'no-store' });
          if (getRes.ok) pending.delete(url);
        }
      } catch {
        // Retry until deadline
      }
    }

    if (pending.size === 0) break;
    if (Date.now() >= deadline) {
      console.warn(
        `Timed out waiting for ${pending.size} URL(s) to go live (skipping non-200):`,
        Array.from(pending).slice(0, 5),
      );
      break;
    }

    console.log(`Waiting for ${pending.size} new/updated URL(s) to return HTTP 200 after deploy...`);
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  return urls.filter((url) => !pending.has(url));
}
