import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { extractLocs, SITE_URL } from './indexing-utils.mjs';

export const HEALTH_REPORT_JSON = path.resolve('reports/seo-health-report.json');
export const HEALTH_REPORT_MD = path.resolve('reports/seo-health-report.md');

async function walkHtml(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walkHtml(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

function decode(str) {
  return (str || '')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

async function parseRedirects() {
  const map = new Map();
  const loops = [];
  const brokenTargets = [];
  try {
    const raw = await fs.readFile(path.resolve('public/_redirects'), 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const [from, to, code = '301'] = trimmed.split(/\s+/);
      if (from && to) map.set(from, { to, code });
    }
  } catch {
    return { map, chains: [], loops, brokenTargets };
  }

  const chains = [];
  for (const [from, info] of map.entries()) {
    const seen = new Set([from]);
    let cur = info.to;
    let hops = 1;
    while (map.has(cur) && hops < 10) {
      if (seen.has(cur)) {
        loops.push({ from, loopAt: cur });
        break;
      }
      seen.add(cur);
      cur = map.get(cur).to;
      hops++;
    }
    if (hops > 1) chains.push({ from, finalTarget: cur, hops });
  }
  return { map, chains, loops, brokenTargets };
}

function extractInternalHrefs(html) {
  const hrefs = [];
  for (const m of html.matchAll(/href="(\/[^"#?]*)/gi)) {
    const raw = m[1].trim();
    if (!raw || raw.startsWith('/_next/') || raw.startsWith('/images/')) continue;
    hrefs.push(raw);
  }
  return hrefs;
}

function extractLocalImgs(html) {
  const imgs = [];
  for (const m of html.matchAll(/<img\b[^>]*src="(\/[^"]*)"[^>]*>/gi)) {
    imgs.push({ tag: m[0], src: m[1].trim() });
  }
  return imgs;
}

export async function runLocalHealthAudit(outDir = path.resolve('out')) {
  const files = (await walkHtml(outDir)).filter((f) => {
    const rel = '/' + path.relative(outDir, f).replace(/\\/g, '/').replace(/index\.html$/, '');
    return !['/404.html', '/_not-found.html', '/404/', '/_not-found/'].includes(rel);
  });

  const redirects = await parseRedirects();
  const routes = new Set();
  const pages = new Map();

  for (const f of files) {
    const rel = '/' + path.relative(outDir, f).replace(/\\/g, '/').replace(/index\.html$/, '');
    routes.add(rel);
    const html = await fs.readFile(f, 'utf8');
    const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
    const description = decode(html.match(/<meta\s+[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1]);
    const robots = html.match(/<meta\s+[^>]*name="robots"[^>]*content="([^"]*)"/i)?.[1]?.trim() || '';
    const canonical = html.match(/<link\s+[^>]*rel="canonical"[^>]*href="([^"]*)"/i)?.[1]?.trim() || '';
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    const h2Count = (html.match(/<h2[\s>]/gi) || []).length;
    const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
    const mainText = main
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const wordCount = mainText ? mainText.split(' ').length : 0;

    const ldBlocks = [];
    const invalidLd = [];
    let hasFakeRating = false;
    for (const m of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      try {
        const obj = JSON.parse(m[1]);
        ldBlocks.push(obj['@type'] || 'UNKNOWN');
        if (obj.aggregateRating || obj.review) hasFakeRating = true;
      } catch (err) {
        invalidLd.push(err instanceof Error ? err.message : String(err));
      }
    }

    const dupLdTypes = ldBlocks.filter((t, i) => t !== 'Event' && ldBlocks.indexOf(t) !== i);

    pages.set(rel, {
      rel,
      url: `${SITE_URL}${rel}`,
      bytes: Buffer.byteLength(html, 'utf8'),
      title,
      description,
      robots,
      isNoindex: /noindex/i.test(robots),
      canonical,
      h1Count,
      h2Count,
      wordCount,
      mainText,
      hrefs: extractInternalHrefs(html),
      mainHrefs: extractInternalHrefs(main),
      imgs: extractLocalImgs(html),
      ldTypes: ldBlocks,
      invalidLd,
      dupLdTypes,
      hasFakeRating,
      hasViewport: /<meta[^>]*name="viewport"/i.test(html),
    });
  }

  for (const [from, info] of redirects.map.entries()) {
    if (!routes.has(info.to)) {
      redirects.brokenTargets.push({ from, to: info.to });
    }
  }

  const indexXml = await fs.readFile(path.join(outDir, 'sitemap.xml'), 'utf8');
  const childSitemaps = extractLocs(indexXml);
  const sitemapSet = new Set();
  const sitemapErrors = [];
  for (const smUrl of childSitemaps) {
    const filename = new URL(smUrl).pathname.replace(/^\/+/, '');
    const xml = await fs.readFile(path.join(outDir, filename), 'utf8').catch(() => null);
    if (!xml) {
      sitemapErrors.push(`Missing child sitemap file: ${filename}`);
      continue;
    }
    for (const loc of extractLocs(xml)) {
      if (sitemapSet.has(loc)) sitemapErrors.push(`Duplicate sitemap URL: ${loc}`);
      sitemapSet.add(loc);
    }
  }

  const brokenLinks = new Map();
  const redirectLinks = new Map();
  const nonTrailingSlashLinks = new Map();
  const missingImages = new Set();
  const imagesMissingAlt = [];
  const mainInbound = new Map(Array.from(routes).map((r) => [r, 0]));
  const assetExtRe = /\.(?:xml|json|png|jpe?g|webp|svg|ico|css|js|txt)$/i;

  for (const p of pages.values()) {
    for (const img of p.imgs) {
      if (!/\balt="/i.test(img.tag)) imagesMissingAlt.push({ page: p.rel, src: img.src });
      const assetPath = path.join(outDir, decodeURIComponent(img.src.replace(/^\/+/, '')));
      const exists = await fs
        .stat(assetPath)
        .then((s) => s.isFile())
        .catch(() => false);
      if (!exists) missingImages.add(`${img.src} (on ${p.rel})`);
    }

    for (const h of p.hrefs) {
      if (assetExtRe.test(h)) {
        const assetPath = path.join(outDir, decodeURIComponent(h.replace(/^\/+/, '')));
        const exists = await fs
          .stat(assetPath)
          .then((s) => s.isFile())
          .catch(() => false);
        if (!exists) {
          if (!brokenLinks.has(h)) brokenLinks.set(h, []);
          brokenLinks.get(h).push(p.rel);
        }
        continue;
      }
      const norm = h === '/' ? '/' : `${h.replace(/\/+$/, '')}/`;
      if (h !== '/' && !h.endsWith('/')) {
        if (!nonTrailingSlashLinks.has(h)) nonTrailingSlashLinks.set(h, p.rel);
      }
      if (redirects.map.has(h) || redirects.map.has(norm)) {
        redirectLinks.set(h, (redirectLinks.get(h) || 0) + 1);
        continue;
      }
      if (!routes.has(norm)) {
        if (!brokenLinks.has(h)) brokenLinks.set(h, []);
        brokenLinks.get(h).push(p.rel);
      }
    }

    for (const h of new Set(p.mainHrefs)) {
      if (assetExtRe.test(h)) continue;
      const norm = h === '/' ? '/' : `${h.replace(/\/+$/, '')}/`;
      if (norm !== p.rel && mainInbound.has(norm)) {
        mainInbound.set(norm, (mainInbound.get(norm) || 0) + 1);
      }
    }
  }

  // BFS click depth from homepage
  const depth = new Map([['/', 0]]);
  const queue = ['/'];
  while (queue.length > 0) {
    const cur = queue.shift();
    const page = pages.get(cur);
    if (!page) continue;
    for (const h of page.hrefs) {
      if (assetExtRe.test(h)) continue;
      const norm = h === '/' ? '/' : `${h.replace(/\/+$/, '')}/`;
      if (routes.has(norm) && !depth.has(norm)) {
        depth.set(norm, (depth.get(cur) || 0) + 1);
        queue.push(norm);
      }
    }
  }

  const indexable = Array.from(pages.values()).filter((p) => !p.isNoindex);
  const noindex = Array.from(pages.values()).filter((p) => p.isNoindex);

  const seenTitles = new Map();
  const seenDescs = new Map();
  const duplicateTitles = [];
  const duplicateDescs = [];
  const canonicalIssues = [];
  const h1Issues = [];
  const missingViewport = [];
  const schemaIssues = [];
  const thinPages = [];
  const missingFromSitemap = [];
  const noindexInSitemap = [];

  for (const p of pages.values()) {
    if (!p.hasViewport) missingViewport.push(p.rel);
    if (p.h1Count !== 1) h1Issues.push({ rel: p.rel, h1Count: p.h1Count });
    if (p.invalidLd.length > 0 || p.hasFakeRating || p.dupLdTypes.length > 0) {
      schemaIssues.push({
        rel: p.rel,
        invalidLd: p.invalidLd,
        dupLdTypes: p.dupLdTypes,
        hasFakeRating: p.hasFakeRating,
      });
    }
    if (p.isNoindex) {
      if (sitemapSet.has(p.url)) noindexInSitemap.push(p.rel);
      continue;
    }

    if (!p.title || seenTitles.has(p.title)) {
      duplicateTitles.push({ rel: p.rel, title: p.title, other: seenTitles.get(p.title) });
    } else seenTitles.set(p.title, p.rel);

    if (!p.description || seenDescs.has(p.description)) {
      duplicateDescs.push({ rel: p.rel, other: seenDescs.get(p.description) });
    } else seenDescs.set(p.description, p.rel);

    if (p.canonical !== p.url) {
      canonicalIssues.push({ rel: p.rel, canonical: p.canonical, expected: p.url });
    }
    if (!sitemapSet.has(p.url)) missingFromSitemap.push(p.rel);
    if (p.wordCount < 250) thinPages.push({ rel: p.rel, words: p.wordCount });
  }

  const orphans = indexable.filter((p) => p.rel !== '/' && (mainInbound.get(p.rel) || 0) === 0).map((p) => p.rel);
  const unreachable = indexable.filter((p) => !depth.has(p.rel)).map((p) => p.rel);
  const depthOver3 = indexable
    .filter((p) => (depth.get(p.rel) ?? 99) > 3)
    .map((p) => ({ rel: p.rel, depth: depth.get(p.rel) ?? null }))
    .sort((a, b) => (b.depth || 99) - (a.depth || 99));

  const longUrls = indexable.filter((p) => p.url.length > 100).map((p) => ({ rel: p.rel, len: p.url.length }));
  const heavyHtml = Array.from(pages.values())
    .filter((p) => p.bytes > 200 * 1024)
    .map((p) => ({ rel: p.rel, kb: Math.round(p.bytes / 1024) }))
    .sort((a, b) => b.kb - a.kb);

  const schemaSummary = {};
  for (const p of pages.values()) {
    for (const t of p.ldTypes) schemaSummary[t] = (schemaSummary[t] || 0) + 1;
  }

  const noindexGroups = {};
  for (const p of noindex) {
    const key = p.rel.startsWith('/colleges/') ? `/colleges/*/${p.rel.split('/')[3] || ''}/` : p.rel;
    noindexGroups[key] = (noindexGroups[key] || 0) + 1;
  }

  const report = {
    checkedAt: new Date().toISOString(),
    siteUrl: SITE_URL,
    totals: {
      discoveredHtml: pages.size,
      indexable: indexable.length,
      noindex: noindex.length,
      inSitemap: sitemapSet.size,
      missingFromSitemap: missingFromSitemap.length,
      noindexInSitemap: noindexInSitemap.length,
      brokenLinks: brokenLinks.size,
      redirectLinks: redirectLinks.size,
      nonTrailingSlashLinks: nonTrailingSlashLinks.size,
      redirectChains: redirects.chains.length,
      redirectLoops: redirects.loops.length,
      brokenRedirectTargets: redirects.brokenTargets.length,
      missingImages: missingImages.size,
      imagesMissingAlt: imagesMissingAlt.length,
      duplicateTitles: duplicateTitles.length,
      duplicateDescs: duplicateDescs.length,
      canonicalIssues: canonicalIssues.length,
      h1Issues: h1Issues.length,
      missingViewport: missingViewport.length,
      schemaIssues: schemaIssues.length,
      orphans: orphans.length,
      unreachableFromHome: unreachable.length,
      depthOver3: depthOver3.length,
      thinPagesUnder250Words: thinPages.length,
      urlsOver100Chars: longUrls.length,
      htmlOver200KB: heavyHtml.length,
      avgWordsIndexable: Math.round(indexable.reduce((s, p) => s + p.wordCount, 0) / Math.max(1, indexable.length)),
    },
    noindexGroups,
    brokenLinks: Array.from(brokenLinks.entries()).map(([href, refs]) => ({ href, count: refs.length, sample: refs[0] })),
    redirectLinks: Array.from(redirectLinks.entries()).map(([href, count]) => ({ href, count })),
    nonTrailingSlashLinks: Array.from(nonTrailingSlashLinks.entries()).slice(0, 30).map(([href, sample]) => ({ href, sample })),
    redirects: { chains: redirects.chains, loops: redirects.loops, brokenTargets: redirects.brokenTargets },
    missingImages: Array.from(missingImages),
    imagesMissingAlt: imagesMissingAlt.slice(0, 20),
    duplicateTitles,
    duplicateDescs,
    canonicalIssues,
    h1Issues,
    missingViewport,
    schemaIssues,
    sitemapErrors,
    missingFromSitemap,
    noindexInSitemap,
    orphans,
    unreachableFromHome: unreachable,
    depthOver3: depthOver3.slice(0, 30),
    thinPages: thinPages.sort((a, b) => a.words - b.words),
    longUrls,
    heavyHtml: heavyHtml.slice(0, 15),
    schemaSummary,
    homepageSchema: pages.get('/')?.ldTypes || [],
  };

  return report;
}

async function checkLiveEndpoints() {
  const urls = [
    `${SITE_URL}/`,
    `http://${new URL(SITE_URL).hostname}/`,
    `https://www.${new URL(SITE_URL).hostname}/`,
    `${SITE_URL}/robots.txt`,
    `${SITE_URL}/sitemap.xml`,
    `${SITE_URL}/rss.xml`,
    `${SITE_URL}/llms.txt`,
  ];
  const results = [];
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'manual', cache: 'no-store' });
      results.push({
        url,
        status: res.status,
        location: res.headers.get('location') || null,
        hsts: Boolean(res.headers.get('strict-transport-security')),
      });
    } catch (err) {
      results.push({ url, status: 0, error: err instanceof Error ? err.message : String(err) });
    }
  }
  return results;
}

function renderMarkdown(report) {
  const t = report.totals;
  const lines = [
    `# Automated SEO Health Report (${report.siteUrl})`,
    '',
    `Checked at: \`${report.checkedAt}\``,
    '',
    '| Check | Value |',
    '| :--- | ---: |',
    ...Object.entries(t).map(([k, v]) => `| ${k} | ${v} |`),
    '',
  ];
  if (report.liveChecks) {
    lines.push('## Live Endpoint Checks', '', '| URL | Status | Location | HSTS |', '| :--- | ---: | :--- | :--- |');
    for (const c of report.liveChecks) {
      lines.push(`| ${c.url} | ${c.status} | ${c.location || '-'} | ${c.hsts ? 'Yes' : 'No'} |`);
    }
    lines.push('');
  }
  if (report.brokenLinks.length > 0) {
    lines.push('## Broken Internal Links', ...report.brokenLinks.map((b) => `- \`${b.href}\` (${b.count} refs, e.g. \`${b.sample}\`)`), '');
  }
  if (report.thinPages.length > 0) {
    lines.push('## Thin Indexable Pages (<250 words)', ...report.thinPages.map((p) => `- \`${p.rel}\` (${p.words} words)`), '');
  }
  return lines.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const withLive = process.argv.includes('--live');
  const strict = process.argv.includes('--strict');
  runLocalHealthAudit()
    .then(async (report) => {
      if (withLive) report.liveChecks = await checkLiveEndpoints();
      await fs.mkdir(path.dirname(HEALTH_REPORT_JSON), { recursive: true });
      await Promise.all([
        fs.writeFile(HEALTH_REPORT_JSON, JSON.stringify(report, null, 2) + '\n', 'utf8'),
        fs.writeFile(HEALTH_REPORT_MD, renderMarkdown(report), 'utf8'),
      ]);
      console.log(JSON.stringify(report, null, 2));
      if (strict) {
        const t = report.totals;
        const critical = t.brokenLinks + t.canonicalIssues + t.duplicateTitles + t.duplicateDescs + t.h1Issues + t.missingFromSitemap + t.noindexInSitemap + t.orphans + t.redirectLoops + t.brokenRedirectTargets + t.missingImages + t.schemaIssues;
        if (critical > 0) process.exit(1);
      }
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
