import fs from 'node:fs/promises';
import path from 'node:path';
import { SITE_URL, extractLocs } from '../seo/indexing-utils.mjs';

function buildAbsoluteUrl(pathname, siteUrl = SITE_URL) {
  const base = siteUrl.replace(/\/+$/, '');
  if (!pathname || pathname === '/') return `${base}/`;
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${clean}`;
}

function normalizeRoutePath(urlOrPath) {
  try {
    const pathname = urlOrPath.startsWith('http') ? new URL(urlOrPath).pathname : urlOrPath;
    if (!pathname || pathname === '/') return '/';
    return pathname.endsWith('/') ? pathname : `${pathname}/`;
  } catch {
    return '/';
  }
}

function decodeHtmlEntities(str = '') {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTitleBrand(title = '') {
  return title
    .replace(/\s*\|\s*TrendingRightNow.*$/i, '')
    .replace(/\s*\|\s*India College & Exam Hub.*$/i, '')
    .replace(/\s*\|\s*Odisha College Directory.*$/i, '')
    .trim();
}

function isPriorityRoute(route, priorities) {
  const idx = priorities.indexOf(route);
  return idx === -1 ? 999 : idx;
}

const CBSE_PRIORITY = [
  '/cbse-board/',
  '/cbse-class-10/',
  '/cbse-class-12/',
  '/cbse-board-date-sheet-class-10-12/',
  '/cbse-class-10-two-phase-exam/',
  '/cbse-practical-exam-admit-card/',
  '/cbse-sample-papers-class-10-12/',
  '/cbse-class-10-syllabus/',
  '/cbse-class-12-syllabus/',
  '/cbse-10th-12th-percentage-calculator/',
  '/cbse-bhubaneswar-region-odisha/',
  '/courses-after-10th/',
  '/courses-after-12th-science/',
  '/courses-after-12th-commerce/',
  '/courses-after-12th-arts/',
];

const CHSE_PRIORITY = [
  '/chse-board/',
  '/bse-odisha-10th/',
  '/chse-odisha-plus-2/',
  '/bse-odisha-10th-syllabus-question-papers/',
  '/chse-odisha-plus-2-syllabus-question-papers/',
  '/sams-odisha-plus-2-admission/',
  '/sams-odisha-plus-3-admission/',
  '/chse-odisha-plus-2-science-courses/',
  '/chse-odisha-plus-2-commerce-arts-courses/',
  '/bse-chse-odisha-percentage-calculator/',
];

const LIST_PRIORITY = [
  '/',
  '/colleges/',
  '/colleges-odisha/',
  '/engineering-colleges-odisha/',
  '/btech/',
  '/btech-colleges-odisha/',
  '/medical-colleges-odisha/',
  '/mba/',
  '/mba-colleges-odisha/',
  '/top-diploma-colleges-in-bhubaneswar/',
  '/top-diploma-colleges-in-odisha/',
  '/ojee-counselling-odisha/',
];

function classifyEntry(route) {
  if (/^\/(cbse|courses-after-)/.test(route)) return 'cbse';
  if (/^\/(chse|bse-|sams-odisha-plus-)/.test(route)) return 'chse';
  if (route === '/boards/' || route.startsWith('/boards/')) return 'boards';
  if (/scholarship/.test(route)) return 'scholarships';
  if (route === '/exams/' || route.startsWith('/exams/') || route === '/tools/' || route.startsWith('/tools/')) {
    return 'exams-tools';
  }
  if (route === '/news/' || route.startsWith('/news/')) return 'news';
  if (route === '/compare/' || route.startsWith('/compare/')) return 'compare';
  if (route === '/colleges/' || route.startsWith('/colleges/')) {
    return route === '/colleges/' ? 'lists' : 'colleges';
  }
  if (route === '/about/' || route === '/editorial-policy-and-data-sources/') return 'trust';
  return 'lists';
}

function sortGroup(entries, priorities = []) {
  return [...entries].sort((a, b) => {
    const pa = isPriorityRoute(a.route, priorities);
    const pb = isPriorityRoute(b.route, priorities);
    if (pa !== pb) return pa - pb;
    if (a.route === '/boards/' || a.route === '/exams/' || a.route === '/news/' || a.route === '/compare/') return -1;
    if (b.route === '/boards/' || b.route === '/exams/' || b.route === '/news/' || b.route === '/compare/') return 1;
    return a.route.localeCompare(b.route);
  });
}

function formatItem(entry) {
  const cleanTitle = stripTitleBrand(entry.title) || entry.route;
  const cleanDesc = entry.description ? `: ${entry.description}` : '';
  return `- [${cleanTitle}](${entry.canonical})${cleanDesc}`;
}

async function readSitemapUrls(outDir) {
  const urls = new Set();
  const entries = await fs.readdir(outDir, { withFileTypes: true });
  for (const e of entries) {
    if (!e.isFile() || !/^sitemap.*\.xml$/.test(e.name) || e.name === 'sitemap.xml') continue;
    const xml = await fs.readFile(path.join(outDir, e.name), 'utf8');
    for (const loc of extractLocs(xml)) {
      urls.add(loc);
    }
  }
  return urls;
}

/**
 * Generates both out/llms.txt and public/llms.txt dynamically from every
 * indexable canonical HTML page built into out/, ensuring 100% link & URL coverage.
 */
export async function generateLlmsFiles(outDir, htmlFiles, siteUrl = SITE_URL) {
  const entries = [];
  const seenCanonicals = new Set();

  for (const filePath of htmlFiles) {
    const relRaw = '/' + path.relative(outDir, filePath).replace(/\\/g, '/').replace(/index\.html$/, '');
    if (['/404.html', '/_not-found.html', '/404/', '/_not-found/'].includes(relRaw)) continue;

    const html = await fs.readFile(filePath, 'utf8');
    const robots = html.match(/<meta\s+[^>]*name="robots"[^>]*content="([^"]*)"/i)?.[1] || '';
    if (/noindex/i.test(robots)) continue;

    const canonical =
      html.match(/<link\s+[^>]*rel="canonical"[^>]*href="([^"]*)"/i)?.[1]?.trim() ||
      buildAbsoluteUrl(relRaw, siteUrl);

    if (seenCanonicals.has(canonical)) continue;
    seenCanonicals.add(canonical);

    const route = normalizeRoutePath(canonical);
    const title = decodeHtmlEntities(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || route);
    const description = decodeHtmlEntities(
      html.match(/<meta\s+[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1] || '',
    );

    entries.push({
      route,
      canonical,
      title,
      description,
      group: classifyEntry(route),
    });
  }

  const byGroup = new Map();
  for (const entry of entries) {
    if (!byGroup.has(entry.group)) byGroup.set(entry.group, []);
    byGroup.get(entry.group).push(entry);
  }

  const sections = [
    {
      title: 'CBSE Class 10 & Class 12 (2026-27) — Hub, Date Sheet, SQP & Subjects',
      items: sortGroup(byGroup.get('cbse') || [], CBSE_PRIORITY),
    },
    {
      title: 'CHSE Odisha +2 (Class 12) & BSE Odisha 10th (HSC) — 2027 Guides & SAMS',
      items: sortGroup(byGroup.get('chse') || [], CHSE_PRIORITY),
    },
    {
      title: 'India School Education Boards Directory (National, 28 States & 8 UTs)',
      items: sortGroup(byGroup.get('boards') || [], ['/boards/', '/boards/cbse/', '/boards/odisha/']),
    },
    {
      title: 'Scholarship Portals (OSSP Odisha & National Scholarship Portal)',
      items: sortGroup(byGroup.get('scholarships') || [], [
        '/ossp-odisha-scholarship-portal/',
        '/national-scholarship-portal/',
      ]),
    },
    {
      title: 'All-India & State Entrance Exams, Cutoffs & Free Calculators',
      items: sortGroup(byGroup.get('exams-tools') || [], ['/exams/', '/exams/cbse-board-2027/', '/exams/ojee/']),
    },
    {
      title: 'Verified Education News, Board Updates & Exam Alerts',
      items: sortGroup(byGroup.get('news') || [], ['/news/']),
    },
    {
      title: 'Directories, Course Hubs, City Guides & Counselling Portals',
      items: sortGroup(byGroup.get('lists') || [], LIST_PRIORITY),
    },
    {
      title: 'Head-to-Head College Comparisons',
      items: sortGroup(byGroup.get('compare') || [], ['/compare/']),
    },
    {
      title: 'Verified College Profiles & Official Cutoff Pages',
      items: sortGroup(byGroup.get('colleges') || []),
    },
    {
      title: 'Editorial Standards & Platform Info',
      items: sortGroup(byGroup.get('trust') || ['/editorial-policy-and-data-sources/', '/about/']),
    },
  ];

  const lines = [
    '# TrendingRightNow — India Education Boards, Entrance Exams & College Hub',
    '',
    `> Complete canonical index (${entries.length} SSR pages) for CBSE Class 10 & 12, CHSE Odisha 12th (+2) & BSE Odisha 10th (HSC), All-India School Boards (28 States + 8 UTs), Entrance Exams (JEE Main, NEET UG, CUET UG, GATE, CLAT, OJEE, KIITEE, SAAT), Scholarships (OSSP, NSP), Education News, Comparisons, and Verified Institutions across India.`,
    '',
    `Core Board Hubs: [CBSE Class 10 & 12 Hub](${buildAbsoluteUrl('/cbse-board/', siteUrl)}) | [CHSE 10th & 12th (+2) Odisha Hub](${buildAbsoluteUrl('/chse-board/', siteUrl)}) | [All-India Boards Directory](${buildAbsoluteUrl('/boards/', siteUrl)}) | [OSSP Odisha Scholarships](${buildAbsoluteUrl('/ossp-odisha-scholarship-portal/', siteUrl)})`,
    '',
  ];

  let renderedCount = 0;
  for (const sec of sections) {
    if (sec.items.length === 0) continue;
    lines.push(`## ${sec.title} (${sec.items.length})`);
    lines.push('');
    for (const item of sec.items) {
      lines.push(formatItem(item));
      renderedCount += 1;
    }
    lines.push('');
  }

  lines.push('## XML Sitemaps & Machine-Readable Feeds');
  lines.push('');
  const feedLinks = [
    ['Master Sitemap Index', '/sitemap.xml', 'Index of all 6 section sitemaps'],
    ['Lists & Directories Sitemap', '/sitemap-lists.xml', 'Course, stream, city, and counselling hubs'],
    ['Boards, CBSE, CHSE & Scholarships Sitemap', '/sitemap-boards.xml', 'CBSE 10/12, CHSE/BSE 10/12, All-India boards & OSSP/NSP'],
    ['Exams & Calculators Sitemap', '/sitemap-exams-tools.xml', 'National/state exams and percentile/percentage tools'],
    ['Education News Sitemap', '/sitemap-news.xml', 'Verified board, admit card, and exam alerts'],
    ['College Comparisons Sitemap', '/sitemap-compare.xml', 'Side-by-side college comparisons'],
    ['Verified Colleges Sitemap', '/sitemap-colleges.xml', 'College profiles and verified cutoff pages'],
    ['Education News RSS 2.0 Feed', '/rss.xml', 'Live RSS feed for news updates'],
    ['Global Search Index JSON', '/search-index.json', 'Structured search dataset across colleges, boards, exams & courses'],
    ['Colleges Index JSON', '/colleges-index.json', 'Verified college directory metadata JSON'],
  ];
  for (const [label, feedPath, desc] of feedLinks) {
    lines.push(`- [${label}](${buildAbsoluteUrl(feedPath, siteUrl)}): ${desc}`);
  }
  lines.push('');

  if (renderedCount !== entries.length) {
    throw new Error(`llms.txt mismatch: rendered ${renderedCount} entries vs ${entries.length} indexable pages`);
  }

  const content = lines.join('\n');
  const sitemapUrls = await readSitemapUrls(outDir);
  const missingFromLlms = [];
  for (const url of sitemapUrls) {
    if (!content.includes(`(${url})`)) {
      missingFromLlms.push(url);
    }
  }
  if (missingFromLlms.length > 0) {
    throw new Error(
      `llms.txt missing ${missingFromLlms.length} sitemap URL(s): ${missingFromLlms.slice(0, 5).join(', ')}`,
    );
  }

  await fs.writeFile(path.join(outDir, 'llms.txt'), content, 'utf8');
  await fs.writeFile(path.resolve('public/llms.txt'), content, 'utf8');

  return {
    totalUrls: entries.length,
    sitemapUrls: sitemapUrls.size,
    feedCount: feedLinks.length,
  };
}
