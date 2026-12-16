import { NextResponse } from 'next/server';
import { getCompactColleges } from '@/lib/data/colleges';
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

export const dynamic = 'force-static';

export type SearchItemType =
  | 'college'
  | 'exam'
  | 'course'
  | 'board'
  | 'news'
  | 'scholarship'
  | 'tool'
  | 'compare'
  | 'guide';

export interface SearchIndexItem {
  t: string; // display title
  u: string; // pathname
  k: SearchItemType; // category
  s?: string; // concise subtitle
  q?: string; // extra lowercase search keywords
}

const SPOKE_LABELS: Record<string, string> = {
  dates: 'Important Dates & Schedule',
  syllabus: 'Syllabus & Exam Pattern',
  cutoff: 'Cutoffs, Ranks & PYQs',
  'accepting-colleges': 'Accepting Colleges',
};

function cleanSub(text?: string | null, max = 96): string | undefined {
  if (!text) return undefined;
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return undefined;
  return cleaned.length > max ? `${cleaned.slice(0, max - 1).trim()}…` : cleaned;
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
    const key = item.u.endsWith('/') ? item.u : `${item.u}/`;
    if (seen.has(key)) return;
    seen.add(key);
    items.push({ ...item, u: key });
  };

  // Core hubs
  push({
    t: 'All-India Colleges Directory',
    u: '/colleges/',
    k: 'course',
    s: 'Search verified colleges, fees, rankings & cutoffs across India',
    q: 'india colleges directory universities btech mba mbbs government private',
  });
  push({
    t: 'Odisha Colleges Directory',
    u: '/colleges/odisha/',
    k: 'course',
    s: `${colleges.length} verified govt & private colleges in Odisha`,
    q: 'odisha colleges bhubaneswar cuttack rourkela sambalpur berhampur',
  });
  push({
    t: 'All-India Entrance Exams Directory (2027)',
    u: '/exams/',
    k: 'exam',
    s: 'JEE Main, NEET UG, CUET, GATE, CLAT, CBSE, OJEE & state exams',
    q: 'all india entrance exams 2027 dates syllabus cutoff admit card',
  });
  push({
    t: 'Education News, Board Updates & Exam Alerts',
    u: '/news/',
    k: 'news',
    s: 'Latest board exam notifications, admit cards, date sheets & alerts',
    q: 'education news alerts updates admit card date sheet result notification',
  });
  push({
    t: 'All Boards Hub (CBSE, CHSE & BSE)',
    u: '/boards/',
    k: 'board',
    s: 'Class 10 & 12 board hubs, date sheets, sample papers & calculators',
    q: 'boards cbse chse bse class 10 12 date sheet syllabus sample papers',
  });
  push({
    t: 'CBSE Board Exams 2027 Hub',
    u: '/cbse-board/',
    k: 'board',
    s: 'Date sheet, practicals, sample papers, syllabus, pattern, results & DigiLocker',
    q: 'cbse board 2027 class 10 12 date sheet syllabus sqp sample papers admit card results digilocker ncert cbse gov in',
  });
  push({
    t: 'CHSE Odisha Board (+2) & BSE (10th) Hub',
    u: '/chse-board/',
    k: 'board',
    s: 'CHSE +2 admit card, timetable, syllabus, SAMS +2/+3 & calculators',
    q: 'chse odisha board plus two 12th bse hsc 10th matric sams admit card result',
  });
  push({
    t: 'National Scholarship Portal (NSP)',
    u: '/national-scholarship-portal/',
    k: 'scholarship',
    s: '14-digit OTR, FaceAuth, PFMS payment status, CSSS & AICTE Pragati',
    q: 'nsp national scholarship portal india otr faceauth pfms csss pragati nmms post matric',
  });
  push({
    t: 'OSSP Odisha Scholarship Portal',
    u: '/ossp-odisha-scholarship-portal/',
    k: 'scholarship',
    s: 'e-Medhabruti, Post-Matric, Nirman Shramik & Krishi Vidya Nidhi',
    q: 'ossp scholarship portal odisha e-medhabruti post matric dbt npci',
  });
  push({
    t: 'Marks to Percentile & Rank Estimator (JEE Main & NEET)',
    u: '/tools/marks-percentile-estimator/',
    k: 'tool',
    s: 'Interactive score-to-percentile & rank calculator for India exams',
    q: 'jee main neet ug marks percentile rank estimator calculator tool 2027',
  });
  push({
    t: 'Compare Colleges Side-by-Side',
    u: '/compare/',
    k: 'compare',
    s: 'Compare fees, placements, NIRF ranks, cutoffs & approvals',
    q: 'compare colleges fees placements nirf cutoff india odisha',
  });

  // News articles (prioritized fresh content)
  for (const post of newsPosts) {
    push({
      t: post.title,
      u: post.urlPath,
      k: 'news',
      s: cleanSub(`${post.category} · ${post.updatedAt} · ${post.summary}`),
      q: [post.category, ...post.tags, post.examSlug || '', post.focusKeyword || '']
        .join(' ')
        .toLowerCase(),
    });
  }

  // National exams + spoke routes
  for (const exam of nationalExams) {
    push({
      t: `${exam.name} (${exam.level})`,
      u: `/exams/${exam.slug}/`,
      k: 'exam',
      s: cleanSub(`${exam.status} · ${exam.conductingBody}`),
      q: [
        exam.shortName,
        exam.name,
        exam.category,
        exam.level,
        exam.status,
        exam.conductingBody,
        exam.collegeFilterKey || '',
        exam.slug.replace(/-/g, ' '),
      ]
        .join(' ')
        .toLowerCase(),
    });
    for (const section of EXAM_SPOKE_SECTIONS) {
      push({
        t: `${exam.shortName}: ${SPOKE_LABELS[section] || section}`,
        u: `/exams/${exam.slug}/${section}/`,
        k: 'exam',
        s: cleanSub(`${exam.name} · ${SPOKE_LABELS[section] || section}`),
        q: `${exam.shortName} ${exam.name} ${exam.category} ${section} ${SPOKE_LABELS[section] || ''}`.toLowerCase(),
      });
    }
  }

  // Regional exam hubs
  for (const hub of examHubs) {
    push({
      t: applySeoTokens(hub.titleTemplate),
      u: hub.fullSlug,
      k: 'exam',
      s: cleanSub(applySeoTokens(hub.metaDescriptionTemplate)),
      q: [hub.primaryKeyword, ...hub.secondaryKeywords, hub.slug.replace(/-/g, ' ')]
        .join(' ')
        .toLowerCase(),
    });
  }

  // All CBSE pages (pillars, subject guides, calculators, funnels)
  for (const cbse of cbsePages) {
    const isTool = Boolean(cbse.isCalculator);
    push({
      t: cbse.h1,
      u: `/${cbse.slug}/`,
      k: isTool ? 'tool' : 'board',
      s: cleanSub(cbse.description),
      q: [
        'cbse',
        'cbse board',
        cbse.label,
        cbse.slug.replace(/-/g, ' '),
        cbse.kind,
        cbse.classLevel,
        cbse.primaryKeyword,
        ...cbse.secondaryKeywords,
      ]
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

  // Programmatic course + city directories
  for (const cp of coursePages) {
    push({
      t: cp.h1,
      u: cp.pathname,
      k: 'course',
      s: cleanSub(`${cp.matchingColleges.length} colleges · ${cp.def.label}${cp.cityName ? ` in ${cp.cityName}` : ''}`),
      q: [cp.def.label, cp.slug, cp.cityName || '', cp.pathname.replace(/\//g, ' ').replace(/-/g, ' ')]
        .join(' ')
        .toLowerCase(),
    });
  }

  // Verified colleges
  for (const col of colleges) {
    const meta = [col.cityName, col.stateName || 'India', col.ownership, col.nirfSummary]
      .filter(Boolean)
      .join(' · ');
    push({
      t: col.name,
      u: `/colleges/${col.slug}/`,
      k: 'college',
      s: cleanSub(meta),
      q: [col.shortName, col.cityName, col.district, col.stateName || 'india', col.ownership, ...col.courses, ...col.exams]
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
    s: 'How we verify fees, cutoffs, rankings & board updates',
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
