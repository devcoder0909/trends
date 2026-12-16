import fs from 'node:fs/promises';
import path from 'node:path';

const SITE_HOST = 'trendingrightnow.online';
const SITE_URL = `https://${SITE_HOST}`;
const INDEXNOW_KEY = '8f3c9a4e1b7d42c6a90e5d2f18c4b7a3';
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH_SIZE = 10000;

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
  if (childSitemaps.length === 0) {
    return extractLocs(indexXml);
  }

  const urls = new Set();
  for (const smUrl of childSitemaps) {
    const res = await fetch(smUrl);
    if (!res.ok) {
      throw new Error(`Failed to fetch section sitemap ${smUrl}: HTTP ${res.status}`);
    }
    const xml = await res.text();
    for (const loc of extractLocs(xml)) {
      urls.add(loc);
    }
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
    for (const loc of extractLocs(xml)) {
      urls.add(loc);
    }
  }
  return Array.from(urls);
}

async function submitBatch(urlList) {
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: SITE_HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });
  const body = await res.text();
  if (!res.ok) {
    throw new Error(`IndexNow submission failed (HTTP ${res.status}): ${body || 'No response body'}`);
  }
  return { status: res.status, body };
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const isDryRun = args.has('--dry-run');
  const useLocal = args.has('--local');

  const urls = useLocal ? await collectUrlsFromLocalOut() : await collectUrlsFromRemote();
  if (urls.length === 0) {
    throw new Error('No URLs found in sitemaps.');
  }

  console.log(`Collected ${urls.length} indexable URLs (${useLocal ? 'local out/' : SITE_URL}).`);

  if (isDryRun) {
    console.log('Dry run enabled. Sample URLs:', urls.slice(0, 5));
    return;
  }

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const { status } = await submitBatch(batch);
    console.log(`Submitted batch ${Math.floor(i / BATCH_SIZE) + 1} (${batch.length} URLs) -> HTTP ${status}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
