import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { getCompactColleges, isFlagshipCollege } from '@/lib/data/colleges';
import { getAllNews } from '@/lib/news';
import { EXAM_SPOKE_SECTIONS, getAllExams } from '@/lib/exams';
import { getUnifiedCbsePages } from '@/lib/seo/cbse';
import {
  getEntranceExamHubs,
  getInteractiveTools,
  getUnifiedBoardPillars,
} from '@/lib/seo/expansion';
import { applySeoTokens, getComparisonPages, getUnifiedFlatPages } from '@/lib/seo/pillars';
import { getAllProgrammaticCoursePages } from '@/lib/seo/programmatic-taxonomy';
import { ALL_INDIA_BOARDS, DEDICATED_BOARD_PROFILES } from '@/lib/seo/india-boards';
import {
  COLLEGE_ALIASES_BY_SLUG,
  ROUTE_ALIASES_BY_URL,
  type SearchIndexItem,
  type SearchItemType,
} from '@/lib/search/smart-search';

export const dynamic = 'force-static';

const SPOKE_LABELS: Record<string, string> = {
  dates: 'Important Dates & Schedule',
  syllabus: 'Syllabus & Exam Pattern',
  cutoff: 'Cutoffs, Ranks & PYQs',
  'accepting-colleges': 'Accepting Colleges',
};

const COLLEGE_EXAM_PARENT: Record<string, string> = {
  '/exams/kiitee/': 'kiit-bhubaneswar',
  '/exams/saat/': 'soa-university-bhubaneswar',
};

function cleanSub(text?: string | null, max = 80): string | undefined {
  if (!text) return undefined;
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return undefined;
  return cleaned.length > max ? `${cleaned.slice(0, max - 1).trim()}…` : cleaned;
}

function resolveOptimizedLogo(logoUrl: string | null | undefined): string | undefined {
  if (!logoUrl) return undefined;
  const webpCandidate = logoUrl.replace(/\.(png|jpe?g)$/i, '.webp');
  if (webpCandidate !== logoUrl) {
    const absWebp = path.resolve(process.cwd(), 'public', webpCandidate.replace(/^\/+/, ''));
    if (fs.existsSync(absWebp)) return webpCandidate;
  }
  const absOrig = path.resolve(process.cwd(), 'public', logoUrl.replace(/^\/+/, ''));
  return fs.existsSync(absOrig) ? logoUrl : undefined;
}

function formatCollegeDisplayTitle(name: string, shortName: string, aliases: string[]): string {
  // Keep crisp acronyms upfront for iconic brands like "KIIT – Kalinga Institute of Industrial Technology"
  const shortPrefix = shortName.split(/\s+/)[0]?.trim() || '';
  if (
    shortPrefix.length >= 2 &&
    shortPrefix.length <= 6 &&
    shortPrefix === shortPrefix.toUpperCase() &&
    !name.toUpperCase().startsWith(shortPrefix)
  ) {
    return `${shortPrefix} – ${name}`;
  }
  const firstAlias = aliases[0]?.toUpperCase();
  if (firstAlias && firstAlias.length >= 2 && firstAlias.length <= 6 && !name.toUpperCase().startsWith(firstAlias)) {
    return `${firstAlias} – ${name}`;
  }
  return name;
}

function formatCollegeTypeLabel(institutionType: string, ownership: string): string {
  if (/autonomous/i.test(institutionType)) return 'Autonomous';
  if (/university/i.test(institutionType)) return 'University';
  if (/central institute|ini/i.test(institutionType)) return 'Government';
  if (/government/i.test(ownership)) return 'Government';
  return ownership || 'College';
}

export async function GET() {
  const [
    colleges,
    newsPosts,
    nationalExams,
    examHubs,
    cbsePages,
    boardPillars,
    flatPages,
    coursePages,
    tools,
    comparisons,
  ] = await Promise.all([
    getCompactColleges(),
    getAllNews(),
    getAllExams(),
    getEntranceExamHubs(),
    getUnifiedCbsePages(),
    getUnifiedBoardPillars(),
    getUnifiedFlatPages(),
    getAllProgrammaticCoursePages(),
    getInteractiveTools(),
    getComparisonPages(),
  ]);

  const items: SearchIndexItem[] = [];
  const seen = new Set<string>();

  const push = (item: SearchIndexItem) => {
    const key = item.u.includes('#') || item.u.endsWith('/') ? item.u : `${item.u}/`;
    if (seen.has(key)) return;
    seen.add(key);
    const aliases = ROUTE_ALIASES_BY_URL[key] || item.a;
    items.push({ ...item, u: key, ...(aliases && aliases.length > 0 ? { a: aliases } : {}) });
  };

  // Core India-wide hubs
  push({
    t: 'All-India Colleges Directory',
    u: '/colleges/',
    k: 'course',
    s: 'Verified colleges, fees, rankings & cutoffs',
    q: 'india colleges directory universities government private',
    r: true,
  });
  push({
    t: 'Odisha Colleges Directory',
    u: '/colleges/odisha/',
    k: 'course',
    s: `${colleges.length} verified govt & private colleges`,
    q: 'odisha colleges bhubaneswar cuttack rourkela sambalpur berhampur',
  });
  push({
    t: 'All-India Entrance Exams Directory (2027)',
    u: '/exams/',
    k: 'exam',
    s: 'JEE Main, NEET UG, CUET, GATE, CLAT, OJEE',
    q: 'all india entrance exams 2027 dates syllabus cutoff admit card',
    r: true,
  });
  push({
    t: 'Education News, Board Updates & Exam Alerts',
    u: '/news/',
    k: 'news',
    s: 'Latest admit cards, date sheets & exam alerts',
    q: 'education news alerts updates admit card date sheet result',
    r: true,
  });
  push({
    t: 'All-India School Education Boards Hub (2026-27)',
    u: '/boards/',
    k: 'board',
    s: 'CBSE, ICSE/ISC, NIOS, 28 States & 8 UTs',
    q: 'boards all india education board directory cbse icse isc cisce nios ib cambridge state boards ut class 10 12',
    r: true,
  });
  push({
    t: 'CBSE Board Exams 2027 Hub',
    u: '/cbse-board/',
    k: 'board',
    s: 'Date sheet, practicals, SQP, syllabus & results',
    q: 'cbse board 2027 class 10 12 date sheet syllabus sample papers admit card results digilocker ncert',
    r: true,
  });
  push({
    t: 'CHSE Odisha Board (+2) & BSE (10th) Hub',
    u: '/chse-board/',
    k: 'board',
    s: 'CHSE +2 admit card, timetable & syllabus',
    q: 'chse odisha board plus two 12th bse hsc 10th matric sams admit card',
    r: true,
  });
  push({
    t: 'National Scholarship Portal (NSP)',
    u: '/national-scholarship-portal/',
    k: 'scholarship',
    s: 'OTR, FaceAuth, PFMS status, CSSS & AICTE Pragati',
    q: 'nsp national scholarship portal india otr faceauth pfms csss pragati nmms',
    r: true,
  });
  push({
    t: 'OSSP Odisha Scholarship Portal',
    u: '/ossp-odisha-scholarship-portal/',
    k: 'scholarship',
    s: 'Login, Status Check, e-Medhabruti, Post-Matric & Last Dates',
    q: 'ossp scholarship portal odisha login status check know your status freeship card e-medhabruti post matric pre matric junior merit pathani samanta shahid madho singh haath kharcha nirman shramik green passage krishi vidya nidhi godabarisha dbt npci last date',
    r: true,
  });
  push({
    t: 'Government Welfare & DBT Schemes Hub (All-India & Odisha)',
    u: '/schemes/',
    k: 'scholarship',
    s: 'Subhadra Yojana, CM-KISAN & upcoming All-India schemes',
    q: 'govt schemes india odisha welfare dbt yojana hub subhadra cm kisan kalia pm kisan ladli behna lakshmir bhandar',
    r: true,
  });
  push({
    t: 'Subhadra Yojana Odisha (2026-27)',
    u: '/subhadra-yojana-odisha/',
    k: 'scholarship',
    s: 'Status Check, Beneficiary List, 5th & 6th Installment & e-KYC',
    q: 'subhadra yojana odisha status check beneficiary list rejected list ekyc npci dbt 5th 6th installment 14678 subhadra.odisha.gov.in women welfare 50000 10000',
    r: true,
  });
  push({
    t: 'CM-KISAN Odisha (formerly KALIA Yojana)',
    u: '/cm-kisan-odisha/',
    k: 'scholarship',
    s: 'Status Check, Beneficiary List, ₹4,000 Farmer & ₹12,500 Landless',
    q: 'cm kisan odisha cmkisan.odisha.gov.in kalia yojana status check beneficiary list 4000 12500 pm kisan 10000 akshaya tritiya nuakhai ekyc bhulekh krushi vidya nidhi 155333',
    r: true,
  });
  push({
    t: 'Marks to Percentile & Rank Estimator',
    u: '/tools/marks-percentile-estimator/',
    k: 'tool',
    s: 'JEE Main & NEET UG score estimator',
    q: 'jee main neet ug marks percentile rank estimator calculator',
    r: true,
  });
  push({
    t: 'All-India Board Percentage Calculator (Class 10 & 12)',
    u: '/tools/board-percentage-calculator/',
    k: 'tool',
    s: 'CBSE Best-of-5, ICSE, CHSE/BSE, UPMSP, MSBSHSE & more',
    q: 'board percentage calculator cbse best of 5 icse isc chse bse upmsp msbshse bseb kseab tn dge cgpa',
    r: true,
  });
  push({
    t: 'Compare Colleges Side-by-Side',
    u: '/compare/',
    k: 'compare',
    s: 'Compare fees, placements, NIRF ranks & cutoffs',
    q: 'compare colleges fees placements nirf cutoff',
    r: true,
  });

  // Verified Colleges FIRST (with verified official logos, short location, and verified aliases)
  for (const col of colleges) {
    const aliases = COLLEGE_ALIASES_BY_SLUG[col.slug] || [];
    const typeLabel = formatCollegeTypeLabel(col.institutionType, col.ownership);
    const displayTitle = formatCollegeDisplayTitle(col.name, col.shortName, aliases);
    const state = col.stateName || 'Odisha';
    const logo = resolveOptimizedLogo(col.logoUrl);
    const flagship = isFlagshipCollege(col.slug);

    push({
      t: displayTitle,
      u: `/colleges/${col.slug}/`,
      k: 'college',
      s: `${col.cityName}, ${state} · ${typeLabel}`,
      sn: col.shortName,
      lg: logo,
      ow: col.ownership,
      p: col.slug,
      r: flagship || Boolean(col.nirfSummary),
      a: Array.from(
        new Set([
          col.shortName.toLowerCase(),
          ...aliases.map((x) => x.toLowerCase()),
        ]),
      ),
      q: [col.cityName, col.district, state, col.ownership, col.institutionType, ...col.courses]
        .join(' ')
        .toLowerCase(),
    });

    // Dedicated sub-pages for flagship colleges (Courses, Fees, Placements, Cutoff)
    if (flagship) {
      const labelPrefix = col.shortName.split(/\s+/)[0] === col.shortName.split(/\s+/)[0]?.toUpperCase()
        ? col.shortName.split(/\s+/)[0]
        : col.shortName;
      const subPages: Array<{ tab: string; title: string; kind: SearchItemType; kw: string }> = [
        { tab: 'courses', title: `${labelPrefix} Courses & Programs`, kind: 'course', kw: 'courses programs degrees intake' },
        { tab: 'fees', title: `${labelPrefix} Fees & Fee Structure`, kind: 'guide', kw: 'fees tuition hostel fee structure' },
        { tab: 'placements', title: `${labelPrefix} Placements & Packages`, kind: 'guide', kw: 'placements package median salary recruiters' },
        { tab: 'cutoff', title: `${labelPrefix} Cutoff & Admission Ranks`, kind: 'guide', kw: 'cutoff ranks admission opening closing' },
      ];
      for (const sp of subPages) {
        const subHtmlPath = path.resolve(process.cwd(), 'src/app/colleges/[slug]', sp.tab, 'page.tsx');
        if (!fs.existsSync(subHtmlPath)) continue;
        push({
          t: sp.title,
          u: `/colleges/${col.slug}/${sp.tab}/`,
          k: sp.kind,
          s: `${col.shortName} · ${col.cityName}, ${state}`,
          p: col.slug,
          a: aliases.map((al) => `${al} ${sp.tab}`),
          q: `${col.name} ${col.shortName} ${aliases.join(' ')} ${sp.kw}`.toLowerCase(),
        });
      }
    }
  }

  // Dedicated ITER Bhubaneswar (SOA Engineering Constituent Hub)
  push({
    t: "ITER Bhubaneswar – Institute of Technical Education & Research",
    u: '/colleges/soa-university-iter-bhubaneswar/',
    k: 'college',
    s: 'Bhubaneswar, Odisha · Deemed Engineering Faculty (SOA Univ)',
    sn: 'ITER Bhubaneswar',
    lg: resolveOptimizedLogo('/images/colleges/soa-university-bhubaneswar.png'),
    ow: 'Private',
    p: 'soa-university-bhubaneswar',
    r: true,
    a: ['iter', 'iter bhubaneswar', 'institute of technical education and research'],
    q: 'iter bhubaneswar soa university btech engineering fees hostel mess nirf 22 median salary saat jee main cuet silicon outr kiit'.toLowerCase(),
  });

  // News articles
  for (const post of newsPosts) {
    push({
      t: post.title,
      u: post.urlPath,
      k: 'news',
      s: cleanSub(`${post.category} · ${post.updatedAt}`),
      q: [post.category, ...post.tags, post.examSlug || '', post.focusKeyword || '']
        .join(' ')
        .toLowerCase(),
      r: Boolean(post.featured),
    });
  }

  // National exams + spoke routes
  for (const exam of nationalExams) {
    push({
      t: exam.name,
      u: `/exams/${exam.slug}/`,
      k: 'exam',
      s: cleanSub(`${exam.status} · ${exam.conductingBody}`),
      r: true,
      q: [exam.shortName, exam.name, exam.category, exam.level, exam.conductingBody, exam.slug.replace(/-/g, ' ')]
        .join(' ')
        .toLowerCase(),
    });
    for (const section of EXAM_SPOKE_SECTIONS) {
      push({
        t: `${exam.shortName}: ${SPOKE_LABELS[section] || section}`,
        u: `/exams/${exam.slug}/${section}/`,
        k: 'exam',
        s: cleanSub(exam.name),
        q: `${exam.shortName} ${exam.name} ${exam.category} ${section} ${SPOKE_LABELS[section] || ''}`.toLowerCase(),
      });
    }
  }

  // Regional & university exam hubs
  for (const hub of examHubs) {
    const parentSlug = COLLEGE_EXAM_PARENT[hub.fullSlug];
    push({
      t: applySeoTokens(hub.titleTemplate),
      u: hub.fullSlug,
      k: 'exam',
      s: cleanSub(applySeoTokens(hub.metaDescriptionTemplate)),
      r: hub.slug === 'ojee' || hub.slug === 'kiitee' || hub.slug === 'saat',
      ...(parentSlug ? { p: parentSlug } : {}),
      q: [hub.primaryKeyword, ...hub.secondaryKeywords, hub.slug.replace(/-/g, ' ')]
        .join(' ')
        .toLowerCase(),
    });
  }

  // All CBSE pages
  for (const cbse of cbsePages) {
    push({
      t: cbse.h1,
      u: `/${cbse.slug}/`,
      k: cbse.isCalculator ? 'tool' : 'board',
      s: cleanSub(cbse.description),
      q: ['cbse', 'cbse board', cbse.label, cbse.slug.replace(/-/g, ' '), cbse.classLevel, cbse.primaryKeyword, ...cbse.secondaryKeywords]
        .join(' ')
        .toLowerCase(),
    });
  }

  // CHSE & BSE board pillars
  for (const bp of boardPillars) {
    push({
      t: bp.h1,
      u: `/${bp.slug}/`,
      k: 'board',
      s: cleanSub(bp.description),
      q: [bp.label, bp.boardLevel, bp.slug.replace(/-/g, ' '), bp.primaryKeyword, ...bp.secondaryKeywords]
        .join(' ')
        .toLowerCase(),
    });
  }

  // Dedicated All-India Board Profile Pages (/boards/[slug]/)
  for (const profile of DEDICATED_BOARD_PROFILES) {
    push({
      t: `${profile.shortName} — ${profile.fullName}`,
      u: `/boards/${profile.slug}/`,
      k: 'board',
      s: cleanSub(`${profile.category} · ${profile.classesLabel}`),
      r: profile.category === 'National',
      a: [profile.shortName.toLowerCase(), profile.slug.replace(/-/g, ' ')],
      q: [profile.shortName, profile.fullName, profile.jurisdiction, profile.classesLabel, profile.officialDomain, 'board class 10 class 12']
        .join(' ')
        .toLowerCase(),
    });
  }

  // Complete All-India State & UT board directory anchors (so global search finds every state/UT authority)
  const dedicatedJurisdictions = new Set(DEDICATED_BOARD_PROFILES.map((p) => p.jurisdiction.toLowerCase()));
  for (const j of ALL_INDIA_BOARDS) {
    if (j.category === 'national' || dedicatedJurisdictions.has(j.name.toLowerCase())) continue;
    const shortNames = j.boards.map((b) => b.shortName).join(', ');
    push({
      t: `${j.name} Board (${shortNames})`,
      u: `/boards/#board-${j.id}`,
      k: 'board',
      s: cleanSub(`${j.category === 'ut' ? 'Union Territory' : j.category === 'international' ? 'International Curriculum' : 'State Board'} · Class ${j.classes.join(' & ')}`),
      a: Array.from(new Set([j.name.toLowerCase(), ...j.boards.map((b) => b.shortName.toLowerCase()), ...j.aliases.map((a) => a.toLowerCase())])),
      q: [j.name, j.region, ...j.aliases, ...j.boards.flatMap((b) => [b.name, b.shortName, b.officialDomain, b.level])]
        .join(' ')
        .toLowerCase(),
    });
  }

  // Interactive tools
  for (const tool of tools) {
    push({
      t: applySeoTokens(tool.titleTemplate),
      u: tool.fullSlug,
      k: 'tool',
      s: cleanSub(applySeoTokens(tool.metaDescriptionTemplate)),
      q: `${tool.primaryKeyword} ${tool.slug.replace(/-/g, ' ')} calculator predictor tool`.toLowerCase(),
    });
  }

  // College comparisons
  for (const cmp of comparisons) {
    push({
      t: applySeoTokens(cmp.titleTemplate),
      u: cmp.fullSlug,
      k: 'compare',
      s: cleanSub(applySeoTokens(cmp.metaDescriptionTemplate)),
      q: [cmp.primaryKeyword, ...cmp.secondaryKeywords, cmp.slug.replace(/-/g, ' '), 'compare vs']
        .join(' ')
        .toLowerCase(),
    });
  }

  // Programmatic course + city directories (add main course hubs BEFORE longtail pages!)
  for (const cp of coursePages) {
    const isMainCourse = !cp.citySlug;
    push({
      t: cp.h1,
      u: cp.pathname,
      k: 'course',
      s: cleanSub(`${cp.matchingColleges.length} colleges · ${cp.def.label}${cp.cityName ? ` in ${cp.cityName}` : ''}`),
      r: isMainCourse,
      q: [cp.def.label, cp.slug, cp.cityName || '', cp.pathname.replace(/\//g, ' ').replace(/-/g, ' ')]
        .join(' ')
        .toLowerCase(),
    });
  }

  // Unified flat pages (scholarships, pillars, streams, cities, top lists)
  for (const page of flatPages) {
    const k: SearchItemType = page.slug.includes('scholarship')
      ? 'scholarship'
      : page.slug.includes('cbse') || page.slug.includes('chse') || page.slug.includes('bse')
        ? 'board'
        : page.slug.includes('ojee') || page.slug.includes('neet') || page.slug.includes('jee')
          ? 'exam'
          : 'course';
    push({
      t: page.h1,
      u: `/${page.slug}/`,
      k,
      s: cleanSub(page.description),
      q: [page.label, page.primaryKeyword, ...page.secondaryKeywords, page.slug.replace(/-/g, ' ')]
        .join(' ')
        .toLowerCase(),
    });
  }

  // Trust & editorial guides
  push({
    t: 'About India College & Exam Hub',
    u: '/about/',
    k: 'guide',
    s: 'Data verification standards across India',
    q: 'about verification sources aishe nirf ugc aicte',
  });
  push({
    t: 'Editorial Policy & Official Data Sources',
    u: '/editorial-policy-and-data-sources/',
    k: 'guide',
    s: 'How we verify fees, cutoffs & rankings',
    q: 'editorial policy data sources verification',
  });
  push({
    t: 'Contact & Data Corrections',
    u: '/contact/',
    k: 'guide',
    s: 'Submit official updates or corrections',
    q: 'contact corrections feedback support',
  });

  return NextResponse.json(items, {
    headers: {
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
