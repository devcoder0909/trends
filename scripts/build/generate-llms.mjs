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

async function generateLlmsFullContent(entries, siteUrl = SITE_URL) {
  const lines = [
    '# TrendingRightNow — Complete LLM Knowledge Digest (llms-full.txt)',
    '',
    `> Source-verified full Markdown reference for AI assistants, search agents, and MCP tools on ${siteUrl}/. Automatically regenerated on every build from live datasets (${entries.length} canonical URLs).`,
    '',
    `Machine Discovery: [llms.txt](${buildAbsoluteUrl('/llms.txt', siteUrl)}) | [AI Catalog (ARD 1.0)](${buildAbsoluteUrl('/.well-known/ai-catalog.json', siteUrl)}) | [MCP Endpoint](${buildAbsoluteUrl('/mcp', siteUrl)}) | [MCP Server Card](${buildAbsoluteUrl('/mcp/server-card', siteUrl)})`,
    '',
  ];

  // 1. All-India & State Entrance Exams
  try {
    const examsDir = path.resolve('data/exams');
    const examFiles = (await fs.readdir(examsDir)).filter((f) => f.endsWith('.json')).sort();
    if (examFiles.length > 0) {
      lines.push(`## All-India & State Entrance Exams (${examFiles.length})`, '');
      for (const file of examFiles) {
        const ex = JSON.parse(await fs.readFile(path.join(examsDir, file), 'utf8'));
        const url = buildAbsoluteUrl(`/exams/${ex.slug}/`, siteUrl);
        lines.push(`### [${ex.name || ex.shortName}](${url})`);
        lines.push(`- **Conducting Body:** ${ex.conductingBody} · **Level:** ${ex.level} · **Status:** ${ex.status}`);
        if (ex.nextKeyDate) lines.push(`- **Key Dates:** ${ex.nextKeyDate}`);
        if (ex.officialUrl) lines.push(`- **Official Portal:** ${ex.officialUrl}`);
        if (ex.quickAnswer) lines.push(`- **Summary:** ${decodeHtmlEntities(ex.quickAnswer)}`);
        lines.push('');
      }
    }
  } catch {
    // ignore optional exam dir missing
  }

  // 2. Scholarship Portals (OSSP Odisha & NSP India)
  try {
    const ossp = JSON.parse(await fs.readFile(path.resolve('data/seo/scholarships.json'), 'utf8'));
    if (Array.isArray(ossp.schemes)) {
      lines.push(
        `## Odisha State Scholarship Portal — OSSP (${ossp.schemes.length} Schemes)`,
        '',
        `Canonical Guide: [OSSP Odisha Scholarship Portal](${buildAbsoluteUrl('/ossp-odisha-scholarship-portal/', siteUrl)}) · Official Portal: ${ossp.officialPortalUrl}`,
        '',
      );
      for (const s of ossp.schemes) {
        lines.push(
          `- **${s.name}** (${s.department}): ${s.benefitAmount} · Marks: ${s.minMarksLabel} · Income: ${s.incomeLimitLabel} · Window: ${s.applicationPeriod || 'Verify on OSSP'}`,
        );
      }
      lines.push('');
    }
  } catch {
    // ignore
  }

  try {
    const nsp = JSON.parse(await fs.readFile(path.resolve('data/seo/nsp.json'), 'utf8'));
    if (Array.isArray(nsp.schemes)) {
      lines.push(
        `## National Scholarship Portal — NSP (${nsp.schemes.length} Schemes)`,
        '',
        `Canonical Guide: [National Scholarship Portal (NSP)](${buildAbsoluteUrl('/national-scholarship-portal/', siteUrl)}) · Official Portal: ${nsp.officialPortalUrl}`,
        '',
      );
      for (const s of nsp.schemes) {
        lines.push(`- **${s.name}** (${s.agency}): ${s.amount} · Income: ${s.incomeLimitLabel}`);
      }
      lines.push('');
    }
  } catch {
    // ignore
  }

  // 3. Verified Education News Alerts
  try {
    const newsDir = path.resolve('content/news');
    const mdFiles = (await fs.readdir(newsDir))
      .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
      .sort();
    if (mdFiles.length > 0) {
      lines.push(`## Verified Education News & Board Alerts (${mdFiles.length})`, '');
      for (const file of mdFiles) {
        const raw = await fs.readFile(path.join(newsDir, file), 'utf8');
        const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
        const title = fm.match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1] || file;
        const slug = fm.match(/^slug:\s*["']?(.+?)["']?\s*$/m)?.[1] || file.replace(/\.md$/, '');
        const category = fm.match(/^category:\s*["']?(.+?)["']?\s*$/m)?.[1] || 'News';
        const updatedAt = fm.match(/^updatedAt:\s*["']?(.+?)["']?\s*$/m)?.[1] || '';
        const summary = fm.match(/^summary:\s*["']?(.+?)["']?\s*$/m)?.[1] || '';
        const url = buildAbsoluteUrl(`/news/${slug}/`, siteUrl);
        lines.push(`- [${title}](${url}) (${category}${updatedAt ? `, ${updatedAt}` : ''}): ${summary}`);
      }
      lines.push('');
    }
  } catch {
    // ignore
  }

  // 4. Verified Colleges Master Digest (from colleges-index.json + data/colleges/)
  try {
    const colDir = path.resolve('data/colleges');
    const colFiles = (await fs.readdir(colDir)).filter((f) => f.endsWith('.json')).sort();
    const published = [];
    for (const file of colFiles) {
      const col = JSON.parse(await fs.readFile(path.join(colDir, file), 'utf8'));
      const status = col.editorialStatus || col.status || 'published';
      if (status === 'needs_review' || status === 'draft') continue;
      published.push(col);
    }
    if (published.length > 0) {
      lines.push(
        `## Verified Colleges & Universities Digest (${published.length} Published Profiles)`,
        '',
        `Dedicated Engineering Faculty Spotlight: [ITER Bhubaneswar (SOA Engineering Hub)](${buildAbsoluteUrl('/colleges/soa-university-iter-bhubaneswar/', siteUrl)})`,
        '',
      );
      for (const col of published) {
        const url = buildAbsoluteUrl(`/colleges/${col.slug}/`, siteUrl);
        const courses = (col.courses || []).slice(0, 5).map((c) => c.degree || c.courseName).join(', ');
        const exams = Array.isArray(col.admission?.acceptedExams?.value)
          ? col.admission.acceptedExams.value.slice(0, 5).join(', ')
          : '';
        const highlight = Array.isArray(col.highlights) && col.highlights[0] ? col.highlights[0] : '';
        lines.push(
          `- [${col.name} (${col.cityName}, ${col.stateName})](${url}) — ${col.ownership} · ${col.institutionType}${courses ? ` · Courses: ${courses}` : ''}${exams ? ` · Exams: ${exams}` : ''}${col.officialWebsite ? ` · Site: ${col.officialWebsite}` : ''}${highlight ? ` · ${highlight}` : ''}`,
        );
      }
      lines.push('');
    }
  } catch {
    // ignore
  }

  // 5. Key CBSE, CHSE, All-India Boards & Directory Hubs
  lines.push('## Core School Boards, Directories, Comparisons & Calculators', '');
  for (const entry of entries) {
    if (entry.group === 'colleges' || entry.group === 'news') continue;
    lines.push(formatItem(entry));
  }
  lines.push('');

  return lines.join('\n');
}

/**
 * Generates out/llms.txt, public/llms.txt, out/llms-full.txt, and public/llms-full.txt
 * dynamically from every indexable canonical HTML page and verified dataset, ensuring
 * 100% link & URL coverage synced on every build.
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
    ['Full AI Knowledge Digest (llms-full.txt)', '/llms-full.txt', 'Consolidated verified Markdown digest of colleges, exams, scholarships, boards & news'],
    ['AI Resource Catalog (ARD 1.0)', '/.well-known/ai-catalog.json', 'Agentic Resource Discovery catalog pointing to live MCP Server Card'],
    ['Live MCP Server Card', '/mcp/server-card', 'Machine-readable MCP capability and tool metadata card'],
    ['Stateless Web2Agent MCP Endpoint', '/mcp', 'JSON-RPC 2.0 Streamable HTTP MCP server for AI search, college filtering & Markdown reads'],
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
  const fullContent = await generateLlmsFullContent(entries, siteUrl);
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

  await Promise.all([
    fs.writeFile(path.join(outDir, 'llms.txt'), content, 'utf8'),
    fs.writeFile(path.resolve('public/llms.txt'), content, 'utf8'),
    fs.writeFile(path.join(outDir, 'llms-full.txt'), fullContent, 'utf8'),
    fs.writeFile(path.resolve('public/llms-full.txt'), fullContent, 'utf8'),
  ]);

  return {
    totalUrls: entries.length,
    sitemapUrls: sitemapUrls.size,
    feedCount: feedLinks.length,
  };
}
