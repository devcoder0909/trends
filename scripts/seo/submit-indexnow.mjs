import {
  collectUrlsFromLocalOut,
  collectUrlsFromRemote,
  loadManifestHashes,
  loadState,
  parseCliArgs,
  saveState,
  selectUrlsToSubmit,
  SITE_HOST,
  SITE_URL,
  waitForUrlsLive,
} from './indexing-utils.mjs';

const INDEXNOW_KEY = '8f3c9a4e1b7d42c6a90e5d2f18c4b7a3';
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH_SIZE = 10000;

const BING_SUBMIT_ENDPOINT = 'https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch';

async function submitBingWebmasterBatch(urlList, apiKey) {
  const endpoint = `${BING_SUBMIT_ENDPOINT}?apikey=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ siteUrl: SITE_URL, urlList }),
  });
  const body = await res.text();
  if (!res.ok) {
    console.warn(`Bing Webmaster API warning (HTTP ${res.status}): ${body.slice(0, 200)}`);
    return { ok: false, status: res.status };
  }
  return { ok: true, status: res.status };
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
  const opts = parseCliArgs(process.argv.slice(2));
  const allUrls = opts.useLocal ? await collectUrlsFromLocalOut() : await collectUrlsFromRemote();
  if (allUrls.length === 0 && opts.explicitUrls.length === 0) {
    throw new Error('No URLs found in sitemaps.');
  }

  const [state, manifestHashes] = await Promise.all([loadState(), loadManifestHashes()]);
  const { selected, explicitCount, unsubmittedCount, changedCount } = selectUrlsToSubmit({
    allUrls,
    submittedAt: state.indexNowSubmittedAt,
    submittedHashes: state.indexNowHashes,
    manifestHashes,
    explicitUrls: opts.explicitUrls,
    changedOnly: opts.changedOnly,
    limit: opts.limit ?? Infinity,
  });

  console.log(
    `[IndexNow] Total: ${allUrls.length} | Explicit new: ${explicitCount} | Unsubmitted: ${unsubmittedCount} | Changed: ${changedCount} | Batch: ${selected.length} (${opts.useLocal ? 'local out/' : SITE_URL}${opts.changedOnly ? ', changed-only' : ''})`,
  );

  if (selected.length === 0) {
    console.log('No new or updated URLs require IndexNow submission.');
    return;
  }

  if (opts.isDryRun) {
    console.log('Dry run enabled. First 10 queued URLs:', selected.slice(0, 10));
    return;
  }

  let toSubmit = selected;
  if (opts.waitLive) {
    const waitTargets =
      opts.explicitUrls.length > 0 && selected.length > 25 ? opts.explicitUrls : selected.slice(0, 25);
    const liveTargets = new Set(await waitForUrlsLive(waitTargets, opts.waitSeconds));
    toSubmit = selected.filter((u) => !waitTargets.includes(u) || liveTargets.has(u));
    if (toSubmit.length === 0) {
      console.log('No target URLs returned HTTP 200 within wait window; skipping IndexNow submission.');
      return;
    }
  }

  for (let i = 0; i < toSubmit.length; i += BATCH_SIZE) {
    const batch = toSubmit.slice(i, i + BATCH_SIZE);
    const { status } = await submitBatch(batch);
    const nowIso = new Date().toISOString();
    for (const url of batch) {
      state.indexNowSubmittedAt[url] = nowIso;
      if (manifestHashes[url]) {
        state.indexNowHashes[url] = manifestHashes[url];
      }
    }
    console.log(`Submitted IndexNow batch ${Math.floor(i / BATCH_SIZE) + 1} (${batch.length} URLs) -> HTTP ${status}`);
  }

  const bingApiKey = process.env.BING_WEBMASTER_API_KEY;
  if (bingApiKey) {
    const bingBatch = toSubmit.slice(0, 100);
    const bingRes = await submitBingWebmasterBatch(bingBatch, bingApiKey);
    if (bingRes.ok) {
      console.log(`Submitted Bing Webmaster batch (${bingBatch.length} URLs) -> HTTP ${bingRes.status}`);
    }
  }

  await saveState(state);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
