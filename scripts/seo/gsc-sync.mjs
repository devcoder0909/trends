import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { extractLocs, SITE_URL } from './indexing-utils.mjs';
import { QUEUE_PATH, runIndexingAudit, SUMMARY_PATH } from './indexing-audit.mjs';

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GSC_SCOPE = 'https://www.googleapis.com/auth/webmasters';
const WEBMASTERS_BASE = 'https://www.googleapis.com/webmasters/v3';
const INSPECT_URL = 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect';
const DEFAULT_INSPECT_LIMIT = 400;
const INSPECT_DELAY_MS = 200;

const STALE_SITEMAP_SUFFIXES = [
  '/news-sitemap.xml',
  '/sitemap-boards.xm',
  '/sitemap_index.xml',
  '/post-sitemap.xml',
  '/page-sitemap.xml',
];

function base64Url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function parseArgs(argv) {
  const isDryRun = argv.includes('--dry-run');
  const useLocal = argv.includes('--local');
  const skipInspect = argv.includes('--skip-inspect');
  const limitArg = argv.find((a) => a.startsWith('--inspect-limit='));
  const rawLimit = limitArg ? Number(limitArg.slice('--inspect-limit='.length)) : DEFAULT_INSPECT_LIMIT;
  const inspectLimit = Number.isFinite(rawLimit) && rawLimit >= 0 ? Math.floor(rawLimit) : DEFAULT_INSPECT_LIMIT;
  return { isDryRun, useLocal, skipInspect, inspectLimit };
}

async function getAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64Url(
    JSON.stringify({
      iss: serviceAccount.client_email,
      scope: GSC_SCOPE,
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
    throw new Error(`Google OAuth token exchange failed (HTTP ${res.status}): ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function discoverProperty(accessToken) {
  if (process.env.GSC_SITE_URL) {
    return process.env.GSC_SITE_URL.trim();
  }
  const res = await fetch(`${WEBMASTERS_BASE}/sites`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`Failed to list Search Console properties (HTTP ${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  const entries = Array.isArray(data.siteEntry) ? data.siteEntry : [];
  const host = new URL(SITE_URL).hostname;
  const candidates = [`${SITE_URL}/`, `sc-domain:${host}`, SITE_URL];
  for (const candidate of candidates) {
    const match = entries.find((e) => e.siteUrl === candidate);
    if (match) return match.siteUrl;
  }
  throw new Error(
    `Service account does not have access to ${SITE_URL}/ or sc-domain:${host}. Accessible properties: ${entries.map((e) => e.siteUrl).join(', ') || 'none'}. Add the service account email as Owner or Full user in Google Search Console.`,
  );
}

async function collectSitemapUrls(useLocal) {
  const indexUrl = `${SITE_URL}/sitemap.xml`;
  let indexXml = '';
  if (useLocal) {
    indexXml = await fs.readFile(path.resolve('out/sitemap.xml'), 'utf8');
  } else {
    const res = await fetch(indexUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Failed to fetch ${indexUrl}: HTTP ${res.status}`);
    indexXml = await res.text();
  }
  const children = extractLocs(indexXml);
  return [indexUrl, ...children];
}

async function submitSitemap(siteUrl, feedPath, accessToken) {
  const endpoint = `${WEBMASTERS_BASE}/sites/${encodeURIComponent(siteUrl)}/sitemaps/${encodeURIComponent(feedPath)}`;
  const res = await fetch(endpoint, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (res.ok) return { ok: true, status: res.status };
  return { ok: false, status: res.status, body: await res.text() };
}

async function deleteSitemap(siteUrl, feedPath, accessToken) {
  const endpoint = `${WEBMASTERS_BASE}/sites/${encodeURIComponent(siteUrl)}/sitemaps/${encodeURIComponent(feedPath)}`;
  const res = await fetch(endpoint, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return { ok: res.ok, status: res.status };
}

async function fetchSearchAnalyticsSummary(siteUrl, accessToken) {
  const endDate = new Date().toISOString().slice(0, 10);
  const startDate = new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10);
  const endpoint = `${WEBMASTERS_BASE}/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      startDate,
      endDate,
      dimensions: ['page'],
      rowLimit: 25,
    }),
  });
  if (!res.ok) return null;
  try {
    const data = await res.json();
    const rows = Array.isArray(data.rows) ? data.rows : [];
    const totalsRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ startDate, endDate }),
    });
    const totalsData = totalsRes.ok ? await totalsRes.json() : null;
    const totalsRow = totalsData?.rows?.[0];
    return {
      startDate,
      endDate,
      totalClicks: totalsRow ? Number(totalsRow.clicks || 0) : rows.reduce((s, r) => s + Number(r.clicks || 0), 0),
      totalImpressions: totalsRow
        ? Number(totalsRow.impressions || 0)
        : rows.reduce((s, r) => s + Number(r.impressions || 0), 0),
      topPages: rows.slice(0, 10).map((r) => ({
        page: r.keys?.[0] || '',
        clicks: Number(r.clicks || 0),
        impressions: Number(r.impressions || 0),
        position: Number((r.position || 0).toFixed(1)),
      })),
    };
  } catch {
    return null;
  }
}

async function fetchSitemapsReport(siteUrl, accessToken) {
  const endpoint = `${WEBMASTERS_BASE}/sites/${encodeURIComponent(siteUrl)}/sitemaps`;
  const res = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) return null;
  try {
    const data = await res.json();
    const list = Array.isArray(data.sitemap) ? data.sitemap : [];
    return list.map((s) => ({
      path: s.path || null,
      lastSubmitted: s.lastSubmitted || null,
      lastDownloaded: s.lastDownloaded || null,
      isPending: Boolean(s.isPending),
      isSitemapsIndex: Boolean(s.isSitemapsIndex),
      errors: Number(s.errors || 0),
      warnings: Number(s.warnings || 0),
      contents: Array.isArray(s.contents) ? s.contents : [],
    }));
  } catch {
    return null;
  }
}

async function inspectUrl(siteUrl, inspectionUrl, accessToken) {
  const res = await fetch(INSPECT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      inspectionUrl,
      siteUrl,
      languageCode: 'en-US',
    }),
  });
  const text = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, body: text };
  }
  try {
    const data = JSON.parse(text);
    const idx = data?.inspectionResult?.indexStatusResult || {};
    return {
      ok: true,
      status: res.status,
      verdict: idx.verdict || 'VERDICT_UNSPECIFIED',
      coverageState: idx.coverageState || null,
      indexingState: idx.indexingState || null,
      lastCrawlTime: idx.lastCrawlTime || null,
      robotsTxtState: idx.robotsTxtState || null,
      pageFetchState: idx.pageFetchState || null,
      googleCanonical: idx.googleCanonical || null,
      userCanonical: idx.userCanonical || null,
      crawledAs: idx.crawledAs || null,
      referringUrlsCount: Array.isArray(idx.referringUrls) ? idx.referringUrls.length : 0,
    };
  } catch {
    return { ok: false, status: res.status, body: 'Invalid JSON response from URL Inspection API' };
  }
}

async function loadQueueOrAudit() {
  try {
    return JSON.parse(await fs.readFile(QUEUE_PATH, 'utf8'));
  } catch {
    await runIndexingAudit();
    return JSON.parse(await fs.readFile(QUEUE_PATH, 'utf8'));
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  console.log(
    '[GSC Policy] Compliant mode: uses Search Console Sitemaps API + rate-limited URL Inspection API. Google Indexing API v3 (JobPosting/BroadcastEvent only) is NOT called.',
  );

  const [queueDoc, sitemapUrls] = await Promise.all([
    loadQueueOrAudit(),
    collectSitemapUrls(opts.useLocal),
  ]);

  const eligible = (queueDoc.items || []).filter((i) => i.eligible);
  const inspectionBatch = opts.skipInspect ? [] : eligible.slice(0, opts.inspectLimit);

  console.log(
    `[GSC Sync] Sitemaps to submit: ${sitemapUrls.length} | Eligible URLs in queue: ${eligible.length} | Inspection batch: ${inspectionBatch.length} (limit=${opts.inspectLimit})`,
  );

  if (opts.isDryRun) {
    console.log('Dry run enabled — no live Google Search Console API calls were made.');
    console.log('Sitemaps:', sitemapUrls);
    console.log(
      'First 10 URLs queued for inspection:',
      inspectionBatch.slice(0, 10).map((i) => i.url),
    );
    return;
  }

  const rawKey = process.env.GSC_SERVICE_ACCOUNT_KEY_JSON || process.env.GOOGLE_INDEXING_KEY_JSON;
  if (!rawKey) {
    console.warn(
      'No GSC_SERVICE_ACCOUNT_KEY_JSON or GOOGLE_INDEXING_KEY_JSON found in environment. Skipping live GSC sync (queue remains intact).',
    );
    queueDoc.gsc = {
      ...(queueDoc.gsc || {}),
      status: 'credentials_missing',
      note: 'Set GSC_SERVICE_ACCOUNT_KEY_JSON (or GOOGLE_INDEXING_KEY_JSON) and grant the service account access in Google Search Console.',
      lastAttemptAt: new Date().toISOString(),
    };
    await fs.writeFile(QUEUE_PATH, JSON.stringify(queueDoc, null, 2) + '\n', 'utf8');
    await syncSummaryFromQueue(queueDoc);
    return;
  }

  const serviceAccount = JSON.parse(rawKey);
  if (!serviceAccount.client_email || !serviceAccount.private_key) {
    throw new Error('Invalid service account JSON: missing client_email or private_key.');
  }

  const accessToken = await getAccessToken(serviceAccount);
  const property = await discoverProperty(accessToken);
  console.log(`[GSC Sync] Authenticated property: ${property}`);

  // Clean up known stale/errored legacy sitemaps inside GSC before submitting current ones
  const existingSitemaps = (await fetchSitemapsReport(property, accessToken)) || [];
  const deletedSitemaps = [];
  for (const sm of existingSitemaps) {
    if (sm.path && STALE_SITEMAP_SUFFIXES.some((suffix) => sm.path.endsWith(suffix))) {
      const del = await deleteSitemap(property, sm.path, accessToken);
      deletedSitemaps.push({ url: sm.path, ok: del.ok, status: del.status });
      console.log(`  [Stale Sitemap DELETE ${del.status}] ${sm.path}`);
    }
  }

  const sitemapsSubmitted = [];
  let sitemapOk = 0;
  let sitemapFail = 0;

  for (const smUrl of sitemapUrls) {
    const res = await submitSitemap(property, smUrl, accessToken);
    if (res.ok) {
      sitemapOk++;
      sitemapsSubmitted.push({ url: smUrl, status: 'submitted', httpStatus: res.status, at: new Date().toISOString() });
      console.log(`  [Sitemap OK ${res.status}] ${smUrl}`);
    } else {
      sitemapFail++;
      sitemapsSubmitted.push({ url: smUrl, status: 'error', httpStatus: res.status, error: res.body.slice(0, 300) });
      console.error(`  [Sitemap FAIL ${res.status}] ${smUrl}: ${res.body.slice(0, 300)}`);
    }
  }

  let inspectOk = 0;
  let inspectFail = 0;
  let abortedEarly = false;

  for (const item of inspectionBatch) {
    const res = await inspectUrl(property, item.url, accessToken);
    if (res.ok) {
      inspectOk++;
      item.gscVerdict = res.verdict;
      item.gscCoverageState = res.coverageState;
      item.gscIndexingState = res.indexingState;
      item.gscLastCrawlTime = res.lastCrawlTime;
      item.gscRobotsTxtState = res.robotsTxtState;
      item.gscPageFetchState = res.pageFetchState;
      item.gscGoogleCanonical = res.googleCanonical;
      item.gscUserCanonical = res.userCanonical;
      item.gscCrawledAs = res.crawledAs;
      item.gscReferringUrlsCount = res.referringUrlsCount;
      item.inspectedHash = item.contentHash || null;
      item.lastInspectedAt = new Date().toISOString();
      item.lastError = null;
      console.log(`  [Inspect ${res.verdict}] ${item.url} (${res.coverageState || 'n/a'} | fetch=${res.pageFetchState || 'n/a'})`);
    } else {
      inspectFail++;
      item.retryCount = (item.retryCount || 0) + 1;
      item.lastError = `HTTP ${res.status}: ${res.body.slice(0, 200)}`;
      console.error(`  [Inspect FAIL ${res.status}] ${item.url}: ${res.body.slice(0, 200)}`);
      if (res.status === 429 || res.status === 403) {
        console.error('Rate limit or permission error reached; saving progress and stopping inspection batch.');
        abortedEarly = true;
        break;
      }
    }
    await new Promise((resolve) => setTimeout(resolve, INSPECT_DELAY_MS));
  }

  const status =
    sitemapFail === 0 && inspectFail === 0
      ? 'connected'
      : sitemapOk > 0 || inspectOk > 0
        ? 'partial_error'
        : 'error';

  const [liveSitemapsReport, searchAnalytics] = await Promise.all([
    fetchSitemapsReport(property, accessToken),
    fetchSearchAnalyticsSummary(property, accessToken),
  ]);

  queueDoc.gsc = {
    status,
    property,
    lastSyncAt: new Date().toISOString(),
    deletedSitemaps,
    sitemapsSubmitted,
    liveSitemapsReport,
    searchAnalytics,
    inspectedThisRun: inspectOk,
    inspectionErrorsThisRun: inspectFail,
    abortedEarly,
    note:
      'Sitemaps submitted via Search Console Sitemaps API (stale errored sitemaps deleted) and status checked via URL Inspection API. Sitemap submission guides crawling and does not guarantee immediate indexing.',
  };

  await fs.writeFile(QUEUE_PATH, JSON.stringify(queueDoc, null, 2) + '\n', 'utf8');
  await syncSummaryFromQueue(queueDoc);

  console.log(
    `[GSC Sync Done] Status: ${status} | Sitemaps: ${sitemapOk} ok / ${sitemapFail} failed | Inspections: ${inspectOk} ok / ${inspectFail} failed`,
  );
  if (sitemapOk === 0 && sitemapFail > 0) {
    process.exit(1);
  }
}

async function syncSummaryFromQueue(queueDoc) {
  let summary = {};
  try {
    summary = JSON.parse(await fs.readFile(SUMMARY_PATH, 'utf8'));
  } catch {
    summary = {};
  }
  const items = queueDoc.items || [];
  const eligible = items.filter((i) => i.eligible);
  summary.generatedAt = new Date().toISOString();
  summary.gsc = queueDoc.gsc;
  summary.totals = {
    ...(summary.totals || {}),
    gscPass: eligible.filter((i) => i.lastInspectedAt && i.gscVerdict === 'PASS').length,
    gscNonPass: eligible.filter((i) => i.lastInspectedAt && i.gscVerdict !== 'PASS').length,
    uninspected: eligible.filter((i) => !i.lastInspectedAt).length,
    failedRetries: items.filter((i) => (i.retryCount || 0) > 0 && i.lastError).length,
    pendingQueue: eligible.filter(
      (i) => !i.lastInspectedAt || i.gscVerdict !== 'PASS' || (i.contentHash && i.inspectedHash && i.contentHash !== i.inspectedHash),
    ).length,
  };
  await fs.writeFile(SUMMARY_PATH, JSON.stringify(summary, null, 2) + '\n', 'utf8');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
