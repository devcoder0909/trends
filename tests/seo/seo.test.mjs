import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { auditDir } from '../../scripts/report/seo-audit.mjs';
import { selectUrlsToSubmit } from '../../scripts/seo/indexing-utils.mjs';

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

const decode = (s) =>
  s
    ?.replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();

test('built Next.js HTML pages satisfy 30-60 title, 140-155 desc, canonical, H1, and JSON-LD gates', async () => {
  const outDir = path.resolve('out');
  const htmlFiles = await walkHtml(outDir);
  assert.ok(htmlFiles.length >= 150, `Expected >= 150 built HTML pages, got ${htmlFiles.length}`);

  const titles = new Set();
  const descriptions = new Set();

  for (const file of htmlFiles) {
    const rel = '/' + path.relative(outDir, file).replace(/\\/g, '/').replace(/index\.html$/, '');
    if (rel === '/_not-found.html' || rel === '/404.html' || rel === '/404/' || rel === '/_not-found/') continue;

    const html = await fs.readFile(file, 'utf8');
    const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
    const desc = decode(html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]);
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1]?.trim();
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1]?.trim();
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

    assert.ok(
      title && title.length >= 30 && title.length <= 60,
      `${rel}: title must be 30-60 chars (got ${title?.length}: "${title}")`,
    );
    assert.ok(
      desc && desc.length >= 140 && desc.length <= 155,
      `${rel}: description must be 140-155 chars (got ${desc?.length}: "${desc}")`,
    );
    assert.ok(!titles.has(title), `${rel}: duplicate title "${title}"`);
    assert.ok(!descriptions.has(desc), `${rel}: duplicate description "${desc}"`);
    titles.add(title);
    descriptions.add(desc);

    assert.equal(h1Count, 1, `${rel}: expected exactly 1 <h1>`);
    assert.ok(
      canonical && canonical.startsWith('https://trendingrightnow.online/'),
      `${rel}: valid canonical URL for trendingrightnow.online required (got "${canonical}")`,
    );
    assert.equal(html.includes('odisha.collegesdirectory.in'), false, `${rel}: stale domain leaked into HTML`);
    const isCollegeSubPage = /^\/colleges\/[^/]+\/(fees|cutoff|placements|courses)\/$/.test(rel);
    const isExamSpokePage = /^\/exams\/[^/]+\/(dates|syllabus|cutoff|accepting-colleges)\/$/.test(rel);
    const isUtilityNoindexPage = ['/contact/', '/privacy-policy/', '/disclaimer/'].includes(rel);
    const isAdminPage = rel.startsWith('/admin/');
    if (isAdminPage) {
      assert.match(robots || '', /noindex/i, `${rel}: admin utility page must be noindex`);
    } else if (isCollegeSubPage || isExamSpokePage || isUtilityNoindexPage) {
      assert.match(robots || '', /^(index|noindex),\s*follow/i, `${rel}: invalid robots directive`);
    } else {
      assert.match(robots || '', /^(index|noindex),\s*follow/i, `${rel}: invalid robots directive (expected index|noindex, follow)`);
    }

    const mainText = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1]?.replace(/<[^>]+>/g, ' ').trim();
    assert.ok(mainText && mainText.length > 100, `${rel}: <main> must contain crawlable HTML content`);

    const ldBlocks = Array.from(
      html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    );
    for (const block of ldBlocks) {
      const parsed = JSON.parse(block[1]);
      assert.equal(parsed.aggregateRating, undefined);
      assert.equal(parsed.review, undefined);
    }
  }
});

test('sitemap.xml excludes draft/404 pages and covers all 68 researched keyword URLs', async () => {
  const outDir = path.resolve('out');
  const robotsTxt = await fs.readFile(path.join(outDir, 'robots.txt'), 'utf8');
  assert.ok(
    robotsTxt.includes('Sitemap: https://trendingrightnow.online/sitemap.xml'),
    'robots.txt must reference https://trendingrightnow.online/sitemap.xml',
  );
  const sitemapXml = await fs.readFile(path.join(outDir, 'sitemap.xml'), 'utf8');
  assert.ok(sitemapXml.includes('<sitemapindex'), 'sitemap.xml must be a sitemapindex');
  const sectionSitemaps = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
  assert.ok(sectionSitemaps.length >= 4, `Expected >= 4 section sitemaps, got ${sectionSitemaps.length}`);

  const rawLocs = [];
  for (const smUrl of sectionSitemaps) {
    assert.ok(smUrl.startsWith('https://trendingrightnow.online/sitemap-'), `Unexpected section sitemap: ${smUrl}`);
    const file = new URL(smUrl).pathname.slice(1);
    const xml = await fs.readFile(path.join(outDir, file), 'utf8');
    assert.equal(/<changefreq>|<priority>/i.test(xml), false, `${file}: must omit changefreq and priority`);
    rawLocs.push(...Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]));
  }
  assert.ok(rawLocs.every((u) => u.startsWith('https://trendingrightnow.online/')), 'All sitemap URLs must use https://trendingrightnow.online/');
  const locs = new Set(rawLocs.map((u) => new URL(u).pathname));

  for (const htmlFile of await walkHtml(outDir)) {
    const rel = '/' + path.relative(outDir, htmlFile).replace(/\\/g, '/').replace(/index\.html$/, '');
    if (rel === '/_not-found.html' || rel === '/404.html' || rel === '/404/' || rel === '/_not-found/') continue;
    const html = await fs.readFile(htmlFile, 'utf8');
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '';
    if (/noindex/i.test(robots)) {
      assert.equal(locs.has(rel), false, `Noindex page ${rel} must not appear in section sitemaps`);
    }
  }

  assert.ok(locs.size >= 100 && locs.size <= 350, `Expected 100-350 sitemap URLs during recovery pruning, got ${locs.size}`);
  assert.equal(locs.has('/colleges/christ-college-cuttack/'), false, 'Draft/needs_review college must not be in sitemap');
  assert.equal(locs.has('/404/'), false);

  const keywordData = JSON.parse(await fs.readFile(path.resolve('data/seo/keywords.json'), 'utf8'));
  for (const kw of keywordData.keywords) {
    const filePath = path.join(outDir, kw.mappedUrl.slice(1), 'index.html');
    const stat = await fs.stat(filePath);
    assert.equal(stat.isFile(), true, `Missing built HTML for keyword "${kw.keyword}" -> ${kw.mappedUrl}`);
    const html = await fs.readFile(filePath, 'utf8');
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '';
    if (!/noindex/i.test(robots)) {
      assert.ok(locs.has(kw.mappedUrl), `Keyword "${kw.keyword}" mappedUrl "${kw.mappedUrl}" missing from sitemap.xml`);
    }
  }

  const assertInSitemapIfIndexable = async (urlPath, label) => {
    const filePath = urlPath === '/' ? path.join(outDir, 'index.html') : path.join(outDir, urlPath.slice(1), 'index.html');
    const html = await fs.readFile(filePath, 'utf8');
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '';
    if (!/noindex/i.test(robots)) {
      assert.ok(locs.has(urlPath), `${label} "${urlPath}" missing from sitemap.xml`);
    } else {
      assert.equal(locs.has(urlPath), false, `Pruned noindex ${label} "${urlPath}" must not appear in sitemap.xml`);
    }
  };

  const pillars = JSON.parse(await fs.readFile(path.resolve('data/seo/pillars.json'), 'utf8'));
  const expectedPillarPaths = [
    ...pillars.keywordPages.map((p) => `/${p.slug}/`),
    ...pillars.longtailDirectoryPages.map((p) => `/${p.slug}/`),
    ...pillars.pillarPages.map((p) => `/${p.slug}/`),
    ...pillars.cityMultiStreamHubs.map((p) => `/${p.slug}/`),
    ...pillars.topCollegePillarLists.map((p) => `/${p.slug}/`),
    ...pillars.courseWisePages.map((p) => `/${p.slug}/`),
    ...pillars.comparisonPages.map((c) => c.fullSlug),
  ];
  for (const urlPath of expectedPillarPaths) {
    await assertInSitemapIfIndexable(urlPath, 'Pillar/comparison');
  }

  const cbse = JSON.parse(await fs.readFile(path.resolve('data/seo/cbse.json'), 'utf8'));
  const boardPrimaryKeywords = new Set();
  for (const entry of [...cbse.mainPillars, ...cbse.subjectCoursePages, ...cbse.funnelPages]) {
    await assertInSitemapIfIndexable(`/${entry.slug}/`, 'CBSE');
    assert.equal(boardPrimaryKeywords.has(entry.primaryKeyword), false, `Duplicate primaryKeyword "${entry.primaryKeyword}"`);
    boardPrimaryKeywords.add(entry.primaryKeyword);
  }

  assert.ok(locs.has('/boards/'), '/boards/ master board hub missing from sitemap.xml');
  assert.ok(locs.has('/cbse-board/'), '/cbse-board/ CBSE hub missing from sitemap.xml');
  assert.ok(locs.has('/chse-board/'), '/chse-board/ CHSE/BSE Odisha hub missing from sitemap.xml');
  assert.ok(locs.has('/national-scholarship-portal/'), '/national-scholarship-portal/ NSP hub missing from sitemap.xml');

  const expansion = JSON.parse(await fs.readFile(path.resolve('data/seo/expansion.json'), 'utf8'));
  for (const b of expansion.chseBseBoardPillars) {
    await assertInSitemapIfIndexable(`/${b.slug}/`, 'CHSE/BSE');
    assert.equal(boardPrimaryKeywords.has(b.primaryKeyword), false, `Duplicate primaryKeyword "${b.primaryKeyword}"`);
    boardPrimaryKeywords.add(b.primaryKeyword);
  }
  for (const e of expansion.entranceExamHubs) {
    await assertInSitemapIfIndexable(e.fullSlug, 'Exam hub');
  }
  for (const t of expansion.interactiveTools) {
    await assertInSitemapIfIndexable(t.fullSlug, 'Tool');
  }
  for (const tr of expansion.trustPages) {
    const trHtml = await fs.readFile(path.join(outDir, tr.slug, 'index.html'), 'utf8');
    const trRobots = trHtml.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '';
    if (!/noindex/i.test(trRobots)) {
      assert.ok(locs.has(tr.fullSlug), `Trust URL "${tr.fullSlug}" missing from sitemap.xml`);
    }
  }

  // Zero-orphan check: every non-root URL in sitemap.xml must have >= 1 <main> inlink across out/
  const inLinks = new Map(Array.from(locs).map((u) => [u, 0]));
  for (const u of locs) {
    const filePath = u === '/' ? path.join(outDir, 'index.html') : path.join(outDir, u.slice(1), 'index.html');
    const html = await fs.readFile(filePath, 'utf8');
    const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
    const bodyLinks = new Set(Array.from(mainHtml.matchAll(/href="(\/[^"#?]*)/g)).map((m) => m[1]));
    for (const link of bodyLinks) {
      if (inLinks.has(link) && link !== u) {
        inLinks.set(link, inLinks.get(link) + 1);
      }
    }
  }
  for (const [u, count] of inLinks) {
    if (u === '/') continue;
    assert.ok(count >= 1, `Orphan page detected (0 <main> inlinks): ${u}`);
  }

  // Hierarchical silo breadcrumbs (>=3 levels) + Article keywords check on spoke hubs
  for (const spokePath of [
    '/btech-colleges-odisha-low-fees/',
    '/mba-colleges-odisha-low-fees/',
    '/dental-colleges-in-odisha/',
    '/top-10-engineering-colleges-in-odisha/',
  ]) {
    const html = await fs.readFile(path.join(outDir, spokePath.slice(1), 'index.html'), 'utf8');
    const ldBlocks = Array.from(html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)).map((m) =>
      JSON.parse(m[1]),
    );
    const breadcrumb = ldBlocks.find((b) => b['@type'] === 'BreadcrumbList');
    const article = ldBlocks.find((b) => b['@type'] === 'Article');
    assert.ok(breadcrumb && breadcrumb.itemListElement.length >= 3, `${spokePath}: expected >=3 silo breadcrumb items`);
    assert.ok(article && typeof article.keywords === 'string' && article.keywords.length > 10, `${spokePath}: expected Article keywords`);
    assert.ok(article.datePublished && article.dateModified, `${spokePath}: expected Article datePublished & dateModified`);
  }

  const robotsContent = await fs.readFile(path.join(outDir, 'robots.txt'), 'utf8');
  for (const rule of ['/*?stream=*', '/*?city=*', '/*?type=*', '/*?exam=*', '/*?sort=*', '/*?q=*']) {
    assert.ok(robotsContent.includes(rule), `robots.txt missing crawl-trap disallow: ${rule}`);
  }

  for (const dirPath of ['/colleges/', '/colleges/odisha/', '/btech/', '/btech/bhubaneswar/', '/mba-colleges-odisha/']) {
    const html = await fs.readFile(path.join(outDir, dirPath.slice(1), 'index.html'), 'utf8');
    const types = Array.from(html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)).map(
      (m) => JSON.parse(m[1])['@type'],
    );
    assert.ok(types.includes('ItemList'), `${dirPath}: missing ItemList JSON-LD`);
    assert.ok(types.includes('BreadcrumbList'), `${dirPath}: missing BreadcrumbList JSON-LD`);
    assert.ok(types.includes('FAQPage'), `${dirPath}: missing FAQPage JSON-LD`);
  }

  for (const guidePath of ['/exams/ojee/', '/cbse-board/', '/chse-board/', '/ossp-odisha-scholarship-portal/', '/national-scholarship-portal/']) {
    const html = await fs.readFile(path.join(outDir, guidePath.slice(1), 'index.html'), 'utf8');
    const ldBlocks = Array.from(html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)).map((m) =>
      JSON.parse(m[1]),
    );
    const article = ldBlocks.find((b) => b['@type'] === 'Article');
    const faq = ldBlocks.find((b) => b['@type'] === 'FAQPage');
    assert.ok(article && article.datePublished && article.dateModified, `${guidePath}: missing Article dates`);
    assert.ok(faq, `${guidePath}: missing FAQPage JSON-LD`);
  }

  const colHtml = await fs.readFile(path.join(outDir, 'colleges/iit-bhubaneswar/index.html'), 'utf8');
  const colTypes = Array.from(colHtml.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)).map(
    (m) => JSON.parse(m[1])['@type'],
  );
  assert.ok(colTypes.includes('CollegeOrUniversity'));
  assert.ok(colTypes.includes('BreadcrumbList'));
  assert.ok(colTypes.includes('FAQPage'));
  assert.equal(colHtml.includes('Similar Colleges in Odisha'), true);
  assert.equal(colHtml.includes('/exams/jee-main-odisha/'), true);
});

test('built HTML passes pre-deploy SEO audit with zero critical or high issues', async () => {
  const { bad } = auditDir(path.resolve('out'));
  const severe = bad.filter((r) => r.issues.some((i) => i.sev === 'critical' || i.sev === 'high'));
  assert.equal(
    severe.length,
    0,
    `Severe SEO issues found:\n${severe
      .slice(0, 10)
      .map((r) => `${r.file}: ${r.issues.map((i) => `[${i.sev}] ${i.msg}`).join('; ')}`)
      .join('\n')}`,
  );
});

test('instant indexing selector prioritizes explicit new URLs, unsubmitted, changed hashes, then daily loop', () => {
  const baseUrls = [
    'https://trendingrightnow.online/old-unchanged/',
    'https://trendingrightnow.online/updated-page/',
    'https://trendingrightnow.online/brand-new/',
    'https://trendingrightnow.online/older-loop/',
  ];
  const submittedAt = {
    'https://trendingrightnow.online/old-unchanged/': '2026-12-15T00:00:00.000Z',
    'https://trendingrightnow.online/updated-page/': '2026-12-14T00:00:00.000Z',
    'https://trendingrightnow.online/older-loop/': '2026-12-10T00:00:00.000Z',
  };
  const submittedHashes = {
    'https://trendingrightnow.online/old-unchanged/': 'h1',
    'https://trendingrightnow.online/updated-page/': 'h2-old',
    'https://trendingrightnow.online/older-loop/': 'h4',
  };
  const manifestHashes = {
    'https://trendingrightnow.online/old-unchanged/': 'h1',
    'https://trendingrightnow.online/updated-page/': 'h2-new',
    'https://trendingrightnow.online/older-loop/': 'h4',
  };

  const pushMode = selectUrlsToSubmit({
    allUrls: baseUrls,
    submittedAt,
    submittedHashes,
    manifestHashes,
    explicitUrls: ['https://trendingrightnow.online/news/new-post/'],
    changedOnly: true,
    limit: 200,
  });
  assert.deepEqual(pushMode.selected, [
    'https://trendingrightnow.online/news/new-post/',
    'https://trendingrightnow.online/brand-new/',
    'https://trendingrightnow.online/updated-page/',
  ]);
  assert.equal(pushMode.loopedCount, 0);

  const dailyMode = selectUrlsToSubmit({
    allUrls: baseUrls,
    submittedAt,
    submittedHashes,
    manifestHashes,
    changedOnly: false,
    limit: 4,
  });
  assert.deepEqual(dailyMode.selected, [
    'https://trendingrightnow.online/brand-new/',
    'https://trendingrightnow.online/updated-page/',
    'https://trendingrightnow.online/older-loop/',
    'https://trendingrightnow.online/old-unchanged/',
  ]);
  assert.equal(dailyMode.loopedCount, 2);
});
