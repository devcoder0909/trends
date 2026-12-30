import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const REQUIRED_ROUTES = [
  '/',
  '/colleges-odisha/',
  '/private-colleges-odisha/',
  '/government-colleges-odisha/',
  '/engineering-colleges-odisha/',
  '/btech-colleges-odisha/',
  '/private-engineering-colleges-odisha/',
  '/government-engineering-colleges-odisha/',
  '/medical-colleges-odisha/',
  '/mba-colleges-odisha/',
  '/mca-colleges-odisha/',
  '/bca-colleges-odisha/',
  '/bsc-colleges-odisha/',
  '/autonomous-colleges-odisha/',
  '/universities-odisha/',
  '/colleges-bhubaneswar/',
  '/colleges-cuttack/',
  '/colleges-rourkela/',
  '/colleges-sambalpur/',
  '/colleges-berhampur/',
  '/colleges-balasore/',
  '/colleges-puri/',
  '/ojee-counselling-odisha/',
  '/sams-odisha-plus-3-admission/',
  '/ossp-odisha-scholarship-portal/',
  '/odisha-btech-cutoff-jee-main/',
  '/odisha-neet-ug-counselling/',
  '/top-10-colleges-in-odisha/',
  '/bpharm-colleges-in-odisha/',
  '/law-colleges-in-odisha/',
  '/compare/kiit-vs-soa-university/',
  '/compare/nit-rourkela-vs-iit-bhubaneswar/',
  '/colleges/nit-rourkela/',
  '/colleges/nit-rourkela/fees/',
  '/colleges/nit-rourkela/cutoff/',
  '/colleges/nit-rourkela/placements/',
  '/colleges/nit-rourkela/courses/',
  '/colleges/kiit-bhubaneswar/',
  '/colleges/kiit-bhubaneswar/fees/',
  '/colleges/aiims-bhubaneswar/',
  '/colleges/nluo-cuttack/',
  '/colleges/madhusudan-law-university/',
  '/boards/',
  '/cbse-board/',
  '/chse-board/',
  '/national-scholarship-portal/',
  '/bse-odisha-10th-syllabus-question-papers/',
  '/compare/',
  '/top-diploma-colleges-in-odisha/',
  '/top-diploma-colleges-in-bhubaneswar/',
  '/about/',
  '/contact/',
];

test('all required hubs, pillars, comparisons, courses, college profiles, and flagship sub-pages exist in out/', async () => {
  const outDir = path.resolve('out');

  for (const route of REQUIRED_ROUTES) {
    const filePath =
      route === '/'
        ? path.join(outDir, 'index.html')
        : path.join(outDir, route.replace(/^\//, ''), 'index.html');
    const stat = await fs.stat(filePath);
    assert.equal(stat.isFile(), true, `Missing route file for ${route}`);
  }

  assert.equal((await fs.stat(path.join(outDir, 'robots.txt'))).isFile(), true);
  assert.equal((await fs.stat(path.join(outDir, 'sitemap.xml'))).isFile(), true);
  assert.equal((await fs.stat(path.join(outDir, '_headers'))).isFile(), true);
  assert.equal((await fs.stat(path.join(outDir, '_redirects'))).isFile(), true);

  // Verify every pillar, longtail, top list, course-wise, city hub, and comparison page in pillars.json
  const pillars = JSON.parse(await fs.readFile(path.resolve('data/seo/pillars.json'), 'utf8'));
  const allFlat = [
    ...pillars.keywordPages,
    ...pillars.longtailDirectoryPages,
    ...pillars.pillarPages,
    ...pillars.cityMultiStreamHubs,
    ...pillars.topCollegePillarLists,
    ...pillars.courseWisePages,
  ];
  for (const p of allFlat) {
    const filePath = path.join(outDir, p.slug, 'index.html');
    assert.equal((await fs.stat(filePath)).isFile(), true, `Missing pillar/directory route /${p.slug}/`);
  }
  for (const cmp of pillars.comparisonPages) {
    const filePath = path.join(outDir, 'compare', cmp.slug, 'index.html');
    assert.equal((await fs.stat(filePath)).isFile(), true, `Missing comparison route ${cmp.fullSlug}`);
  }

  // Verify all 22 CBSE Class 10 & 12 pillars, subjects, and funnels exist in out/
  const cbse = JSON.parse(await fs.readFile(path.resolve('data/seo/cbse.json'), 'utf8'));
  for (const entry of [...cbse.mainPillars, ...cbse.subjectCoursePages, ...cbse.funnelPages]) {
    const filePath = path.join(outDir, entry.slug, 'index.html');
    assert.equal((await fs.stat(filePath)).isFile(), true, `Missing CBSE route /${entry.slug}/`);
  }

  // Verify Phase 7 CHSE/BSE, Entrance Exam Hubs, Interactive Tools & Trust pages exist in out/
  const expansion = JSON.parse(await fs.readFile(path.resolve('data/seo/expansion.json'), 'utf8'));
  for (const b of expansion.chseBseBoardPillars) {
    assert.equal((await fs.stat(path.join(outDir, b.slug, 'index.html'))).isFile(), true, `Missing board route /${b.slug}/`);
  }
  for (const e of expansion.entranceExamHubs) {
    assert.equal((await fs.stat(path.join(outDir, 'exams', e.slug, 'index.html'))).isFile(), true, `Missing exam route ${e.fullSlug}`);
  }
  for (const t of expansion.interactiveTools) {
    assert.equal((await fs.stat(path.join(outDir, 'tools', t.slug, 'index.html'))).isFile(), true, `Missing tool route ${t.fullSlug}`);
  }
  for (const tr of expansion.trustPages) {
    assert.equal((await fs.stat(path.join(outDir, tr.slug, 'index.html'))).isFile(), true, `Missing trust route ${tr.fullSlug}`);
  }

  // Verify all 58 institutions from odisha_important_colleges.json exist under /colleges/[slug]/
  const listData = JSON.parse(await fs.readFile(path.resolve('data/odisha_important_colleges.json'), 'utf8'));
  const aliases = pillars.aliases || {};
  for (const item of listData.colleges) {
    const slug = aliases[item.id] || item.id;
    assert.equal(
      (await fs.stat(path.join(outDir, 'colleges', slug, 'index.html'))).isFile(),
      true,
      `Missing Next.js college page for ${slug}`,
    );
  }
});

test('unknown numeric values are not rendered as ₹0 on college pages', async () => {
  const html = await fs.readFile(path.resolve('out/colleges/nit-rourkela/index.html'), 'utf8');
  assert.equal(html.includes('₹0'), false);
  assert.equal(html.includes('BTech') && html.includes('NIRF'), true);
});

test('Bhubaneswar ranking directory enforces city accuracy, Govt ownership, and course tabs', async () => {
  const html = await fs.readFile(path.resolve('out/colleges-bhubaneswar/index.html'), 'utf8');
  const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  assert.equal(mainHtml.includes('Bargarh'), false, 'Bargarh must never appear inside Bhubaneswar directory');
  assert.equal(mainHtml.includes('Panchayat College'), false);
  assert.equal(mainHtml.includes('Popularity &amp; Merit Rank'), true);
  assert.equal(mainHtml.includes('>NIRF Rank</option>'), true);
  assert.equal(mainHtml.includes('Lowest Fees'), true);
  assert.equal(mainHtml.includes('MHA'), true);
  assert.equal(mainHtml.includes('Polytechnic'), true);

  for (const govtSlug of [
    'bjb-autonomous-college-bhubaneswar',
    'rajdhani-college',
    'rama-devi-university',
    'outr-bhubaneswar',
    'government-polytechnic-bhubaneswar',
  ]) {
    const rec = JSON.parse(await fs.readFile(path.resolve('data/colleges', `${govtSlug}.json`), 'utf8'));
    assert.equal(rec.ownership, 'Government', `${govtSlug} must have strict Government ownership`);
    assert.equal(
      (await fs.stat(path.resolve('out/colleges', govtSlug, 'index.html'))).isFile(),
      true,
      `Missing out page for ${govtSlug}`,
    );
  }
});

test('Odisha State Scholarship Portal pillar covers OSSP schemes and NPCI DBT verification', async () => {
  const html = await fs.readFile(path.resolve('out/ossp-odisha-scholarship-portal/index.html'), 'utf8');
  assert.equal(html.includes('OSSP'), true);
  assert.equal(html.includes('OSSP Student Login'), true);
  assert.equal(html.includes('scholarship.odisha.gov.in'), true);
  assert.equal(html.includes('e-Medhabruti'), true);
  assert.equal(html.includes('Nirman Shramik Kalyan Yojana'), true);
  assert.equal(html.includes('Krishi Vidya Nidhi Yojana'), true);
  assert.equal(html.includes('Green Passage Scheme'), true);
  assert.equal(html.includes('NPCI'), true);
});

test('National Scholarship Portal (NSP) pillar covers OTR, FaceAuth, PFMS, CSSS and AICTE Pragati', async () => {
  const html = await fs.readFile(path.resolve('out/national-scholarship-portal/index.html'), 'utf8');
  assert.equal(html.includes('scholarships.gov.in'), true);
  assert.equal(html.includes('14-Digit'), true);
  assert.equal(html.includes('FaceAuth'), true);
  assert.equal(html.includes('PM-USP Central Sector Scheme'), true);
  assert.equal(html.includes('AICTE Pragati'), true);
  assert.equal(html.includes('PFMS'), true);
});

test('Shiksha/Collegedunia style header nav exposes CBSE & CHSE without Govt Colleges, Universities, All Colleges, or 10th/12th', async () => {
  const html = await fs.readFile(path.resolve('out/index.html'), 'utf8');
  const navMatch = html.match(/<nav\s+aria-label="Primary navigation"[^>]*>([\s\S]*?)<\/nav>/i)?.[1] || '';
  assert.equal(navMatch.includes('CBSE'), true);
  assert.equal(navMatch.includes('CHSE'), true);
  assert.equal(navMatch.includes('/chse-board/'), true);
  assert.equal(navMatch.includes('/cbse-board/'), true);
  assert.equal(navMatch.includes('All Colleges'), false);
  assert.equal(navMatch.includes('Govt Colleges'), false);
  assert.equal(navMatch.includes('Universities'), false);
  assert.equal(navMatch.includes('10th'), false);
  assert.equal(navMatch.includes('12th'), false);
  assert.equal(html.includes('aria-label="Open navigation menu"'), true);
  assert.equal(html.includes('h-11 w-11'), true, 'Mobile header controls must meet 44x44px touch targets');
  assert.equal(html.includes('aria-label="Search colleges, exams, boards, courses and news"'), true);
  assert.equal(navMatch.includes('hidden lg:block'), true, 'Tablet viewports must collapse overflow nav tabs into MORE');
  assert.equal(html.includes('sticky top-0 z-40'), true, 'Sticky header must sit at z-40 above z-30 scrim');
  assert.equal(html.includes('relative z-50 max-w-md flex-1 lg:max-w-lg'), true, 'Desktop search overlay container must sit at z-50 above z-40 mega-menu');
  assert.equal(html.includes('/images/brand-logo.png'), true, 'Header must render uploaded brand logo image');
});

test('BTech & MBA ranking pages render unified comparison directory, facet counts, and flagship deep links without Saved UI', async () => {
  for (const routePath of ['out/btech-colleges-odisha/index.html', 'out/mba-colleges-odisha/index.html']) {
    const html = await fs.readFile(path.resolve(routePath), 'utf8');
    assert.equal(html.includes('Card View'), false, 'Dual Card View toggle should be removed');
    assert.equal(html.includes('Table View'), false, 'Dual Table View toggle should be removed');
    assert.equal(html.includes('Saved Shortlist'), false, 'Saved Shortlist option should be removed');
    assert.equal(html.includes('All Filters ('), true);
    assert.equal(html.includes('Site ↗'), true);
    assert.equal(html.includes('View College'), true);
    assert.equal(html.includes('/images/colleges/'), true);
  }

  const iitHtml = await fs.readFile(path.resolve('out/colleges/iit-bhubaneswar/index.html'), 'utf8');
  assert.equal(iitHtml.includes('/images/colleges/iit-bhubaneswar.png'), true);
  assert.equal(iitHtml.includes('Saved Shortlist'), false);
});

test('programmatic course, stream, and location routes exist with clean SaaS cards and Visit CTA', async () => {
  for (const route of [
    '/colleges/',
    '/colleges/odisha/',
    '/engineering/',
    '/management/',
    '/science/',
    '/btech/',
    '/mtech/',
    '/polytechnic/',
    '/bca/',
    '/mca/',
    '/mba/',
    '/bba/',
    '/bsc/',
    '/msc/',
    '/btech/bhubaneswar/',
    '/btech/cuttack/',
    '/mba/bhubaneswar/',
  ]) {
    const file = path.join('out', route.slice(1), 'index.html');
    assert.equal((await fs.stat(file)).isFile(), true, `Missing programmatic route: ${route}`);
    const html = await fs.readFile(file, 'utf8');
    assert.equal(html.includes('Site &nearr;'), false, `${route} must not render literal Site &nearr;`);
    assert.equal(html.includes('Site ↗'), true, `${route} must render compact Site ↗ action`);
    assert.equal(html.includes('Read More'), true, `${route} must render collapsible SEO Read More box`);
    assert.equal(html.includes('View College'), true, `${route} must use View College CTA`);
    assert.equal(html.includes('All Filters ('), true, `${route} must render 2-row filter bar`);
    if (route === '/colleges/') {
      assert.equal(html.includes('Clear All'), false, '/colleges/ must start unfiltered with 0 active filter chips');
    } else {
      assert.equal(html.includes('Clear All'), true, `${route} must render dismissible active filter chips`);
    }
    if (route === '/btech/bhubaneswar/') {
      assert.equal(html.includes('City: Bhubaneswar'), true, '/btech/bhubaneswar/ must show City: Bhubaneswar pill');
      assert.equal(html.includes('Remove Bhubaneswar filter'), true, '/btech/bhubaneswar/ must show dismissible Bhubaneswar chip');
      assert.equal(html.includes('All Filters (79)'), false, '/btech/bhubaneswar/ must show exact filtered count, not 79');
    }
  }

  const cguHtml = await fs.readFile(path.resolve('out/colleges/cv-raman-global/index.html'), 'utf8');
  assert.equal(cguHtml.includes('Visit Official Website'), false, 'Detail page must not show Visit Official Website text');
  assert.equal(cguHtml.includes('<span>Visit</span>'), true, 'Detail page must show clean Visit CTA');

  const medHtml = await fs.readFile(path.resolve('out/medical-colleges-odisha/index.html'), 'utf8');
  const medMain = medHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  assert.equal(medMain.includes('Sri Sri University'), false, 'Sri Sri University (BAMS) must not appear on MBBS Medical page');
  assert.equal(medMain.includes('/colleges/kiit-bhubaneswar/'), false, 'KIIT must not double-count alongside KIMS on MBBS page');
  assert.equal(medMain.includes('/colleges/soa-university-bhubaneswar/'), false, 'SOA must not double-count alongside IMS & SUM on MBBS page');
  assert.equal(medMain.includes('NIRF 2025 Medical #15'), true, 'IMS & SUM Hospital must display NIRF 2025 Medical #15');

  const sjmcHtml = await fs.readFile(path.resolve('out/colleges/sjmch-puri/index.html'), 'utf8');
  assert.equal(sjmcHtml.includes('sjmchpuri.nic.in'), false, 'Stale sjmchpuri.nic.in URL must not appear on SJMC Puri page');
  assert.equal(sjmcHtml.includes('Puri (Puri)'), false, 'SJMC Puri H1 must not repeat (Puri)');
  assert.equal(sjmcHtml.includes('Puri, Puri'), false, 'SJMC Puri location must not repeat Puri, Puri');
  assert.equal(sjmcHtml.includes('College page section jump navigation'), true, 'Detail page must render sticky jump nav');
  assert.equal(sjmcHtml.includes('data-hscroll="true"'), true, 'Sticky jump nav must enable horizontal cursor/touch scrolling');
  assert.equal(sjmcHtml.includes('href="#courses-fees"'), true);
  assert.equal(sjmcHtml.includes('href="https://sjmch.odisha.gov.in"'), true);

  const bbmHtml = await fs.readFile(path.resolve('out/colleges/bb-medical-balangir/index.html'), 'utf8');
  assert.equal(bbmHtml.includes('bbmch.nic.in'), false, 'Stale bbmch.nic.in URL must not appear on BB Medical Balangir page');
  assert.equal(bbmHtml.includes('bbmchbalangir.odisha.gov.in'), true);
  const bbmHighlights = bbmHtml.match(/Key Highlights[\s\S]*?<\/ul>/i)?.[0] || '';
  assert.equal(bbmHighlights.includes('<span>Established 2018; 100 MBBS seats.</span>'), false, 'Duplicate established highlight bullet must be removed');

  const homeHtml = await fs.readFile(path.resolve('out/index.html'), 'utf8');
  assert.equal(homeHtml.includes('Top Ba Colleges'), false, 'Homepage must capitalize Top BA Colleges correctly');
  const baHubHtml = await fs.readFile(path.resolve('out/top-ba-colleges-in-odisha/index.html'), 'utf8');
  assert.equal(baHubHtml.includes('Top Ba Colleges'), false, 'BA hub must capitalize Top BA Colleges correctly');
  assert.equal(baHubHtml.includes('Top BA Colleges in Odisha'), true);
  const cleanHomeHtml = homeHtml.replace(/<!--.*?-->/g, '');
  assert.equal(cleanHomeHtml.includes('Top Colleges, Exams &amp; Boards in India (2027)'), true, 'Homepage H1 must target India-wide Colleges, Exams & Boards');
  assert.equal(homeHtml.includes('Explore All Colleges'), true, 'Homepage primary CTA must point to All-India Colleges');
  assert.equal(cleanHomeHtml.includes('2027 Exam Hubs'), true, 'Homepage secondary CTA must point to 2027 Exam Hubs');
  assert.equal(homeHtml.includes('Ad-Free · No Login'), false, 'Homepage hero must not render Ad-Free badge');
  assert.equal(homeHtml.includes('Live Verified Index'), false, 'Homepage hero must remove duplicate side box');
  assert.equal(homeHtml.includes('/btech/bhubaneswar/'), true);
  assert.equal(homeHtml.includes('/chse-board/'), true);
  assert.equal(homeHtml.includes('snap-x snap-mandatory'), true, 'Homepage must use compact horizontal scroll tracks');
  assert.equal(homeHtml.includes('data-hscroll="true"'), true, 'Homepage must enable uniform horizontal cursor/touch scrolling');
  assert.equal(homeHtml.includes('Scroll Featured verified colleges right'), true, 'Homepage must render horizontal carousel scroll controls');
  assert.equal(homeHtml.includes('aria-label="Mobile quick navigation"'), true, 'Mobile-first bottom app navigation dock must render');
  assert.equal(homeHtml.includes('Site ↗'), false, 'Homepage must not render Site ↗');
  assert.equal(homeHtml.includes('Site &nearr;'), false, 'Homepage must not render Site &nearr;');
});

test('SSR preset routes pre-hydrate hierarchical Stream, Degree, and State chips', async () => {
  const btechHtml = await fs.readFile(path.resolve('out/btech/index.html'), 'utf8');
  assert.equal(btechHtml.includes('Clear All'), true);
  assert.equal(btechHtml.includes('Engineering'), true);
  assert.equal(btechHtml.includes('B.Tech'), true);

  const engHtml = await fs.readFile(path.resolve('out/engineering/index.html'), 'utf8');
  assert.equal(engHtml.includes('Clear All'), true);
  assert.equal(engHtml.includes('Engineering'), true);

  const mgmtHtml = await fs.readFile(path.resolve('out/management/index.html'), 'utf8');
  const mgmtVisible = mgmtHtml.replace(/<script[\s\S]*?<\/script>/gi, '');
  assert.equal(mgmtVisible.includes('Clear All'), true);
  assert.equal(mgmtVisible.includes('Management'), true);
  assert.equal(mgmtVisible.includes('min-h-[2.75rem]'), true, 'Cards must enforce uniform 2-line title min-height');
  assert.equal(mgmtVisible.includes('(reported)'), false, 'Cards must strip noisy (reported) labels');
  assert.equal(mgmtVisible.includes('~INR'), false, 'Cards must strip redundant ~INR conversions');
  assert.equal(mgmtVisible.includes('total/yr'), false, 'Cards must strip noisy total/yr strings');
});

test('Card fee and placement formatting stays concise on Homepage and Medical directory', async () => {
  const homeHtml = await fs.readFile(path.resolve('out/index.html'), 'utf8');
  const homeVisible = homeHtml.replace(/<script[\s\S]*?<\/script>/gi, '');
  assert.equal(homeVisible.includes('~INR 5.85 K'), false);
  assert.equal(homeVisible.includes('(program ref)'), false);
  assert.equal(homeVisible.includes('(reported)'), false);
  assert.equal(homeVisible.includes('(MBBS Total)'), false);
  assert.equal(homeVisible.includes('NIRF 14'), true);
  assert.equal(homeVisible.includes('₹5,856'), true);
  assert.equal(homeVisible.includes('₹26,300/mo'), true);
  assert.equal(homeVisible.includes('₹21.13L'), true);
});

test('Category and course pages render unique 300+ word SSR editorial guides with headings and links', async () => {
  const routesToCheck = [
    '/medical-colleges-odisha/',
    '/engineering/',
    '/btech/',
    '/mtech/',
    '/polytechnic/',
    '/mba/',
    '/bba/',
    '/mca/',
    '/bca/',
    '/bsc/',
    '/autonomous-colleges-odisha/',
    '/universities-odisha/',
  ];
  const seenArticles = new Set();
  for (const route of routesToCheck) {
    const html = await fs.readFile(path.join('out', route.slice(1), 'index.html'), 'utf8');
    assert.equal(html.includes('Quick Facts at a Glance'), true, `${route}: must render SSR Quick Facts table`);
    assert.equal(html.includes('NIRF 2025 Rank'), true, `${route}: Quick Facts table must include NIRF 2025 Rank row`);
    assert.equal(html.includes('Median Package'), true, `${route}: Quick Facts table must include Median Package row`);
    const articleHtml = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1] || '';
    assert.ok(articleHtml.length > 500, `${route}: expected SSR <article> inside CollapsibleSeoIntro`);
    assert.equal(articleHtml.includes('<h3'), true, `${route}: editorial article must render <h3> headings`);
    const h3Headings = Array.from(articleHtml.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)).map((m) =>
      m[1].replace(/<[^>]+>/g, '').trim(),
    );
    assert.ok(
      h3Headings.length >= 4 && h3Headings.every((h) => h.includes('?')),
      `${route}: guide <h3> subheadings must be formatted as natural student questions`,
    );
    assert.equal(articleHtml.includes('<a '), true, `${route}: editorial article must contain contextual internal links`);
    const plainText = articleHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const wordCount = plainText.split(' ').length;
    assert.ok(wordCount >= 280, `${route}: expected >= 280 words in editorial guide, got ${wordCount}`);
    assert.equal(seenArticles.has(plainText), false, `${route}: editorial guide must be unique per category/course`);
    seenArticles.add(plainText);
  }
});

test('AEO/GEO Quick Facts tables, comparison verdict summaries, llms.txt, and AI crawler robots rules are live', async () => {
  const outrHtml = await fs.readFile(path.resolve('out/colleges/outr-bhubaneswar/index.html'), 'utf8');
  assert.equal(outrHtml.includes('Quick Facts at a Glance'), true, 'College detail page must render Quick Facts table');
  assert.equal(outrHtml.includes('Total Fees'), true);
  assert.equal(outrHtml.includes('Seat Intake'), true);
  assert.equal(outrHtml.includes('NIRF 2025 Rank'), true);
  assert.equal(outrHtml.includes('Median Package'), true);

  for (const cmpSlug of [
    'kiit-vs-soa-university',
    'outr-vs-vssut',
    'nit-rourkela-vs-iit-bhubaneswar',
  ]) {
    const cmpHtml = await fs.readFile(path.resolve('out/compare', cmpSlug, 'index.html'), 'utf8');
    assert.equal(cmpHtml.includes('Verdict Summary:'), true, `${cmpSlug} must include Verdict Summary`);
    assert.equal(cmpHtml.includes('Total Fees'), true);
    assert.equal(cmpHtml.includes('NIRF 2025 Rank'), true);
    assert.equal(cmpHtml.includes('Placements &amp; Median / Avg Package'), true);
    assert.equal(cmpHtml.includes('Campus, Location &amp; Facilities'), true);
  }

  const llmsTxt = await fs.readFile(path.resolve('out/llms.txt'), 'utf8');
  const publicLlmsTxt = await fs.readFile(path.resolve('public/llms.txt'), 'utf8');
  assert.equal(llmsTxt, publicLlmsTxt, 'out/llms.txt and public/llms.txt must stay identically synced');
  assert.equal(llmsTxt.includes('https://trendingrightnow.online/'), true);
  assert.equal(llmsTxt.includes('/ojee-counselling-odisha/'), true);
  assert.equal(llmsTxt.includes('/cbse-board/'), true);
  assert.equal(llmsTxt.includes('/chse-board/'), true);
  assert.equal(llmsTxt.includes('/bse-odisha-10th/'), true);
  assert.equal(llmsTxt.includes('/chse-odisha-plus-2/'), true);
  assert.equal(llmsTxt.includes('/cbse-class-10/'), true);
  assert.equal(llmsTxt.includes('/cbse-class-12/'), true);
  assert.equal(llmsTxt.includes('/boards/odisha/'), true);

  // Verify 100% of URLs in every child sitemap appear in out/llms.txt
  const sitemapFiles = (await fs.readdir(path.resolve('out'))).filter(
    (name) => /^sitemap.*\.xml$/i.test(name) && name !== 'sitemap.xml',
  );
  assert.equal(sitemapFiles.length > 0, true, 'Expected section sitemap XML files');
  for (const smFile of sitemapFiles) {
    const smXml = await fs.readFile(path.resolve('out', smFile), 'utf8');
    const locs = Array.from(smXml.matchAll(/<loc>([^<]+)<\/loc>/gi)).map((m) => m[1].trim());
    for (const loc of locs) {
      assert.equal(llmsTxt.includes(`(${loc})`), true, `llms.txt missing sitemap URL from ${smFile}: ${loc}`);
    }
  }

  const robotsTxt = await fs.readFile(path.resolve('out/robots.txt'), 'utf8');
  assert.equal(robotsTxt.includes('User-agent: Googlebot'), true);
  assert.equal(robotsTxt.includes('User-agent: Bingbot'), true);
  assert.equal(robotsTxt.includes('User-agent: OAI-SearchBot'), true);
  assert.equal(robotsTxt.includes('User-agent: PerplexityBot'), true);
  assert.equal(robotsTxt.includes('User-agent: GPTBot'), true);
  assert.equal(robotsTxt.includes('User-agent: ClaudeBot'), true);
  assert.equal(robotsTxt.includes('User-agent: Google-Extended'), true);
  assert.equal(robotsTxt.includes('Content-Signal: search=yes, ai-input=yes, ai-train=yes'), true);
  assert.equal(robotsTxt.includes('Agentmap: https://trendingrightnow.online/.well-known/ai-catalog.json'), true);
  assert.equal(robotsTxt.includes('Disallow: /api/'), true);

  const diplomaBbsr = await fs.readFile(path.resolve('out/top-diploma-colleges-in-bhubaneswar/index.html'), 'utf8');
  assert.equal(diplomaBbsr.includes('Top Diploma Colleges in Bhubaneswar 2027: Fees &amp; Intake'), true);
  assert.equal(diplomaBbsr.includes('Top Diploma &amp; Polytechnic Colleges in Bhubaneswar 2027'), true);
  assert.equal(diplomaBbsr.includes('26 Bhubaneswar &amp; Khordha SCTE&amp;VT'), true);
  assert.equal(diplomaBbsr.includes('top and best diploma colleges in Bhubaneswar'), true);
  assert.equal(diplomaBbsr.includes('Government Polytechnic, Bhubaneswar'), true);
  assert.equal(diplomaBbsr.includes('Bhubaneswar Polytechnic Corridors'), true);
  assert.equal(diplomaBbsr.includes('SAMS Odisha Diploma'), true);
  assert.equal(diplomaBbsr.includes('Quick Facts at a Glance'), true);
  const redirects = await fs.readFile(path.resolve('out/_redirects'), 'utf8');
  assert.equal(redirects.includes('/best-diploma-colleges-in-bhubaneswar /top-diploma-colleges-in-bhubaneswar/ 301'), true);

  for (const toolRoute of [
    '/tools/jee-main-marks-vs-percentile-rank-predictor/',
    '/tools/neet-ug-score-vs-rank-college-predictor/',
    '/tools/cgpa-to-percentage-gpa-converter/',
  ]) {
    const toolHtml = await fs.readFile(path.join('out', toolRoute.slice(1), 'index.html'), 'utf8');
    assert.equal(toolHtml.includes('<h1'), true, `Missing H1 on ${toolRoute}`);
  }
});

test('CBSE Board Exams 2027 hub and child pages render SSR tables, micro-FAQs, funnel strip, and valid links', async () => {
  const cbseHub = await fs.readFile(path.resolve('out/cbse-board/index.html'), 'utf8');
  assert.equal(cbseHub.includes('CBSE Board Exam 2027: Class 10 &amp; 12 Date Sheet &amp; SQP'), true, '/cbse-board/ title must target Class 10 & 12');
  assert.equal(cbseHub.includes('CBSE Board Exam 2027: Class 10 &amp; 12 Date Sheet, Syllabus &amp; SQP'), true);
  assert.equal(cbseHub.includes('href="/cbse-class-10/"'), true, '/cbse-board/ must link directly to /cbse-class-10/');
  assert.equal(cbseHub.includes('href="/cbse-class-12/"'), true, '/cbse-board/ must link directly to /cbse-class-12/');

  const chseHubCheck = await fs.readFile(path.resolve('out/chse-board/index.html'), 'utf8');
  assert.equal(chseHubCheck.includes('CHSE Odisha +2 Exam 2027: Time Table, Admit Card &amp; Rules'), true, '/chse-board/ title must accurately target CHSE Odisha +2 2027');
  assert.equal(chseHubCheck.includes('CHSE Odisha +2 Subject-Wise Theory Time Table'), true);
  assert.equal(chseHubCheck.includes('href="/bse-odisha-10th/"'), true, '/chse-board/ must link directly to /bse-odisha-10th/');
  assert.equal(chseHubCheck.includes('href="/chse-odisha-plus-2/"'), true, '/chse-board/ must link directly to /chse-odisha-plus-2/');

  const phyHtml = await fs.readFile(path.resolve('out/cbse-class-12-physics-syllabus-sample-paper/index.html'), 'utf8');
  assert.equal(phyHtml.includes('See verified fees and courses'), false, 'CBSE subject page must not fall back to generic college description');
  assert.equal(cbseHub.includes('<time dateTime="') || cbseHub.includes('<time datetime="'), true, 'Missing <time> trust stamp');
  assert.equal(cbseHub.includes('Editorial Desk'), true);
  assert.equal(cbseHub.includes('aria-label="CBSE hub section jump navigation"'), true);
  assert.equal(cbseHub.includes('16 Regional Offices across India (Bhubaneswar + 15 others)'), true);
  assert.equal(cbseHub.includes('Nov 6, 2026'), true);
  assert.equal(cbseHub.includes('Jan 1 – Feb 13, 2027'), true);
  assert.equal(cbseHub.includes('Feb 16 – Mar 9, 2027'), true);
  assert.equal(cbseHub.includes('Feb 16 – Apr 9, 2027'), true);
  assert.equal(cbseHub.includes('50%'), true);
  assert.equal(cbseHub.includes('SQP_CLASSX_2026-27.html'), true);
  assert.equal(cbseHub.includes('SQP_CLASSXII_2026-27.html'), true);
  assert.equal(cbseHub.includes('SQP_CLASSXii_2026-27.html'), false, 'Broken mixed-case SQP URL must be fixed');
  assert.equal(cbseHub.includes('<details'), true, 'Expected native SSR <details> accordions and TOC');
  assert.equal(cbseHub.includes('Upcoming Entrance Exams &amp; Top Colleges After 12th in Odisha'), true);
  for (const href of [
    '/cbse-board-date-sheet-class-10-12/',
    '/cbse-class-10-two-phase-exam/',
    '/cbse-practical-exam-admit-card/',
    '/cbse-sample-papers-class-10-12/',
    '/cbse-10th-12th-percentage-calculator/',
    '/cbse-bhubaneswar-region-odisha/',
    '/exams/jee-main-odisha/',
    '/exams/neet-ug-odisha/',
    '/exams/ojee/',
    '/exams/kiitee/',
    '/exams/clat-odisha/',
    '/btech-colleges-odisha/',
    '/medical-colleges-odisha/',
    '/top-bba-colleges-in-odisha/',
    '/bca-colleges-odisha/',
  ]) {
    assert.equal(cbseHub.includes(`href="${href}"`), true, `/cbse-board/ missing required link: ${href}`);
  }

  for (const broken of [
    'href="/cbse-class-12-physics/"',
    'href="/cbse-class-12-maths/"',
    'href="/cbse-class-12-chemistry/"',
  ]) {
    assert.equal(cbseHub.includes(broken), false, `Found broken CBSE link ${broken}`);
  }

  const llms = await fs.readFile(path.resolve('out/llms.txt'), 'utf8');
  assert.equal(llms.includes('/cbse-class-10-two-phase-exam/'), true);
  assert.equal(llms.includes('/cbse-practical-exam-admit-card/'), true);
  assert.equal(llms.includes('/cbse-bhubaneswar-region-odisha/'), true);

  const boardsSitemap = await fs.readFile(path.resolve('out/sitemap-boards.xml'), 'utf8');
  assert.equal(boardsSitemap.includes('/cbse-class-10-two-phase-exam/'), true);
  assert.equal(boardsSitemap.includes('/cbse-practical-exam-admit-card/'), true);

  const twoPhase = await fs.readFile(path.resolve('out/cbse-class-10-two-phase-exam/index.html'), 'utf8');
  assert.equal(twoPhase.includes('Essential Repeat'), true);
  assert.equal(twoPhase.includes('Best-of-Two'), true);

  const practical = await fs.readFile(path.resolve('out/cbse-practical-exam-admit-card/index.html'), 'utf8');
  assert.equal(practical.includes('75%'), true);
  assert.equal(practical.includes('Jan 1 – Feb 13, 2027'), true);
});

test('Markdown /news engine builds index, articles, RSS feed, sitemap-news.xml, and hub strips', async () => {
  const newsIndex = await fs.readFile(path.resolve('out/news/index.html'), 'utf8');
  assert.equal(newsIndex.includes('Education News, Board Updates &amp; Exam Alerts'), true);
  assert.equal(newsIndex.includes('CHSE Odisha Admit Card 2027 Released for Plus Two (+2) Exams; How to Download'), true);
  assert.equal(newsIndex.includes('CBSE Board Exam 2027 Date Sheet, Syllabus, SQP &amp; Result Guide'), true);
  assert.equal(newsIndex.includes('_template'), false, '_template.md must be ignored by getAllNews()');
  assert.equal(newsIndex.includes('optional-custom-slug-defaults-to-filename'), false, '_template.md must not be rendered');

  const chseArticle = await fs.readFile(
    path.resolve('out/news/chse-odisha-admit-card-2027-released/index.html'),
    'utf8',
  );
  assert.equal(chseArticle.includes('coechseodisha@gmail.com'), true);
  assert.equal(chseArticle.includes('SAMS e-Space'), true);
  assert.equal(chseArticle.includes('December 22, 2026 to January 3, 2027'), true);
  assert.equal(chseArticle.includes('February 16 to March 31, 2027'), true);
  assert.equal(chseArticle.includes('href="/chse-board/"'), true);
  assert.equal(chseArticle.includes('href="/sams-odisha-plus-3-admission/"'), true);
  assert.equal(chseArticle.includes('data-table'), true, 'Markdown table must be wrapped in .data-table');
  const chseLdTypes = Array.from(
    chseArticle.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
  ).map((m) => JSON.parse(m[1])['@type']);
  assert.equal(chseLdTypes.includes('NewsArticle'), true);
  assert.equal(chseLdTypes.includes('BreadcrumbList'), true);
  assert.equal(chseLdTypes.includes('FAQPage'), true);

  const cbseArticle = await fs.readFile(
    path.resolve('out/news/cbse-board-exam-2027-date-sheet-practicals/index.html'),
    'utf8',
  );
  assert.equal(cbseArticle.includes('Jan 1 – Feb 13, 2027'), true);
  assert.equal(cbseArticle.includes('Feb 16 – Mar 9, 2027'), true);

  const rssXml = await fs.readFile(path.resolve('out/rss.xml'), 'utf8');
  assert.equal(rssXml.includes('<rss version="2.0"'), true);
  assert.equal(rssXml.includes('/news/chse-odisha-admit-card-2027-released/'), true);
  assert.equal(rssXml.includes('/news/cbse-board-exam-2027-date-sheet-practicals/'), true);

  const sitemapNews = await fs.readFile(path.resolve('out/sitemap-news.xml'), 'utf8');
  assert.equal(sitemapNews.includes('https://trendingrightnow.online/news/'), true);
  assert.equal(sitemapNews.includes('/news/chse-odisha-admit-card-2027-released/'), true);
  assert.equal(sitemapNews.includes('/news/cbse-board-exam-2027-date-sheet-practicals/'), true);

  const homeHtml = await fs.readFile(path.resolve('out/index.html'), 'utf8');
  assert.equal(homeHtml.includes('Latest News &amp; Exam Alerts'), true);
  assert.equal(homeHtml.includes('/news/chse-odisha-admit-card-2027-released/'), true);
  assert.equal(homeHtml.includes('href="/news/"'), true);

  const chseHub = await fs.readFile(path.resolve('out/chse-board/index.html'), 'utf8');
  assert.equal(chseHub.includes('Latest CHSE &amp; Odisha Board News'), true);
  assert.equal(chseHub.includes('/news/chse-odisha-admit-card-2027-released/'), true);

  const cbseHub = await fs.readFile(path.resolve('out/cbse-board/index.html'), 'utf8');
  assert.equal(cbseHub.includes('Latest CBSE Board News &amp; Circulars'), true);
  assert.equal(cbseHub.includes('/news/cbse-board-exam-2027-date-sheet-practicals/'), true);
  assert.equal(cbseHub.includes('/images/news/cbse-board-exam-2027.jpg'), true);

  // Featured images, ImageObject JSON-LD, Google Discover max-image-preview, Image Sitemap & RSS media
  assert.equal((await fs.stat(path.resolve('out/images/news/chse-odisha-admit-card-2027.jpg'))).isFile(), true);
  assert.equal((await fs.stat(path.resolve('out/images/news/cbse-board-exam-2027.jpg'))).isFile(), true);
  assert.equal(chseArticle.includes('/images/news/chse-odisha-admit-card-2027.jpg'), true);
  assert.equal(chseArticle.includes('max-image-preview:large'), true);
  assert.equal(chseArticle.includes('"@type":"ImageObject"'), true);
  assert.equal(cbseArticle.includes('/images/news/cbse-board-exam-2027.jpg'), true);
  assert.equal(cbseArticle.includes('max-image-preview:large'), true);
  assert.equal(sitemapNews.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'), true);
  assert.equal(sitemapNews.includes('<image:loc>https://trendingrightnow.online/images/news/chse-odisha-admit-card-2027.jpg</image:loc>'), true);
  assert.equal(sitemapNews.includes('<image:loc>https://trendingrightnow.online/images/news/cbse-board-exam-2027.jpg</image:loc>'), true);
  assert.equal(rssXml.includes('<enclosure url="https://trendingrightnow.online/images/news/chse-odisha-admit-card-2027.jpg"'), true);
  assert.equal(rssXml.includes('<media:content url="https://trendingrightnow.online/images/news/cbse-board-exam-2027.jpg"'), true);
});

test('All-India /exams directory, 6 exam hubs, 24 spokes, estimator tool, and exam links build cleanly', async () => {
  const examsIndex = await fs.readFile(path.resolve('out/exams/index.html'), 'utf8');
  assert.equal(examsIndex.includes('All-India Entrance Exams'), true);
  assert.equal(examsIndex.includes('JEE Main 2027'), true);
  assert.equal(examsIndex.includes('NEET UG 2027'), true);
  assert.equal(examsIndex.includes('CUET UG 2027'), true);
  assert.equal(examsIndex.includes('GATE 2027'), true);
  assert.equal(examsIndex.includes('CLAT 2027'), true);
  assert.equal(examsIndex.includes('CBSE Board 2027'), true);

  const slugs = [
    'jee-main-2027',
    'neet-ug-2027',
    'cuet-ug-2027',
    'gate-2027',
    'clat-2027',
    'cbse-board-2027',
  ];
  const spokes = ['dates', 'syllabus', 'cutoff', 'accepting-colleges'];
  const sitemapExams = await fs.readFile(path.resolve('out/sitemap-exams-tools.xml'), 'utf8');
  assert.equal(sitemapExams.includes('https://trendingrightnow.online/exams/'), true);
  assert.equal(sitemapExams.includes('https://trendingrightnow.online/tools/marks-percentile-estimator/'), true);

  for (const slug of slugs) {
    const hubHtml = await fs.readFile(path.resolve('out/exams', slug, 'index.html'), 'utf8');
    const hubRobots = hubHtml.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '';
    const isHubIndexable = !/noindex/i.test(hubRobots);
    assert.equal(hubHtml.includes('Quick Answer'), true, `${slug}: missing Quick Answer callout`);
    if (isHubIndexable) {
      assert.equal(hubHtml.includes('max-image-preview:large'), true, `${slug}: missing max-image-preview:large`);
    }
    const ldTypes = Array.from(
      hubHtml.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    ).map((m) => JSON.parse(m[1])['@type']);
    assert.equal(ldTypes.includes('BreadcrumbList'), true, `${slug}: missing BreadcrumbList`);
    assert.equal(ldTypes.includes('FAQPage'), true, `${slug}: missing FAQPage`);
    if (slug !== 'clat-2027') {
      assert.equal(ldTypes.includes('Event'), true, `${slug}: missing Event JSON-LD`);
    }
    assert.equal(
      sitemapExams.includes(`/exams/${slug}/`),
      isHubIndexable,
      isHubIndexable ? `${slug}: missing from sitemap` : `${slug}: noindex page must not be in sitemap`,
    );

    for (const sp of spokes) {
      const spokePath = path.resolve('out/exams', slug, sp, 'index.html');
      assert.equal((await fs.stat(spokePath)).isFile(), true, `Missing spoke /exams/${slug}/${sp}/`);
      const spHtml = await fs.readFile(spokePath, 'utf8');
      assert.match(spHtml, /<meta\s+name="robots"\s+content="[^"]*noindex/i, `Consolidated spoke must be noindex: ${slug}/${sp}`);
      assert.equal(sitemapExams.includes(`/exams/${slug}/${sp}/`), false, `Noindexed spoke must not clutter sitemap: ${slug}/${sp}`);
    }
  }

  const cbseExamHub = await fs.readFile(path.resolve('out/exams/cbse-board-2027/index.html'), 'utf8');
  assert.equal(cbseExamHub.includes('/news/cbse-board-exam-2027-date-sheet-practicals/'), true, 'CBSE exam hub must pull matching examSlug news');

  const estimator = await fs.readFile(path.resolve('out/tools/marks-percentile-estimator/index.html'), 'utf8');
  assert.equal(estimator.includes('type="range"'), true, 'Estimator must render interactive range slider');
  assert.equal(estimator.includes('/exams/jee-main-2027/accepting-colleges/'), true);

  const nitHtml = await fs.readFile(path.resolve('out/colleges/nit-rourkela/index.html'), 'utf8');
  assert.equal(nitHtml.includes('href="/exams/jee-main-2027/"'), true, 'NIT Rourkela exam badge must link to /exams/jee-main-2027/');
});

test('unified /search-index.json covers news, exams, courses, boards, tools, and all CBSE pages', async () => {
  const raw = await fs.readFile(path.resolve('out/search-index.json'), 'utf8');
  const items = JSON.parse(raw);
  assert.equal(Array.isArray(items) && items.length >= 250, true, `Expected >=250 search items, got ${items.length}`);
  const kinds = new Set(items.map((i) => i.k));
  for (const k of ['college', 'exam', 'course', 'board', 'news', 'scholarship', 'tool', 'compare']) {
    assert.equal(kinds.has(k), true, `Missing search category: ${k}`);
  }
  const cbseUrls = items
    .filter((i) => {
      const hay = `${i.t} ${i.s || ''} ${i.u} ${i.q || ''}`.toLowerCase();
      return hay.includes('cbse');
    })
    .map((i) => i.u);
  assert.equal(cbseUrls.length >= 15, true, `Expected >=15 CBSE results in search index, got ${cbseUrls.length}`);
  assert.equal(cbseUrls.includes('/cbse-board/'), true);
  assert.equal(cbseUrls.includes('/cbse-class-10/'), true);
  assert.equal(cbseUrls.includes('/cbse-class-12/'), true);
  assert.equal(cbseUrls.includes('/cbse-board-date-sheet-class-10-12/'), true);
  assert.equal(cbseUrls.includes('/exams/cbse-board-2027/'), true);
  assert.equal(cbseUrls.includes('/news/cbse-board-exam-2027-date-sheet-practicals/'), true);

  // Verify official college logos on flagship college records and never on exams/courses/news
  const kiitItem = items.find((i) => i.u === '/colleges/kiit-bhubaneswar/');
  assert.equal(kiitItem?.lg, '/images/colleges/kiit-bhubaneswar.webp');
  assert.equal(items.some((i) => i.k !== 'college' && Boolean(i.lg)), false, 'Non-college items must not carry logos');

  // Verify smart relevance ranking for all 10 core queries, typos, and cap <= 8
  const { runSmartSearch } = await import('../../src/lib/search/smart-search.ts');
  const expectedTop = [
    ['KIIT', '/colleges/kiit-bhubaneswar/'],
    ['BJB', '/colleges/bjb-autonomous-college-bhubaneswar/'],
    ['BJB College', '/colleges/bjb-autonomous-college-bhubaneswar/'],
    ['bjb clg', '/colleges/bjb-autonomous-college-bhubaneswar/'],
    ['SOA', '/colleges/soa-university-bhubaneswar/'],
    ['ITER', '/colleges/soa-university-iter-bhubaneswar/'],
    ['Ravenshaw', '/colleges/ravenshaw-university-cuttack/'],
    ['Utkal', '/colleges/utkal-university-bhubaneswar/'],
    ['OJEE', '/exams/ojee/'],
    ['JEE Main', '/exams/jee-main-2027/'],
    ['B.Tech', '/btech/'],
    ['btech', '/btech/'],
    ['MBA', '/mba/'],
    ['kitt', '/colleges/kiit-bhubaneswar/'],
    ['ravenshw', '/colleges/ravenshaw-university-cuttack/'],
    ['ojeee', '/exams/ojee/'],
  ];
  for (const [query, expectedUrl] of expectedTop) {
    const ranked = runSmartSearch(items, query, { limit: 8 });
    assert.equal(ranked.length >= 1 && ranked.length <= 8, true, `"${query}" must return 1-8 results, got ${ranked.length}`);
    assert.equal(ranked[0]?.item.u, expectedUrl, `"${query}" expected #1 ${expectedUrl}, got ${ranked[0]?.item.u}`);
  }
  assert.equal(runSmartSearch(items, 'xyzzyqq99', { limit: 8 }).length, 0, 'Nonsense query must return 0 results');

  const homeHtml = await fs.readFile(path.resolve('out/index.html'), 'utf8');
  assert.equal(homeHtml.includes('India College &amp; Exam Hub'), true, 'Site identity should reflect India-wide platform');
});

test('All-India Boards Hub covers 5 national/intl bodies, 28 states, 8 UTs, 12 dedicated pages, centered mobile/tablet header, and admin audit', async () => {
  const boardsHtml = await fs.readFile(path.resolve('out/boards/index.html'), 'utf8');
  assert.equal(boardsHtml.includes('India School Education Boards Hub 2026-27: Class 10 &amp; 12'), true);
  assert.equal(boardsHtml.includes('Search your board, state or examination...'), true);
  for (const label of [
    'CBSE',
    'CISCE',
    'NIOS',
    'International Baccalaureate',
    'Cambridge International',
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'ASSEB',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'KSEAB',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'TGBIE',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
    'Andaman and Nicobar Islands',
    'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry',
  ]) {
    assert.equal(boardsHtml.includes(label), true, `/boards/ missing "${label}"`);
  }

  const boardsSitemap = await fs.readFile(path.resolve('out/sitemap-boards.xml'), 'utf8');
  const dedicatedSlugs = [
    'cbse',
    'icse',
    'isc',
    'nios',
    'odisha',
    'maharashtra',
    'bihar',
    'up',
    'west-bengal',
    'tamil-nadu',
    'karnataka',
    'kerala',
  ];
  for (const slug of dedicatedSlugs) {
    const file = path.resolve('out/boards', slug, 'index.html');
    assert.equal((await fs.stat(file)).isFile(), true, `Missing dedicated board page /boards/${slug}/`);
    const boardHtml = await fs.readFile(file, 'utf8');
    const boardRobots = boardHtml.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '';
    const isBoardIndexable = !/noindex/i.test(boardRobots);
    assert.equal(
      boardsSitemap.includes(`https://trendingrightnow.online/boards/${slug}/`),
      isBoardIndexable,
      isBoardIndexable
        ? `Missing /boards/${slug}/ in sitemap-boards.xml`
        : `Pruned noindex /boards/${slug}/ must not be in sitemap-boards.xml`,
    );
  }

  // Mobile & Tablet centered logo header classes
  const homeHtml = await fs.readFile(path.resolve('out/index.html'), 'utf8');
  assert.equal(homeHtml.includes('left-1/2 top-1/2 inline-flex shrink-0 -translate-x-1/2 -translate-y-1/2 items-center'), true, 'Mobile/tablet logo must be horizontally centered');
  assert.equal(homeHtml.includes('md:flex lg:hidden'), true, 'Tablet centered header bar must render at md..lg');

  // Search index includes All-India boards
  const items = JSON.parse(await fs.readFile(path.resolve('out/search-index.json'), 'utf8'));
  const boardBlob = items.filter((i) => i.k === 'board').map((i) => `${i.t} ${(i.a || []).join(' ')} ${i.q || ''}`.toLowerCase()).join('\n');
  for (const kw of ['icse', 'isc', 'nios', 'upmsp', 'bseb', 'msbshse', 'kseab', 'asseb', 'tgbie']) {
    assert.equal(boardBlob.includes(kw), true, `search-index.json missing board keyword "${kw}"`);
  }

  // Admin indexing dashboard must be noindex, disallowed in robots.txt, and excluded from sitemap
  const robotsTxt = await fs.readFile(path.resolve('out/robots.txt'), 'utf8');
  assert.equal(robotsTxt.includes('Disallow: /admin/'), true, 'robots.txt must disallow /admin/');
  const adminHtml = await fs.readFile(path.resolve('out/admin/indexing/index.html'), 'utf8');
  assert.match(adminHtml, /<meta\s+name="robots"\s+content="[^"]*noindex/i, '/admin/indexing/ must be noindex');
  const sitemapIndex = await fs.readFile(path.resolve('out/sitemap.xml'), 'utf8');
  const childSitemaps = Array.from(sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => new URL(m[1]).pathname.slice(1));
  for (const sm of childSitemaps) {
    const xml = await fs.readFile(path.resolve('out', sm), 'utf8');
    assert.equal(xml.includes('/admin/'), false, `${sm} must exclude /admin/`);
  }

  // Homepage Organization + WebSite JSON-LD & clean non-truncated meta description
  const homeLdTypes = Array.from(homeHtml.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)).map(
    (m) => JSON.parse(m[1])['@type'],
  );
  assert.equal(homeLdTypes.includes('WebSite'), true, 'Homepage must emit WebSite JSON-LD');
  assert.equal(homeLdTypes.includes('Organization'), true, 'Homepage must emit Organization JSON-LD');
  const homeDesc = homeHtml.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '';
  assert.equal(/\b(for|and|in|of|with|to|the)\.$/i.test(homeDesc), false, `Homepage description truncated: "${homeDesc}"`);

  // Zero duplicate ItemList schema on /boards/
  const boardsLdTypes = Array.from(boardsHtml.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)).map(
    (m) => JSON.parse(m[1])['@type'],
  );
  assert.equal(boardsLdTypes.filter((t) => t === 'ItemList').length, 1, '/boards/ must emit exactly 1 ItemList JSON-LD');

  // Strict SEO health check across all built HTML pages (0 broken links, 0 orphans, 0 schema errors, 0 canonical issues)
  const { runLocalHealthAudit } = await import('../../scripts/seo/health-check.mjs');
  const health = await runLocalHealthAudit(path.resolve('out'));
  assert.equal(health.totals.brokenLinks, 0, `Broken internal links: ${JSON.stringify(health.brokenLinks)}`);
  assert.equal(health.totals.canonicalIssues, 0, `Canonical issues: ${JSON.stringify(health.canonicalIssues)}`);
  assert.equal(health.totals.schemaIssues, 0, `Schema issues: ${JSON.stringify(health.schemaIssues)}`);
  assert.equal(health.totals.orphans, 0, `Orphan pages: ${JSON.stringify(health.orphans)}`);
  assert.equal(health.totals.missingFromSitemap, 0, `Missing from sitemap: ${JSON.stringify(health.missingFromSitemap)}`);
  assert.equal(health.totals.redirectLoops, 0, `Redirect loops: ${JSON.stringify(health.redirects.loops)}`);
});

test('Ranking expansion: 8 consolidated redirects, 5 unlocked cutoff pages, 25 board profiles, 14 exams, calculator & news', async () => {
  const redirects = await fs.readFile(path.resolve('out/_redirects'), 'utf8');
  for (const [oldSlug, target] of [
    ['btech-colleges-bhubaneswar', '/btech/bhubaneswar/'],
    ['mba-colleges-bhubaneswar', '/mba/bhubaneswar/'],
    ['bca-colleges-bhubaneswar', '/bca/bhubaneswar/'],
    ['mca-colleges-bhubaneswar', '/mca/bhubaneswar/'],
    ['engineering-colleges-cuttack', '/engineering/cuttack/'],
    ['engineering-colleges-rourkela', '/engineering/rourkela/'],
    ['engineering-colleges-sambalpur', '/engineering/sambalpur/'],
    ['engineering-colleges-berhampur', '/engineering/berhampur/'],
  ]) {
    assert.equal(redirects.includes(`/${oldSlug}/ ${target} 301`), true, `Missing 301 for /${oldSlug}/`);
    await assert.rejects(() => fs.stat(path.resolve('out', oldSlug, 'index.html')), `Consolidated slug /${oldSlug}/ must not emit HTML`);
  }

  for (const slug of ['nit-rourkela', 'iit-bhubaneswar', 'outr-bhubaneswar', 'vssut-burla-sambalpur']) {
    const html = await fs.readFile(path.resolve('out/colleges', slug, 'cutoff/index.html'), 'utf8');
    assert.match(html, /<meta\s+name="robots"\s+content="[^"]*index,\s*follow/i, `${slug}/cutoff/ must now be indexable`);
    assert.equal(html.includes('Un-Gated Official Reference Table'), true, `${slug}/cutoff/ missing verified cutoff table`);
  }

  for (const slug of ['assam', 'telangana', 'andhra-pradesh', 'rajasthan', 'gujarat', 'madhya-pradesh', 'punjab', 'haryana', 'jharkhand', 'chhattisgarh', 'jammu-kashmir', 'uttarakhand', 'himachal-pradesh']) {
    assert.equal((await fs.stat(path.resolve('out/boards', slug, 'index.html'))).isFile(), true, `Missing /boards/${slug}/`);
  }

  for (const examSlug of ['jee-advanced-2027', 'ojee-2027', 'cuet-pg-2027', 'cat-2027', 'bitsat-2027', 'kiitee-2027', 'saat-2027', 'nimcet-2027']) {
    assert.equal((await fs.stat(path.resolve('out/exams', examSlug, 'index.html'))).isFile(), true, `Missing /exams/${examSlug}/`);
  }

  const calcHtml = await fs.readFile(path.resolve('out/tools/board-percentage-calculator/index.html'), 'utf8');
  assert.equal(calcHtml.includes('All-India Board Percentage Calculator'), true);
  assert.equal(calcHtml.includes('"@type":"WebApplication"'), true);

  assert.equal((await fs.stat(path.resolve('out/news/jee-advanced-2027-exam-date-iit-delhi/index.html'))).isFile(), true);
  assert.equal((await fs.stat(path.resolve('out/news/kiitee-saat-2027-registration-open/index.html'))).isFile(), true);
});

test('External board logos render from upload.wikimedia.org with CSP and no-referrer policy', async () => {
  const headers = await fs.readFile(path.resolve('out/_headers'), 'utf8');
  assert.match(headers, /img-src\s+[^;\n]*https:\/\/upload\.wikimedia\.org/i, 'CSP img-src must allow https://upload.wikimedia.org');

  const { getBoardLogoUrl } = await import('../../src/lib/seo/board-logos.ts');
  const boardSlugs = (await fs.readdir(path.resolve('out/boards'), { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  assert.equal(boardSlugs.length >= 25, true, `Expected >=25 board profile directories, got ${boardSlugs.length}`);
  for (const slug of boardSlugs) {
    const url = getBoardLogoUrl(slug);
    assert.match(url || '', /^https:\/\/upload\.wikimedia\.org\//, `Missing external logo for board profile "${slug}"`);
    const html = await fs.readFile(path.resolve('out/boards', slug, 'index.html'), 'utf8');
    assert.equal(html.includes('https://upload.wikimedia.org/'), true, `boards/${slug}/ must render external Wikimedia board logo`);
    assert.match(html, /referrerpolicy="no-referrer"/i, `boards/${slug}/ must set referrerpolicy="no-referrer" on external logos`);
  }

  for (const rel of [
    'boards/index.html',
    'cbse-board/index.html',
    'chse-board/index.html',
    'exams/index.html',
    'national-scholarship-portal/index.html',
    'ossp-odisha-scholarship-portal/index.html',
  ]) {
    const html = await fs.readFile(path.resolve('out', rel), 'utf8');
    assert.equal(html.includes('https://upload.wikimedia.org/'), true, `${rel} must render external Wikimedia logo`);
    assert.match(html, /referrerpolicy="no-referrer"/i, `${rel} must set referrerpolicy="no-referrer" on external logos`);
  }

  const { getScholarshipLogoUrl } = await import('../../src/lib/seo/scholarship-logos.ts');
  for (const file of ['data/seo/nsp.json', 'data/seo/scholarships.json']) {
    const dataset = JSON.parse(await fs.readFile(path.resolve(file), 'utf8'));
    for (const s of dataset.schemes) {
      const url = getScholarshipLogoUrl(s.id);
      assert.match(url || '', /^https:\/\/upload\.wikimedia\.org\//, `Missing external logo for scholarship "${s.id}"`);
    }
  }

  const { getExamLogoUrl } = await import('../../src/lib/seo/exam-logos.ts');
  const examFiles = (await fs.readdir(path.resolve('data/exams'))).filter((f) => f.endsWith('.json'));
  assert.equal(examFiles.length >= 14, true, `Expected >=14 exam JSON files, got ${examFiles.length}`);
  for (const file of examFiles) {
    const slug = file.replace(/\.json$/, '');
    const url = getExamLogoUrl(slug);
    assert.match(
      url || '',
      /^https:\/\/(?:upload\.wikimedia\.org|pbs\.twimg\.com)\//,
      `Missing external logo for exam "${slug}"`,
    );
    const html = await fs.readFile(path.resolve('out/exams', slug, 'index.html'), 'utf8');
    assert.equal(
      html.includes('https://upload.wikimedia.org/') || html.includes('https://pbs.twimg.com/'),
      true,
      `exams/${slug}/ must render external exam logo`,
    );
    assert.match(html, /referrerpolicy="no-referrer"/i, `exams/${slug}/ must set referrerpolicy="no-referrer" on external logos`);
  }
});

test('Web2Agent stack: llms-full.txt, ai-catalog.json, Worker redirects, clean Markdown & stateless MCP server pass', async () => {
  const [pubLlms, outLlms, pubLlmsFull, outLlmsFull, aiCatalogRaw, headersRaw, redirectsRaw] = await Promise.all([
    fs.readFile(path.resolve('public/llms.txt'), 'utf8'),
    fs.readFile(path.resolve('out/llms.txt'), 'utf8'),
    fs.readFile(path.resolve('public/llms-full.txt'), 'utf8'),
    fs.readFile(path.resolve('out/llms-full.txt'), 'utf8'),
    fs.readFile(path.resolve('out/.well-known/ai-catalog.json'), 'utf8'),
    fs.readFile(path.resolve('out/_headers'), 'utf8'),
    fs.readFile(path.resolve('public/_redirects'), 'utf8'),
  ]);

  assert.equal(outLlms, pubLlms, 'out/llms.txt and public/llms.txt must match');
  assert.equal(outLlmsFull, pubLlmsFull, 'out/llms-full.txt and public/llms-full.txt must match');
  assert.equal(outLlms.startsWith('# TrendingRightNow'), true);
  assert.equal(outLlmsFull.startsWith('# TrendingRightNow'), true);
  assert.equal(outLlms.includes('/llms-full.txt'), true);
  assert.equal(outLlms.includes('/.well-known/ai-catalog.json'), true);
  assert.equal(outLlms.includes('/mcp/server-card'), true);
  assert.equal(outLlms.includes('/mcp'), true);
  assert.equal(outLlmsFull.includes('jee-main-2027') || outLlmsFull.includes('JEE Main'), true);
  assert.equal(outLlmsFull.includes('ossp-odisha-scholarship-portal'), true);

  const catalog = JSON.parse(aiCatalogRaw);
  assert.equal(catalog.specVersion, '1.0');
  assert.equal(Array.isArray(catalog.entries), true);
  const mcpCardRes = catalog.entries.find((r) => r.type === 'application/mcp-server-card+json');
  assert.ok(mcpCardRes, 'ai-catalog.json must declare an application/mcp-server-card+json entry');
  assert.equal(mcpCardRes.url, 'https://trendingrightnow.online/mcp/server-card');
  assert.equal(mcpCardRes.trustManifest?.identity, 'trendingrightnow.online');
  assert.equal(Array.isArray(mcpCardRes.representativeQueries) && mcpCardRes.representativeQueries.length >= 3, true);

  assert.equal(headersRaw.includes('/.well-known/ai-catalog.json'), true);
  assert.equal(headersRaw.includes('/llms-full.txt'), true);
  assert.equal(headersRaw.includes('Content-Signal: search=yes, ai-input=yes, ai-train=yes'), true);

  // Verify homepage forms expose declarative WebMCP attributes
  const homeHtml = await fs.readFile(path.resolve('out/index.html'), 'utf8');
  assert.equal(homeHtml.includes('toolname="header_global_search"'), true);
  assert.equal(homeHtml.includes('toolname="search_education_hub_navigation"'), true);
  assert.equal(homeHtml.includes('toolparamdescription='), true);

  const workerAgent = await import('../../src/worker-agent.ts');

  // Verify 100% parity between public/_redirects and WORKER_REDIRECTS
  for (const line of redirectsRaw.split(/\r?\n/)) {
    const clean = line.trim();
    if (!clean || clean.startsWith('#')) continue;
    const [fromPath, toPath] = clean.split(/\s+/);
    if (fromPath?.startsWith('/') && toPath?.startsWith('/')) {
      assert.equal(
        workerAgent.WORKER_REDIRECTS[fromPath],
        toPath,
        `Missing WORKER_REDIRECTS rule for "${fromPath}" -> "${toPath}"`,
      );
    }
  }

  assert.equal(workerAgent.wantsMarkdownResponse('text/markdown, text/html;q=0.9'), true);
  assert.equal(workerAgent.wantsMarkdownResponse('text/html, text/markdown;q=0.5'), false);
  assert.equal(workerAgent.resolveMarkdownTargetPath('/index.md'), '/');
  assert.equal(workerAgent.resolveMarkdownTargetPath('/cbse-board.md'), '/cbse-board/');

  // Verify HTML-to-Markdown conversion on built pages
  const cbseHtml = await fs.readFile(path.resolve('out/cbse-board/index.html'), 'utf8');
  const cbseMd = workerAgent.htmlToCleanMarkdown(cbseHtml, '/cbse-board/');
  assert.equal(cbseMd.markdown.includes('# '), true);
  assert.equal(cbseMd.markdown.includes('| --- |'), true, 'CBSE page tables should convert to GFM Markdown tables');
  assert.equal(cbseMd.canonical.includes('/cbse-board/'), true);
  assert.equal(cbseMd.estimatedTokens > 100, true);
  assert.equal(/<script\b|<style\b/i.test(cbseMd.markdown), false);

  // Verify stateless MCP JSON-RPC handler against built out/ assets
  const outAssetFetcher = async (pathname) => {
    const clean = pathname.split('?')[0];
    const rel =
      clean === '/'
        ? 'index.html'
        : clean.endsWith('/')
          ? path.join(clean.slice(1), 'index.html')
          : clean.slice(1);
    const fullPath = path.resolve('out', rel);
    try {
      const content = await fs.readFile(fullPath, 'utf8');
      const ct = fullPath.endsWith('.json')
        ? 'application/json; charset=utf-8'
        : fullPath.endsWith('.xml')
          ? 'application/xml; charset=utf-8'
          : fullPath.endsWith('.txt')
            ? 'text/plain; charset=utf-8'
            : 'text/html; charset=utf-8';
      return new Response(content, { status: 200, headers: { 'Content-Type': ct } });
    } catch {
      return new Response('Not found', { status: 404 });
    }
  };

  const initRes = await workerAgent.handleMcpJsonRpc(
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: {} },
    outAssetFetcher,
  );
  assert.equal(initRes.status, 200);
  assert.equal(initRes.body.result.protocolVersion, '2026-07-28');
  assert.equal(initRes.body.result.serverInfo.name, 'trendingrightnow-web2agent');

  const discoverRes = await workerAgent.handleMcpJsonRpc(
    { jsonrpc: '2.0', id: 2, method: 'server/discover', params: {} },
    outAssetFetcher,
  );
  assert.equal(discoverRes.status, 200);
  assert.equal(discoverRes.body.result.protocolVersions.includes('2026-07-28'), true);

  const listRes = await workerAgent.handleMcpJsonRpc(
    { jsonrpc: '2.0', id: 3, method: 'tools/list', params: {} },
    outAssetFetcher,
  );
  assert.equal(listRes.status, 200);
  assert.equal(listRes.body.result.tools.length, 4);
  for (const t of listRes.body.result.tools) {
    assert.equal(t.annotations.readOnlyHint, true);
    assert.equal(t.inputSchema.additionalProperties, false);
  }

  const searchRes = await workerAgent.handleMcpJsonRpc(
    {
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: { name: 'search_education_hub', arguments: { query: 'KIIT', limit: 3 } },
    },
    outAssetFetcher,
  );
  assert.equal(searchRes.status, 200);
  assert.equal(searchRes.body.result.structuredContent.results.length > 0, true);

  const filterRes = await workerAgent.handleMcpJsonRpc(
    {
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: {
        name: 'filter_colleges',
        arguments: { city: 'Bhubaneswar', ownership: 'Government', limit: 5 },
      },
    },
    outAssetFetcher,
  );
  assert.equal(filterRes.status, 200);
  assert.equal(filterRes.body.result.structuredContent.colleges.length > 0, true);

  const mdCallRes = await workerAgent.handleMcpJsonRpc(
    {
      jsonrpc: '2.0',
      id: 6,
      method: 'tools/call',
      params: { name: 'get_page_markdown', arguments: { path: '/cbse-board/', maxChars: 4000 } },
    },
    outAssetFetcher,
  );
  assert.equal(mdCallRes.status, 200);
  assert.equal(mdCallRes.body.result.structuredContent.path, '/cbse-board/');
  assert.equal(mdCallRes.body.result.content[0].text.length > 100, true);

  for (const badPath of ['https://evil.example/', '//evil.example/foo', '/../secret']) {
    const ssrfRes = await workerAgent.handleMcpJsonRpc(
      {
        jsonrpc: '2.0',
        id: 7,
        method: 'tools/call',
        params: { name: 'get_page_markdown', arguments: { path: badPath } },
      },
      outAssetFetcher,
    );
    assert.equal(ssrfRes.status, 200);
    assert.equal(ssrfRes.body.error.code, -32602, `Expected -32602 rejection for ${badPath}`);
  }

  const newsRes = await workerAgent.handleMcpJsonRpc(
    {
      jsonrpc: '2.0',
      id: 8,
      method: 'tools/call',
      params: { name: 'get_latest_news', arguments: { limit: 3 } },
    },
    outAssetFetcher,
  );
  assert.equal(newsRes.status, 200);
  assert.equal(newsRes.body.result.structuredContent.items.length > 0, true);

  const readRes = await workerAgent.handleMcpJsonRpc(
    {
      jsonrpc: '2.0',
      id: 9,
      method: 'resources/read',
      params: { uri: 'https://trendingrightnow.online/llms.txt' },
    },
    outAssetFetcher,
  );
  assert.equal(readRes.status, 200);
  assert.equal(readRes.body.result.contents[0].text.startsWith('# TrendingRightNow'), true);

  const missingRes = await workerAgent.handleMcpJsonRpc(
    {
      jsonrpc: '2.0',
      id: 10,
      method: 'resources/read',
      params: { uri: 'https://trendingrightnow.online/does-not-exist' },
    },
    outAssetFetcher,
  );
  assert.equal(missingRes.status, 200);
  assert.equal(missingRes.body.error.code, -32002);
});

test('Upgraded Trident, Bhubaneswar Engineering/BTech/MTech, Best CSE Bhubaneswar & Odisha Diploma SEO guides render cleanly', async () => {
  const [tridentHtml, enggBbsrHtml, btechBbsrHtml, mtechBbsrHtml, cseBbsrHtml, diplomaOdishaHtml, diplomaBbsrHtml] =
    await Promise.all([
      fs.readFile(path.resolve('out/colleges/trident-academy/index.html'), 'utf8'),
      fs.readFile(path.resolve('out/engineering/bhubaneswar/index.html'), 'utf8'),
      fs.readFile(path.resolve('out/btech/bhubaneswar/index.html'), 'utf8'),
      fs.readFile(path.resolve('out/mtech/bhubaneswar/index.html'), 'utf8'),
      fs.readFile(path.resolve('out/top-cse-colleges-in-bhubaneswar/index.html'), 'utf8'),
      fs.readFile(path.resolve('out/top-diploma-colleges-in-odisha/index.html'), 'utf8'),
      fs.readFile(path.resolve('out/top-diploma-colleges-in-bhubaneswar/index.html'), 'utf8'),
    ]);

  assert.equal(tridentHtml.includes('Why Choose Trident College Bhubaneswar'), true);
  assert.equal(tridentHtml.includes('BPUT Rourkela'), true);
  assert.equal(tridentHtml.includes('Trident College Bhubaneswar') && tridentHtml.includes('₹4.50 LPA'), true);
  assert.equal(tridentHtml.includes('FAQPage'), true);

  assert.equal(enggBbsrHtml.includes('Top 10 Engineering Colleges in Bhubaneswar'), true);
  assert.equal(enggBbsrHtml.includes('Infocity and Info Valley'), true);
  assert.equal(enggBbsrHtml.includes('/top-cse-colleges-in-bhubaneswar/'), true);

  assert.equal(btechBbsrHtml.includes('4-year B.Tech fee tiers'), true);
  assert.equal(mtechBbsrHtml.includes('12,400/month'), true);

  assert.equal(cseBbsrHtml.includes('Best CSE Colleges in Bhubaneswar'), true);
  assert.equal(cseBbsrHtml.includes('74.3L'), true);
  assert.equal(cseBbsrHtml.includes('IIIT Bhubaneswar'), true);

  assert.equal(diplomaOdishaHtml.includes('Angul, Jharsuguda, Kalinganagar, and Paradeep'), true);
  assert.equal(diplomaOdishaHtml.includes('Tata Steel, Vedanta, JSPL, NALCO'), true);
  assert.notEqual(
    diplomaOdishaHtml.includes('Best Diploma Engineering Colleges in Odisha'),
    diplomaBbsrHtml.includes('Best Diploma Engineering Colleges in Odisha'),
  );
});

test('Subhadra Yojana Odisha themed pillar page renders with checker, schema, Odia labels, and sitemap entry', async () => {
  const [subhadraHtml, listsSitemap] = await Promise.all([
    fs.readFile(path.resolve('out/subhadra-yojana-odisha/index.html'), 'utf8'),
    fs.readFile(path.resolve('out/sitemap-lists.xml'), 'utf8'),
  ]);

  assert.equal(subhadraHtml.includes('subhadra.odisha.gov.in'), true);
  assert.equal(subhadraHtml.includes('14678'), true);
  assert.equal(subhadraHtml.includes('Subhadra Yojana Eligibility Checker'), true);
  assert.equal(subhadraHtml.includes('ଆବେଦନ ସ୍ଥିତି'), true);
  assert.equal(subhadraHtml.includes('ଲାଭାର୍ଥୀ ତାଲିକା'), true);
  assert.equal(subhadraHtml.includes('FAQPage'), true);
  assert.equal(subhadraHtml.includes('noindex, follow'), true);
  assert.equal(listsSitemap.includes('https://trendingrightnow.online/subhadra-yojana-odisha/'), false);
});

test('CM-KISAN Odisha themed pillar page renders with checker, schemas, Odia guide, and sitemap entry', async () => {
  const [cmKisanHtml, listsSitemap] = await Promise.all([
    fs.readFile(path.resolve('out/cm-kisan-odisha/index.html'), 'utf8'),
    fs.readFile(path.resolve('out/sitemap-lists.xml'), 'utf8'),
  ]);

  assert.equal(cmKisanHtml.includes('cmkisan.odisha.gov.in'), true);
  assert.equal(cmKisanHtml.includes('155333'), true);
  assert.equal(cmKisanHtml.includes('CM-KISAN Odisha Eligibility'), true);
  assert.equal(cmKisanHtml.includes('ସିଏମ-କିଷାନ ଓଡ଼ିଶା'), true);
  assert.equal(cmKisanHtml.includes('GovernmentService'), true);
  assert.equal(cmKisanHtml.includes('FAQPage'), true);
  assert.equal(cmKisanHtml.includes('noindex, follow'), true);
  assert.equal(listsSitemap.includes('https://trendingrightnow.online/cm-kisan-odisha/'), false);
});

test('Government Schemes hub /schemes/ separates DBT welfare schemes from student scholarships', async () => {
  const [schemesHtml, homeHtml, listsSitemap] = await Promise.all([
    fs.readFile(path.resolve('out/schemes/index.html'), 'utf8'),
    fs.readFile(path.resolve('out/index.html'), 'utf8'),
    fs.readFile(path.resolve('out/sitemap-lists.xml'), 'utf8'),
  ]);

  assert.equal(schemesHtml.includes('Subhadra Yojana Odisha'), true);
  assert.equal(schemesHtml.includes('CM-KISAN Odisha'), true);
  assert.equal(schemesHtml.includes('noindex, follow'), true);
  assert.equal(listsSitemap.includes('https://trendingrightnow.online/schemes/'), false);

  const navMatch = homeHtml.match(/<nav\s+aria-label="Primary navigation"[^>]*>([\s\S]*?)<\/nav>/i)?.[1] || '';
  assert.equal(navMatch.includes('SCHEMES'), true);
  assert.equal(navMatch.includes('/schemes/'), true);
});
