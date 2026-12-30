import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { extractLocs, MANIFEST_PATH, SITE_URL } from './indexing-utils.mjs';

export const QUEUE_PATH = path.resolve('data/seo/indexing-queue.json');
export const SUMMARY_PATH = path.resolve('data/seo/indexing-summary.json');
export const BACKLOG_CSV_PATH = path.resolve('reports/seo-indexing-backlog.csv');

async function walkHtml(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkHtml(full)));
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

function csvEscape(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function extractInternalLinks(htmlFragment) {
  const links = new Set();
  for (const match of htmlFragment.matchAll(/href="(\/[^"#?]*)/gi)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith('/_next/') || raw.startsWith('/images/') || /\.(?:xml|json|png|jpe?g|webp|svg|ico|css|js|txt)$/i.test(raw)) {
      continue;
    }
    const normalized = raw === '/' ? '/' : `${raw.replace(/\/+$/, '')}/`;
    links.add(normalized);
  }
  return links;
}

const TIER_1_PRIORITY_PATHS = new Set([
  '/',
  '/boards/',
  '/cbse-board/',
  '/chse-board/',
  '/exams/',
  '/news/',
  '/ossp-odisha-scholarship-portal/',
  '/national-scholarship-portal/',
  '/schemes/',
  '/subhadra-yojana-odisha/',
  '/cm-kisan-odisha/',
  '/ojee-counselling-odisha/',
  '/sams-odisha-plus-3-admission/',
  '/top-cse-colleges-in-bhubaneswar/',
  '/top-diploma-colleges-in-bhubaneswar/',
  '/top-diploma-colleges-in-odisha/',
  '/engineering/bhubaneswar/',
  '/btech/bhubaneswar/',
  '/mtech/bhubaneswar/',
  '/engineering-colleges-odisha/',
  '/btech-colleges-odisha/',
  '/medical-colleges-odisha/',
  '/mba-colleges-odisha/',
  '/colleges/trident-academy/',
  '/colleges/kiit-bhubaneswar/',
  '/colleges/soa-university-bhubaneswar/',
  '/colleges/nit-rourkela/',
  '/colleges/iit-bhubaneswar/',
  '/colleges/aiims-bhubaneswar/',
]);

function tierRank(item) {
  const p = item.path || '';
  if (TIER_1_PRIORITY_PATHS.has(p) || p.startsWith('/news/')) return 1;
  if (p.startsWith('/exams/') || p.startsWith('/boards/') || p.startsWith('/colleges/') || p.startsWith('/tools/')) {
    return 2;
  }
  return 3;
}

function priorityRank(item) {
  if (!item.eligible) return 99;
  // 1: Never inspected, 2: Non-PASS / failed verdict, 3: Content changed since inspection, 4: Stale re-check
  if (!item.lastInspectedAt) return 1;
  if (item.gscVerdict && item.gscVerdict !== 'PASS') return 2;
  if (item.contentHash && item.inspectedHash && item.contentHash !== item.inspectedHash) return 3;
  return 4;
}

async function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

export async function runIndexingAudit(outDir = path.resolve('out')) {
  const outStat = await fs.stat(outDir).catch(() => null);
  if (!outStat || !outStat.isDirectory()) {
    throw new Error(`Static build output not found at ${outDir}. Run "npm run build" first.`);
  }

  const [manifest, existingQueue] = await Promise.all([
    readJsonSafe(MANIFEST_PATH, {}),
    readJsonSafe(QUEUE_PATH, { items: [], gsc: null }),
  ]);

  const prevByUrl = new Map();
  if (Array.isArray(existingQueue.items)) {
    for (const item of existingQueue.items) {
      if (item && typeof item.url === 'string') {
        prevByUrl.set(item.url, item);
      }
    }
  }

  const indexXmlPath = path.join(outDir, 'sitemap.xml');
  const indexXml = await fs.readFile(indexXmlPath, 'utf8');
  const childSitemapUrls = extractLocs(indexXml);
  const sitemapSet = new Set();
  const childSitemapNames = [];

  for (const smUrl of childSitemapUrls) {
    const filename = new URL(smUrl).pathname.replace(/^\/+/, '');
    childSitemapNames.push(filename);
    const xml = await fs.readFile(path.join(outDir, filename), 'utf8').catch(() => '');
    for (const loc of extractLocs(xml)) {
      sitemapSet.add(loc);
    }
  }

  const htmlFiles = await walkHtml(outDir);
  const pages = [];
  const mainInbound = new Map();
  const anyInbound = new Map();

  for (const file of htmlFiles) {
    const rel = '/' + path.relative(outDir, file).replace(/\\/g, '/').replace(/index\.html$/, '');
    if (rel === '/_not-found.html' || rel === '/404.html' || rel === '/404/' || rel === '/_not-found/') {
      continue;
    }
    const url = `${SITE_URL}${rel}`;
    mainInbound.set(url, 0);
    anyInbound.set(url, 0);

    const html = await fs.readFile(file, 'utf8');
    const robots = html.match(/<meta\s+[^>]*name="robots"[^>]*content="([^"]*)"/i)?.[1]?.trim() || '';
    const canonical = html.match(/<link\s+[^>]*rel="canonical"[^>]*href="([^"]*)"/i)?.[1]?.trim() || '';
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    const isNoindex = /noindex/i.test(robots);
    const isCanonicalSelf = Boolean(canonical && (canonical === url || canonical.replace(/\/$/, '') === url.replace(/\/$/, '')));
    const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';

    pages.push({
      rel,
      url,
      robots,
      canonical,
      h1Count,
      isNoindex,
      isCanonicalSelf,
      mainLinks: extractInternalLinks(mainHtml),
      allLinks: extractInternalLinks(html),
    });
  }

  for (const page of pages) {
    for (const targetRel of page.mainLinks) {
      const targetUrl = `${SITE_URL}${targetRel}`;
      if (targetUrl !== page.url && mainInbound.has(targetUrl)) {
        mainInbound.set(targetUrl, (mainInbound.get(targetUrl) || 0) + 1);
      }
    }
    for (const targetRel of page.allLinks) {
      const targetUrl = `${SITE_URL}${targetRel}`;
      if (targetUrl !== page.url && anyInbound.has(targetUrl)) {
        anyInbound.set(targetUrl, (anyInbound.get(targetUrl) || 0) + 1);
      }
    }
  }

  const nowIso = new Date().toISOString();
  const items = [];
  let eligibleCount = 0;
  let noindexCount = 0;
  let canonicalMismatchCount = 0;
  let h1IssueCount = 0;
  let inSitemapCount = 0;
  let missingFromSitemapCount = 0;
  let orphanCount = 0;
  let gscPassCount = 0;
  let gscNonPassCount = 0;
  let uninspectedCount = 0;
  let failedRetryCount = 0;

  for (const page of pages) {
    const inSitemap = sitemapSet.has(page.url);
    const mainInlinks = mainInbound.get(page.url) || 0;
    const totalInlinks = anyInbound.get(page.url) || 0;
    const manifestEntry = manifest[page.rel] || {};
    const prev = prevByUrl.get(page.url) || {};

    const isAdmin = page.rel.startsWith('/admin/');
    const eligible = !isAdmin && !page.isNoindex && page.isCanonicalSelf && page.h1Count === 1;
    const isOrphan = eligible && page.rel !== '/' && mainInlinks === 0;

    let auditStatus = 'eligible';
    if (isAdmin) auditStatus = 'admin-excluded';
    else if (page.isNoindex) auditStatus = 'excluded-noindex';
    else if (!page.isCanonicalSelf) auditStatus = 'excluded-canonical';
    else if (page.h1Count !== 1) auditStatus = 'excluded-h1';
    else if (!inSitemap) auditStatus = 'missing-from-sitemap';
    else if (isOrphan) auditStatus = 'orphan';

    if (eligible) eligibleCount++;
    if (page.isNoindex) noindexCount++;
    if (!page.isCanonicalSelf && !page.isNoindex) canonicalMismatchCount++;
    if (page.h1Count !== 1) h1IssueCount++;
    if (inSitemap) inSitemapCount++;
    if (eligible && !inSitemap) missingFromSitemapCount++;
    if (isOrphan) orphanCount++;

    const gscVerdict = prev.gscVerdict || null;
    const lastInspectedAt = prev.lastInspectedAt || null;
    if (eligible) {
      if (!lastInspectedAt) uninspectedCount++;
      else if (gscVerdict === 'PASS') gscPassCount++;
      else gscNonPassCount++;
    }
    if ((prev.retryCount || 0) > 0 && prev.lastError) failedRetryCount++;

    items.push({
      url: page.url,
      path: page.rel,
      auditStatus,
      eligible,
      inSitemap,
      isOrphan,
      mainInboundLinks: mainInlinks,
      totalInboundLinks: totalInlinks,
      h1Count: page.h1Count,
      canonical: page.canonical || null,
      lastmod: manifestEntry.lastmod || null,
      contentHash: manifestEntry.hash || null,
      gscVerdict,
      gscCoverageState: prev.gscCoverageState || null,
      gscIndexingState: prev.gscIndexingState || null,
      gscLastCrawlTime: prev.gscLastCrawlTime || null,
      inspectedHash: prev.inspectedHash || null,
      lastInspectedAt,
      retryCount: prev.retryCount || 0,
      lastError: prev.lastError || null,
    });
  }

  // Deterministic backlog recovery ordering: priority status -> business tier (money hubs first) -> staleness -> URL
  items.sort((a, b) => {
    const pDiff = priorityRank(a) - priorityRank(b);
    if (pDiff !== 0) return pDiff;
    const tDiff = tierRank(a) - tierRank(b);
    if (tDiff !== 0) return tDiff;
    if (a.lastInspectedAt && b.lastInspectedAt && a.lastInspectedAt !== b.lastInspectedAt) {
      return a.lastInspectedAt.localeCompare(b.lastInspectedAt);
    }
    return a.url.localeCompare(b.url);
  });

  const pendingQueueCount = items.filter((i) => i.eligible && (!i.lastInspectedAt || i.gscVerdict !== 'PASS' || (i.contentHash && i.inspectedHash && i.contentHash !== i.inspectedHash))).length;

  const gscMeta = existingQueue.gsc || {
    status: 'not_configured',
    property: null,
    lastSyncAt: null,
    sitemapsSubmitted: [],
    note: 'Run "npm run seo:gsc-sync" with GSC_SERVICE_ACCOUNT_KEY_JSON (or GOOGLE_INDEXING_KEY_JSON) to sync sitemaps and inspect URLs.',
  };

  const queueDoc = {
    generatedAt: nowIso,
    siteUrl: SITE_URL,
    policyNote:
      'Uses Google Search Console Sitemaps API and rate-limited URL Inspection API. The Google Indexing API v3 (indexing.googleapis.com) is restricted to JobPosting/BroadcastEvent pages and is intentionally disabled for education content.',
    sitemaps: ['sitemap.xml', ...childSitemapNames],
    gsc: gscMeta,
    items,
  };

  const summaryDoc = {
    generatedAt: nowIso,
    siteUrl: SITE_URL,
    totals: {
      discoveredHtml: pages.length,
      eligible: eligibleCount,
      inSitemap: inSitemapCount,
      missingFromSitemap: missingFromSitemapCount,
      orphans: orphanCount,
      noindex: noindexCount,
      canonicalMismatch: canonicalMismatchCount,
      h1Issues: h1IssueCount,
      pendingQueue: pendingQueueCount,
      gscPass: gscPassCount,
      gscNonPass: gscNonPassCount,
      uninspected: uninspectedCount,
      failedRetries: failedRetryCount,
    },
    sitemaps: ['sitemap.xml', ...childSitemapNames],
    missingFromSitemapUrls: items.filter((i) => i.eligible && !i.inSitemap).map((i) => i.url).slice(0, 50),
    orphanUrls: items.filter((i) => i.isOrphan).map((i) => i.url).slice(0, 50),
    gsc: gscMeta,
  };

  const csvHeader = [
    'url',
    'auditStatus',
    'eligible',
    'inSitemap',
    'isOrphan',
    'mainInboundLinks',
    'lastmod',
    'gscVerdict',
    'gscCoverageState',
    'lastInspectedAt',
    'retryCount',
    'lastError',
  ].join(',');

  const csvRows = items.map((i) =>
    [
      i.url,
      i.auditStatus,
      i.eligible,
      i.inSitemap,
      i.isOrphan,
      i.mainInboundLinks,
      i.lastmod || '',
      i.gscVerdict || '',
      i.gscCoverageState || '',
      i.lastInspectedAt || '',
      i.retryCount,
      i.lastError || '',
    ]
      .map(csvEscape)
      .join(','),
  );

  await fs.mkdir(path.dirname(QUEUE_PATH), { recursive: true });
  await fs.mkdir(path.dirname(BACKLOG_CSV_PATH), { recursive: true });
  await Promise.all([
    fs.writeFile(QUEUE_PATH, JSON.stringify(queueDoc, null, 2) + '\n', 'utf8'),
    fs.writeFile(SUMMARY_PATH, JSON.stringify(summaryDoc, null, 2) + '\n', 'utf8'),
    fs.writeFile(BACKLOG_CSV_PATH, [csvHeader, ...csvRows].join('\n') + '\n', 'utf8'),
  ]);

  return summaryDoc;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runIndexingAudit()
    .then((summary) => {
      const t = summary.totals;
      console.log(
        `[SEO Indexing Audit] Discovered: ${t.discoveredHtml} | Eligible: ${t.eligible} | In sitemap: ${t.inSitemap} | Missing: ${t.missingFromSitemap} | Orphans: ${t.orphans} | Noindex: ${t.noindex} | Pending GSC queue: ${t.pendingQueue}`,
      );
      console.log(`Saved queue -> ${path.relative(process.cwd(), QUEUE_PATH)}`);
      console.log(`Saved summary -> ${path.relative(process.cwd(), SUMMARY_PATH)}`);
      console.log(`Saved CSV backlog -> ${path.relative(process.cwd(), BACKLOG_CSV_PATH)}`);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
