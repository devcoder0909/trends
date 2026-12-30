import { Fragment } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getCompactColleges } from '@/lib/data/colleges';
import { getRankingDirectoryPayload } from '@/lib/data/course-rankings';
import { formatCompactNirf, formatConciseFee, formatConcisePlacement } from '@/lib/data/formatters';
import { Top10CollegesTable, type Top10CourseTab } from '@/components/Top10CollegesTable';
import { buildCourseNavItems } from '@/lib/data/course-nav';
import { getRankedSlugsByCourseMap } from '@/lib/seo/programmatic-taxonomy';
import { HUB_DEFINITIONS } from '@/lib/seo/hubs';
import {
  getEntranceExamHubs,
  getInteractiveTools,
} from '@/lib/seo/expansion';
import { getComparisonPages, getUnifiedFlatPages } from '@/lib/seo/pillars';
import { DEDICATED_BOARD_PROFILES } from '@/lib/seo/india-boards';
import { getNspDataset } from '@/lib/seo/nsp';
import { getOdishaScholarshipDataset } from '@/lib/seo/scholarships';
import { getAllExams } from '@/lib/exams';
import { getAllNews } from '@/lib/news';
import { buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { shouldNoindexForRecovery } from '@/lib/seo/recovery-pruning';
import { getSeoYear } from '@/lib/seo/year';
import { smartTitle } from '@/lib/seo/seo-core';
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildSimpleItemListSchema,
  buildWebsiteSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { HomeHeroSearch } from '@/components/HomeHeroSearch';
import { HomeExamsShowcase } from '@/components/HomeExamsShowcase';
import { CollegeCard, type CollegeCardCollege } from '@/components/CollegeCard';
import { HorizontalCarousel } from '@/components/HorizontalCarousel';
import { LatestNewsStrip } from '@/components/LatestNewsStrip';
import { BoardLogo } from '@/components/BoardLogo';
import { CollegeLogo } from '@/components/CollegeLogo';
import { ExamLogo } from '@/components/ExamLogo';
import { ScholarshipLogo } from '@/components/ScholarshipLogo';
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  BriefcaseIcon,
  BuildingIcon,
  CalculatorIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CodeIcon,
  CompassIcon,
  CpuIcon,
  FileCheckIcon,
  FlaskIcon,
  GraduationCapIcon,
  LayersIcon,
  MapPinIcon,
  ScaleIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  TrendingUpIcon,
  TrophyIcon,
  WalletIcon,
} from '@/components/Icons';

export function generateMetadata(): Metadata {
  const { academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `India College & Exam Hub: Colleges, CBSE & Exams ${academicSession}`,
      `India College & Exam Hub (${academicSession}) - Fees & Exams`,
    ],
    description: `Explore verified colleges, 14 entrance exams, CBSE & 25 school board hubs, free calculators, scholarships, and exam alerts across India for ${academicSession}.`,
    pathname: '/',
  });
}

function renderGoalIcon(key: string, active: boolean) {
  const tone = active ? 'text-white' : 'text-[#475569]';
  switch (key) {
    case 'all':
      return <CompassIcon className={`h-4 w-4 shrink-0 ${tone}`} />;
    case 'engineering':
    case 'btech':
    case 'mtech':
    case 'polytechnic':
      return <CpuIcon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-[#c2410c]'}`} />;
    case 'management':
    case 'mba':
    case 'bba':
      return <BriefcaseIcon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-[#c2410c]'}`} />;
    case 'bca':
    case 'mca':
      return <CodeIcon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-[#0369a1]'}`} />;
    case 'mha':
    case 'medical':
      return <StethoscopeIcon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-[#15803d]'}`} />;
    case 'science':
    case 'bsc':
    case 'msc':
      return <FlaskIcon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-[#0369a1]'}`} />;
    case 'law':
      return <ScaleIcon className={`h-4 w-4 shrink-0 ${tone}`} />;
    default:
      return <GraduationCapIcon className={`h-4 w-4 shrink-0 ${tone}`} />;
  }
}

function renderToolIcon(href: string) {
  if (href.includes('board-percentage')) {
    return {
      icon: <AwardIcon className="h-4 w-4" />,
      box: 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
    };
  }
  if (href.includes('percentile')) {
    return {
      icon: <TrendingUpIcon className="h-4 w-4" />,
      box: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
    };
  }
  if (href.includes('neet')) {
    return {
      icon: <StethoscopeIcon className="h-4 w-4" />,
      box: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
    };
  }
  if (href.includes('ojee-rank') || href.includes('rank')) {
    return {
      icon: <CompassIcon className="h-4 w-4" />,
      box: 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
    };
  }
  if (href.includes('fee') || href.includes('scholarship') || href.includes('roi')) {
    return {
      icon: <WalletIcon className="h-4 w-4" />,
      box: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
    };
  }
  if (href.includes('sams') || href.includes('plus-3') || href.includes('cutoff')) {
    return {
      icon: <GraduationCapIcon className="h-4 w-4" />,
      box: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
    };
  }
  if (href.includes('compare') || href.includes('choice')) {
    return {
      icon: <ScaleIcon className="h-4 w-4" />,
      box: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
    };
  }
  return {
    icon: <CalculatorIcon className="h-4 w-4" />,
    box: 'border-[#e2e8f0] bg-white text-[#475569]',
  };
}

const FEATURED_BOARDS = [
  {
    id: 'cbse',
    name: 'CBSE',
    subtitle: 'National · Class 10 & 12',
    meta: 'NCERT syllabus, SQPs & 2027 schedule',
    href: '/cbse-board/',
  },
  {
    id: 'odisha-chse',
    name: 'CHSE Odisha & BSE 10th',
    subtitle: 'State · Class 10 & 12 (+2)',
    meta: 'BSE 10th HSC, CHSE +2 admit cards & SAMS',
    href: '/chse-board/',
  },
  {
    id: 'cisce',
    name: 'CISCE (ICSE / ISC)',
    subtitle: 'National · Class 10 & 12',
    meta: 'ICSE & ISC regulations and passing norms',
    href: '/boards/icse/',
  },
  {
    id: 'nios',
    name: 'NIOS',
    subtitle: 'National · Open Schooling',
    meta: 'Secondary, Sr. Secondary & On-Demand exams',
    href: '/boards/nios/',
  },
] as const;

const HOME_FAQS: FaqItem[] = [
  {
    question: 'Do I need to create an account or verify a phone number to use calculators or compare colleges?',
    answer:
      'No. All calculators, rank and percentile estimators, college shortlisting, and side-by-side comparison tools run locally in your browser without login, OTP verification, or spam calls.',
  },
  {
    question: 'How are college fees, rankings, exams, and board details verified?',
    answer:
      'Every profile links directly to official sources such as NTA, JoSAA, NEET counselling authorities, CBSE, CHSE Odisha, state board websites, NSP, OSSP, and institutional portals. Read our Editorial Policy & Data Sources page for verification rules.',
  },
  {
    question: 'Which areas of Indian education does this platform currently cover?',
    answer:
      'The platform covers 14 national and state entrance exams, 25 dedicated school board profiles within our All-India boards directory (5 national/international bodies, 28 states, and 8 UTs), NSP central scholarships, and verified college directories currently focused on Odisha campuses.',
  },
  {
    question: 'Are college rankings or featured placements sponsored?',
    answer:
      'No. We do not sell sponsored rankings, lead-generation slots, or paid placements. NIRF 2025 ranks, fees, and median or average package figures are published strictly from verified institutional disclosures.',
  },
  {
    question: 'How do Save and Compare work without signing in?',
    answer:
      'Shortlisted colleges and comparison selections are stored privately in your own browser storage. You can save and compare up to three campuses side by side immediately without sharing your email or phone number.',
  },
];

export default async function HomePage() {
  const [
    colleges,
    unifiedPages,
    exams,
    examHubs,
    interactiveTools,
    comparisonPages,
    rankedSlugsMap,
    allNews,
    nspData,
    osspData,
    rankingPayload,
  ] = await Promise.all([
    getCompactColleges(),
    getUnifiedFlatPages(),
    getAllExams(),
    getEntranceExamHubs(),
    getInteractiveTools(),
    getComparisonPages(),
    getRankedSlugsByCourseMap(),
    getAllNews(),
    getNspDataset(),
    getOdishaScholarshipDataset(),
    getRankingDirectoryPayload(),
  ]);

  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const latestNews = allNews.slice(0, 5);

  const CANONICAL_GOAL_HREF: Record<string, string> = {
    '/engineering/': '/engineering-colleges-odisha/',
    '/btech/': '/btech-colleges-odisha/',
    '/mtech/': '/top-mtech-colleges-in-odisha/',
    '/polytechnic/': '/polytechnic-colleges-in-odisha/',
    '/management/': '/mba-colleges-odisha/',
    '/mba/': '/mba-colleges-odisha/',
    '/bca/': '/bca-colleges-odisha/',
    '/mca/': '/mca-colleges-odisha/',
    '/bsc/': '/bsc-colleges-odisha/',
    '/science/': '/bsc-colleges-odisha/',
  };

  const courseNavItems = buildCourseNavItems(colleges, {
    activeKey: 'all',
    rankedSlugsByCourse: rankedSlugsMap,
  })
    .map((item) => ({
      ...item,
      href: CANONICAL_GOAL_HREF[item.href] ?? item.href,
    }))
    .filter((item) => !shouldNoindexForRecovery(item.href));

  // Pass only fields rendered by CollegeCard to keep inline RSC payload lean
  const featuredColleges: CollegeCardCollege[] = colleges
    .filter((c) => c.isFlagship)
    .slice(0, 12)
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      shortName: c.shortName,
      logoUrl: c.logoUrl,
      ownership: c.ownership,
      nirfSummary: c.nirfSummary,
      naacGrade: c.naacGrade,
      courses: c.courses,
      exams: c.exams,
      courseFees: c.courseFees,
      feeSummary: c.feeSummary,
      cardPackage: c.cardPackage,
      placementSummary: c.cardPackage ? null : c.placementSummary,
      cityName: c.cityName,
      stateName: c.stateName,
    }));

  const collegeBySlug = new Map(colleges.map((c) => [c.slug, c]));

  const indexableExams = exams.filter((e) => !shouldNoindexForRecovery(`/exams/${e.slug}/`));

  const examShowcaseItems = indexableExams.map((e) => ({
    slug: e.slug,
    shortName: e.shortName,
    category: e.category,
    conductingBody: e.conductingBody,
    level: e.level,
    status: e.status,
    nextKeyDate: e.nextKeyDate,
  }));

  const indexableBoardProfiles = DEDICATED_BOARD_PROFILES.filter(
    (bp) => !shouldNoindexForRecovery(`/boards/${bp.slug}/`),
  );

  const streamHubs = HUB_DEFINITIONS.filter(
    (h) =>
      (h.kind === 'stream' || h.kind === 'institution' || h.kind === 'ownership') &&
      !shouldNoindexForRecovery(`/${h.slug}/`),
  );
  const cityHubs = unifiedPages.filter(
    (p) =>
      (p.kind === 'city-hub' || p.hubDefinition?.kind === 'city') &&
      !shouldNoindexForRecovery(`/${p.slug}/`),
  );
  const pillarGuides = unifiedPages.filter(
    (p) => p.kind === 'pillar-guide' && !shouldNoindexForRecovery(`/${p.slug}/`),
  );
  const topLists = unifiedPages.filter(
    (p) => p.kind === 'top-list' && !shouldNoindexForRecovery(`/${p.slug}/`),
  );
  const courseWisePages = unifiedPages
    .filter(
      (p) =>
        p.kind === 'course-wise' &&
        p.slug !== 'top-diploma-colleges-in-odisha' &&
        !shouldNoindexForRecovery(`/${p.slug}/`),
    )
    .slice(0, 10);
  const longtailAndFocused = unifiedPages.filter(
    (p) =>
      (p.kind === 'longtail-directory' || p.kind === 'keyword-directory') &&
      !shouldNoindexForRecovery(`/${p.slug}/`),
  );
  const visibleComparisons = comparisonPages.filter((cmp) => !shouldNoindexForRecovery(cmp.fullSlug));
  const visibleExamHubs = examHubs.filter((hub) => !shouldNoindexForRecovery(hub.fullSlug));

  const featuredTools = [
    {
      href: '/tools/board-percentage-calculator/',
      title: 'All-India Board % Calculator',
      tag: 'CBSE · ICSE · State Boards',
      featured: true,
    },
    {
      href: '/tools/marks-percentile-estimator/',
      title: 'JEE & NEET Marks-to-Percentile',
      tag: 'Interactive Estimator',
      featured: false,
    },
    ...interactiveTools.map((tool) => ({
      href: tool.fullSlug,
      title: smartTitle(tool.primaryKeyword),
      tag: 'Calculator / Predictor',
      featured: false,
    })),
  ].filter((t) => !shouldNoindexForRecovery(t.href));

  const examItemListSchema = buildSimpleItemListSchema(
    'All-India & State Entrance Exams (2027 Cycle)',
    `${SITE_URL}/exams/`,
    indexableExams.map((e) => ({
      name: e.name,
      url: `${SITE_URL}/exams/${e.slug}/`,
    })),
  );

  const TOP10_ORDER = [
    { key: 'btech', label: 'BE/B.Tech', href: '/btech-colleges-odisha/' },
    { key: 'mba', label: 'MBA/PGDM', href: '/mba-colleges-odisha/' },
    { key: 'mtech', label: 'ME/M.Tech', href: '/top-mtech-colleges-in-odisha/' },
    { key: 'bsc', label: 'B.Sc', href: '/bsc-colleges-odisha/' },
    { key: 'bca', label: 'BCA', href: '/bca-colleges-odisha/' },
    { key: 'mca', label: 'MCA', href: '/mca-colleges-odisha/' },
    { key: 'bba', label: 'BBA', href: '/top-bba-colleges-in-odisha/' },
    { key: 'polytechnic', label: 'Diploma/Polytechnic', href: '/polytechnic-colleges-in-odisha/' },
    { key: 'all', label: 'All Odisha', href: '/colleges-odisha/' },
  ];
  const rankingBySlug = new Map(rankingPayload.colleges.map((c) => [c.slug, c]));
  const top10Tabs: Top10CourseTab[] = TOP10_ORDER.map((meta) => {
    const tabDef = rankingPayload.courseTabs.find((t) => t.slugKey === meta.key);
    if (!tabDef) return null;
    const sorted = Object.entries(tabDef.entries)
      .filter(([slug]) => rankingBySlug.has(slug))
      .sort((a, b) => a[1].meritRank - b[1].meritRank);
    if (sorted.length === 0) return null;
    return {
      key: meta.key,
      label: meta.label,
      href: meta.href,
      totalCount: sorted.length,
      rows: sorted.slice(0, 10).map(([slug, entry], idx) => {
        const col = rankingBySlug.get(slug)!;
        const shortNirf = formatCompactNirf(col.nirfSummary);
        return {
          rank: idx + 1,
          slug: col.slug,
          name: col.name,
          shortName: col.shortName,
          cityName: col.cityName,
          ownership: String(col.ownership),
          logoUrl: col.logoUrl,
          nirfSummary: shortNirf,
          cutoffLabel:
            entry.cutoffNote ||
            col.cutoffSnapshot ||
            (entry.exams?.length ? entry.exams.slice(0, 2).join(' / ') : col.exams.slice(0, 2).join(' / ') || '—'),
          placementLabel:
            entry.avgPkgLabel ||
            formatConcisePlacement(col.placementSummary) ||
            '—',
          feeLabel:
            (entry.feeLabel ? formatConciseFee(entry.feeLabel, entry.courseLabel) || entry.feeLabel : null) ||
            formatConciseFee(col.feeSummary) ||
            '—',
        };
      }),
    };
  }).filter((t): t is Top10CourseTab => t !== null);

  const top10DatasetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `Top 10 Colleges in Odisha (${academicSession}): Fees, Cutoffs & Placements`,
    description:
      'Verified course-wise rankings of top engineering, MBA, M.Tech, B.Sc, BCA, MCA, BBA, and diploma colleges in Odisha including NIRF ranks, entrance cutoffs, median placements, and total fees.',
    url: `${SITE_URL}/#top-10-odisha-heading`,
    creator: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    spatialCoverage: {
      '@type': 'Place',
      name: 'Odisha, India',
    },
    temporalCoverage: academicSession,
    isAccessibleForFree: true,
    license: `${SITE_URL}/editorial-policy-and-data-sources/`,
    variableMeasured: ['Rank', 'NIRF Ranking', 'Cutoff / Exam', 'Placements', 'Total Fees'],
  };

  return (
    <div className="space-y-6">
      <JsonLd
        schemas={[
          buildWebsiteSchema(SITE_URL, SITE_NAME),
          buildOrganizationSchema(SITE_URL, SITE_NAME, `${SITE_URL}/images/brand-logo.png`),
          examItemListSchema,
          top10DatasetSchema,
          buildFaqSchema(HOME_FAQS),
        ]}
      />

      {/* Band 1: Mobile-First All-India Editorial Hero (Unobstructed Student Photography + Left Search) */}
      <section className="relative rounded-2xl border border-[#bfdbfe]/90 bg-[#f8fbff] text-[#0f172a] shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        {/* Mobile (< lg): Dedicated Top Student Showcase Banner so faces stay bright and clear */}
        <div className="relative h-36 overflow-hidden rounded-t-2xl sm:h-48 lg:hidden">
          <img
            src="/images/hero-students-bg.jpg"
            alt=""
            aria-hidden="true"
            width={2000}
            height={750}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[76%_14%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f8fbff] via-[#f8fbff]/20 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f8fbff]/55 via-transparent to-transparent"
          />
        </div>

        {/* Desktop (lg+): Full-Bleed Panoramic Background with Left Readability Scrim & Open Right Showcase */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-2xl lg:block"
        >
          <img
            src="/images/hero-students-bg.jpg"
            alt=""
            width={2000}
            height={750}
            decoding="async"
            className="h-full w-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f8fbff] from-[40%] via-[#f5f9ff]/94 via-[55%] to-transparent to-[78%]" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/55 to-transparent" />
        </div>

        <div className="relative px-4 pb-4 pt-1 sm:px-6 sm:pb-6 sm:pt-2 lg:p-8">
          {/* Primary Narrative & Search (occupies left side on desktop so students on right remain clearly visible) */}
          <div className="max-w-2xl space-y-3.5 sm:space-y-4 lg:max-w-[58%]">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#bfdbfe] bg-white/95 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.6px] text-[#c2410c] shadow-[0_1px_4px_rgba(15,23,42,0.06)] sm:text-[11px]">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4f00]" />
              <span className="truncate">{currentYear + 1} Admissions &middot; India&rsquo;s Exam, Board &amp; College Hub</span>
            </div>

            <div>
              <h1 className="text-[24px] font-bold leading-[1.16] tracking-[-0.5px] text-[#0f172a] sm:text-[36px] lg:text-[42px]">
                Top Colleges, Exams &amp; Boards in India ({currentYear + 1})
              </h1>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#334155] sm:mt-2.5 sm:text-[15.5px]">
                Official fees, cutoffs, {exams.length} entrance exams, CBSE &amp; {DEDICATED_BOARD_PROFILES.length} state board hubs,
                scholarships, and instant calculators—starting with Odisha campuses and expanding nationwide.
              </p>
            </div>

            <HomeHeroSearch />

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
              <Link
                prefetch={false}
                href="/colleges/"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#ff4f00] px-3.5 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(255,79,0,0.28)] transition hover:bg-[#d94300] active:scale-[0.99] sm:min-h-[42px] sm:px-5"
              >
                <span>Explore All Colleges</span>
                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
              </Link>
              <Link
                prefetch={false}
                href="/exams/"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-white/95 px-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition hover:border-[#0f172a] hover:bg-white active:scale-[0.99] sm:min-h-[42px] sm:px-5"
              >
                <span>{currentYear + 1} Exam Hubs</span>
                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Unified Quick-Link Row with Official Circular Logos */}
          <div
            data-hscroll="true"
            className="chip-scroll relative mt-4 border-t border-[#dbeafe] pt-3.5 pb-0.5 sm:mt-5"
          >
            <Link
              prefetch={false}
              href="/exams/jee-main-2027/"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#e2e8f0] bg-white/95 pl-1.5 pr-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <ExamLogo slug="jee-main-2027" name="JEE Main" size="xs" />
              <span>JEE Main</span>
            </Link>
            <Link
              prefetch={false}
              href="/exams/neet-ug-2027/"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#e2e8f0] bg-white/95 pl-1.5 pr-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <ExamLogo slug="neet-ug-2027" name="NEET UG" size="xs" />
              <span>NEET UG</span>
            </Link>
            <Link
              prefetch={false}
              href="/exams/cuet-ug-2027/"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#e2e8f0] bg-white/95 pl-1.5 pr-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <ExamLogo slug="cuet-ug-2027" name="CUET UG" size="xs" />
              <span>CUET UG</span>
            </Link>
            <Link
              prefetch={false}
              href="/cbse-board/"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#e2e8f0] bg-white/95 pl-1.5 pr-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <BoardLogo id="cbse" name="CBSE" size="xs" />
              <span>CBSE Board</span>
            </Link>
            <Link
              prefetch={false}
              href="/chse-board/"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#e2e8f0] bg-white/95 pl-1.5 pr-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <BoardLogo id="odisha-chse" name="CHSE Odisha" size="xs" />
              <span>CHSE +2</span>
            </Link>
            <Link
              prefetch={false}
              href="/boards/"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white/95 px-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <span>All Boards</span>
            </Link>
            <Link
              prefetch={false}
              href="/national-scholarship-portal/"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#e2e8f0] bg-white/95 pl-1.5 pr-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <ScholarshipLogo id="nsp" name="NSP" size="xs" />
              <span>Scholarships</span>
            </Link>
            <Link
              prefetch={false}
              href="/btech/bhubaneswar/"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white/95 px-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <span>B.Tech Bhubaneswar</span>
            </Link>
            <Link
              prefetch={false}
              href="/engineering-colleges-odisha/"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white/95 px-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <span>Engineering Odisha</span>
            </Link>
            <Link
              prefetch={false}
              href="/top-diploma-colleges-in-bhubaneswar/"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white/95 px-3.5 text-xs font-semibold text-[#0f172a] shadow-[0_2px_6px_rgba(15,23,42,0.06)] transition hover:border-[#ff4f00] hover:bg-white"
            >
              <span>Diploma Bhubaneswar</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Band 1B: Verified Coverage Overview & Priority Pillars */}
      <section
        aria-label={`Verified ${academicSession} coverage overview`}
        className="rounded-2xl border border-[#e2e8f0] bg-white p-3.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:p-4"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#f1f5f9] pb-2.5 text-xs">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#16a34a]" />
            <span className="font-bold uppercase tracking-[0.5px] text-[#0f172a]">
              Verified {academicSession} Coverage
            </span>
          </div>
          <span className="num-mono inline-flex items-center gap-1 rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803d]">
            <CheckCircleIcon className="h-3 w-3 shrink-0" />
            <span>Updated {lastUpdatedDisplay}</span>
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">
          <Link
            prefetch={false}
            href="/colleges/"
            className="group flex items-center gap-3 rounded-xl border border-[#e2e8f0] bg-[#fafcff] p-3 transition hover:border-[#ff4f00] hover:bg-[#fff8f4]"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff3ee] text-[#c2410c]">
              <BuildingIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="num-mono truncate text-[15px] font-bold leading-tight text-[#0f172a] sm:text-base">
                {colleges.length} Campuses
              </div>
              <div className="mt-0.5 truncate text-[11px] font-medium text-[#64748b]">
                Official Fees &amp; NIRF
              </div>
            </div>
            <ArrowRightIcon className="hidden h-3.5 w-3.5 shrink-0 text-[#94a3b8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#ff4f00] sm:block" />
          </Link>

          <Link
            prefetch={false}
            href="/exams/"
            className="group flex items-center gap-3 rounded-xl border border-[#e2e8f0] bg-[#fafcff] p-3 transition hover:border-[#0284c7] hover:bg-[#f0f9ff]"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#0369a1]">
              <GraduationCapIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="num-mono truncate text-[15px] font-bold leading-tight text-[#0f172a] sm:text-base">
                {exams.length} Exams
              </div>
              <div className="mt-0.5 truncate text-[11px] font-medium text-[#64748b]">
                JEE, NEET, CUET &amp; OJEE
              </div>
            </div>
            <ArrowRightIcon className="hidden h-3.5 w-3.5 shrink-0 text-[#94a3b8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0369a1] sm:block" />
          </Link>

          <Link
            prefetch={false}
            href="/boards/"
            className="group flex items-center gap-3 rounded-xl border border-[#e2e8f0] bg-[#fafcff] p-3 transition hover:border-[#16a34a] hover:bg-[#f0fdf4]"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0fdf4] text-[#15803d]">
              <BookOpenIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="num-mono truncate text-[15px] font-bold leading-tight text-[#0f172a] sm:text-base">
                {DEDICATED_BOARD_PROFILES.length} Boards
              </div>
              <div className="mt-0.5 truncate text-[11px] font-medium text-[#64748b]">
                CBSE, ICSE &amp; All States
              </div>
            </div>
            <ArrowRightIcon className="hidden h-3.5 w-3.5 shrink-0 text-[#94a3b8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#15803d] sm:block" />
          </Link>

          <Link
            prefetch={false}
            href="/tools/marks-percentile-estimator/"
            className="group flex items-center gap-3 rounded-xl border border-[#e2e8f0] bg-[#fafcff] p-3 transition hover:border-[#d97706] hover:bg-[#fffbeb]"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fffbeb] text-[#b45309]">
              <CalculatorIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="num-mono truncate text-[15px] font-bold leading-tight text-[#0f172a] sm:text-base">
                {interactiveTools.length} Tools
              </div>
              <div className="mt-0.5 truncate text-[11px] font-medium text-[#64748b]">
                Rank, Cutoff &amp; % Calc
              </div>
            </div>
            <ArrowRightIcon className="hidden h-3.5 w-3.5 shrink-0 text-[#94a3b8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#b45309] sm:block" />
          </Link>
        </div>

        <div className="mt-3 flex flex-col gap-2 border-t border-[#f1f5f9] pt-2.5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.45px] text-[#64748b]">
            Priority Guides
          </span>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <Link
              prefetch={false}
              href="/btech/bhubaneswar/"
              className="inline-flex min-h-[34px] items-center justify-center gap-1 rounded-lg border border-[#fed7aa] bg-[#fff7ed] px-2.5 py-1 text-[11px] font-semibold text-[#c2410c] transition hover:border-[#fb923c] hover:bg-[#ffedd5]"
            >
              <span className="truncate">B.Tech Bhubaneswar</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              prefetch={false}
              href="/top-diploma-colleges-in-bhubaneswar/"
              className="inline-flex min-h-[34px] items-center justify-center gap-1 rounded-lg border border-[#fed7aa] bg-[#fff7ed] px-2.5 py-1 text-[11px] font-semibold text-[#c2410c] transition hover:border-[#fb923c] hover:bg-[#ffedd5]"
            >
              <span className="truncate">Diploma Bhubaneswar</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              prefetch={false}
              href="/engineering-colleges-odisha/"
              className="hidden min-h-[34px] items-center justify-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-semibold text-[#334155] transition hover:border-[#ffcab8] hover:text-[#c2410c] sm:inline-flex"
            >
              <span>Engineering Odisha</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              prefetch={false}
              href="/chse-board/"
              className="hidden min-h-[34px] items-center justify-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-semibold text-[#334155] transition hover:border-[#ffcab8] hover:text-[#c2410c] sm:inline-flex"
            >
              <span>CHSE +2 2027</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Band 2: Explore by Goal / Stream (Compact Icon Tile Strip) */}
      <nav aria-label="Explore by goal or stream">
        <div
          data-hscroll="true"
          className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
        >
          {courseNavItems.map((item) => (
            <Link
              key={item.key}
              prefetch={false}
              href={item.href}
              aria-current={item.isActive ? 'page' : undefined}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                item.isActive
                  ? 'bg-[#0f172a] text-white shadow-xs'
                  : 'border border-[#e2e8f0] bg-white text-[#1e293b] shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]'
              }`}
            >
              {renderGoalIcon(item.key, item.isActive)}
              <span>{item.label}</span>
              <span
                className={`num-mono rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                  item.isActive ? 'bg-white/20 text-white' : 'bg-[#f1f5f9] text-[#475569]'
                }`}
              >
                {item.count}
              </span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Band 3: All-India & State Entrance Exams Hub (All 14 Verified Exams) */}
      <HomeExamsShowcase exams={examShowcaseItems} />

      {/* Band 4: Featured Verified Colleges (Single Clean Carousel) */}
      <HorizontalCarousel
        ariaLabel="Featured verified colleges"
        title={
          <>
            Featured Verified Colleges (<span className="num-mono">{academicSession}</span>)
          </>
        }
        subtitle="Flagship NIRF-ranked, INI, government & top private campuses across Odisha"
        icon={<AwardIcon className="h-4 w-4" />}
        iconTone="brand"
        actionHref="/colleges/"
        actionLabel={`Browse All ${colleges.length}`}
        scrollStep={340}
      >
        {featuredColleges.map((college) => (
          <div key={college.slug} className="w-[295px] shrink-0 snap-start sm:w-[325px]">
            <CollegeCard college={college} />
          </div>
        ))}
      </HorizontalCarousel>

      {/* Band 4B: Interactive Top 10 Colleges in Odisha Table (Collegedunia-style chips) */}
      <Top10CollegesTable
        tabs={top10Tabs}
        academicSession={academicSession}
        lastUpdatedDisplay={lastUpdatedDisplay}
      />

      {/* Band 5: Latest News & Exam Alerts */}
      <LatestNewsStrip
        posts={latestNews}
        heading="Latest News & Exam Alerts"
        subheading={`Verified CBSE ${currentYear + 1}, board exams, entrance exams & scholarship updates`}
      />

      {/* Band 6: Free Interactive Tools & College Battles (2-Col SaaS Utility Band) */}
      <section aria-label="Free calculators and head-to-head college comparisons" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="card-editorial flex flex-col justify-between p-4 sm:p-5 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]">
                  <CalculatorIcon className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
                    Free Calculators &amp; Predictors
                  </h2>
                  <p className="text-xs text-[#475569]">Instant browser tools — no OTP or signup wall</p>
                </div>
              </div>
              <span className="rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">
                {featuredTools.length} Free Tools
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {featuredTools.map((tool) => {
                const visual = renderToolIcon(tool.href);
                return (
                  <Link
                    key={tool.href}
                    prefetch={false}
                    href={tool.href}
                    className={`group flex items-center gap-3 rounded-xl border p-3.5 transition ${
                      tool.featured
                        ? 'border-[#ffcab8] bg-gradient-to-r from-[#fff3ee]/90 via-white to-[#fff3ee]/40 hover:border-[#c2410c] sm:col-span-2'
                        : 'border-[#e2e8f0] bg-[#f8fafc] hover:border-[#ffcab8] hover:bg-white hover:shadow-[0_2px_8px_rgba(15,23,42,0.05)]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition group-hover:scale-105 ${visual.box}`}
                    >
                      {visual.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`truncate text-xs font-semibold sm:text-[13px] ${
                            tool.featured ? 'text-[#9a3412]' : 'text-[#0f172a] group-hover:text-[#c2410c]'
                          }`}
                        >
                          {tool.title}
                        </span>
                        {tool.featured && (
                          <span className="shrink-0 rounded-full border border-[#ffcab8] bg-white px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#c2410c]">
                            All-India
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-[#475569]">{tool.tag}</div>
                    </div>
                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c] transition-transform group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card-editorial flex flex-col justify-between p-4 sm:p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]">
                  <ScaleIcon className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
                    College Battles
                  </h2>
                  <p className="text-xs text-[#475569]">Side-by-side fees, ranks &amp; placements</p>
                </div>
              </div>
              <Link
                prefetch={false}
                href="/compare/"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-xs font-semibold text-[#c2410c] transition hover:bg-[#ffe8de]"
              >
                <span>View All</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {visibleComparisons.map((cmp) => {
                const colA = collegeBySlug.get(cmp.collegeSlugs[0]);
                const colB = collegeBySlug.get(cmp.collegeSlugs[1]);
                return (
                  <Link
                    key={cmp.slug}
                    prefetch={false}
                    href={cmp.fullSlug}
                    className="group flex flex-col justify-between rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3 transition hover:border-[#ffcab8] hover:bg-white hover:shadow-[0_2px_8px_rgba(15,23,42,0.05)]"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {colA && (
                          <CollegeLogo
                            name={colA.name}
                            shortName={colA.shortName}
                            logoUrl={colA.logoUrl}
                            ownership={colA.ownership}
                            size="xs"
                          />
                        )}
                        <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#c2410c]">
                          vs
                        </span>
                        {colB && (
                          <CollegeLogo
                            name={colB.name}
                            shortName={colB.shortName}
                            logoUrl={colB.logoUrl}
                            ownership={colB.ownership}
                            size="xs"
                          />
                        )}
                      </div>
                      <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c] transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <div className="truncate text-xs font-semibold text-[#0f172a] group-hover:text-[#c2410c]">
                      {smartTitle(cmp.primaryKeyword)}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-[#475569]">
                      {cmp.comparisonAxes.slice(0, 2).join(' · ')}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Band 7: School Boards Hub (Featured Logos + All 25 Dedicated Profiles) */}
      <section aria-labelledby="home-boards-heading" className="card-editorial space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]">
              <BookOpenIcon className="h-4 w-4" />
            </span>
            <div>
              <h2 id="home-boards-heading" className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
                School Boards Hub ({academicSession})
              </h2>
              <p className="text-xs text-[#475569]">
                5 national &amp; international bodies, 28 states &amp; 8 UTs — {DEDICATED_BOARD_PROFILES.length} dedicated board guides
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/boards/"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#c2410c] hover:underline sm:text-[13px]"
          >
            <span>Explore All Boards</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_BOARDS.map((board) => (
            <Link
              key={board.id}
              prefetch={false}
              href={board.href}
              className="group flex items-start gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5 transition hover:border-[#ffcab8] hover:bg-white"
            >
              <BoardLogo id={board.id} name={board.name} size="md" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-[#0f172a] group-hover:text-[#c2410c]">
                  {board.name}
                </div>
                <div className="mt-0.5 truncate text-[11px] font-medium text-[#15803d]">{board.subtitle}</div>
                <div className="mt-1 line-clamp-1 text-[11px] text-[#475569]">{board.meta}</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#f1f5f9] pt-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">Quick Portals:</span>
          <Link prefetch={false} href="/cbse-class-10/" className="rounded-full border border-[#e2e8f0] bg-white px-2.5 py-1 text-xs font-medium text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]">
            CBSE Class 10
          </Link>
          <Link prefetch={false} href="/cbse-class-12/" className="rounded-full border border-[#e2e8f0] bg-white px-2.5 py-1 text-xs font-medium text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]">
            CBSE Class 12
          </Link>
          <Link prefetch={false} href="/bse-odisha-10th/" className="rounded-full border border-[#e2e8f0] bg-white px-2.5 py-1 text-xs font-medium text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]">
            BSE Odisha 10th
          </Link>
          <Link prefetch={false} href="/chse-odisha-plus-2/" className="rounded-full border border-[#e2e8f0] bg-white px-2.5 py-1 text-xs font-medium text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]">
            CHSE Odisha +2
          </Link>
        </div>

        <div className="border-t border-[#f1f5f9] pt-3">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
            Featured Dedicated Board Profiles ({indexableBoardProfiles.length} of {DEDICATED_BOARD_PROFILES.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {indexableBoardProfiles.map((bp) => (
              <Fragment key={bp.slug}>
                <Link
                  prefetch={false}
                  href={`/boards/${bp.slug}/`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-[#f8fafc] py-1 pl-1.5 pr-2.5 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
                >
                  <BoardLogo id={bp.slug} name={bp.shortName} size="xs" className="!h-6 !w-6" />
                  <span>{bp.shortName} · {bp.jurisdiction}</span>
                </Link>
                {' '}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Band 8: Student Scholarships (separate from Govt Welfare Schemes) */}
      <section aria-label="Scholarship portals" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          prefetch={false}
          href="/national-scholarship-portal/"
          className="card-editorial-hover flex h-full items-start gap-3.5 p-4"
        >
          <ScholarshipLogo id="nsp" name="National Scholarship Portal" size="md" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#0369a1]">
              Central Government · {nspData.schemes.length} Schemes
            </div>
            <div className="mt-0.5 text-sm font-semibold text-[#0f172a] sm:text-[15px]">
              National Scholarship Portal (NSP): OTR, CSSS &amp; PFMS ({currentYear})
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-[#475569]">
              Verified guide for 14-digit OTR, PM-USP CSSS, AICTE Pragati/Saksham, NMMS, UGC Ishan Uday &amp; FaceAuth.
            </p>
            <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#c2410c]">
              <span>Open NSP Guide</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </div>
          </div>
        </Link>

        <Link
          prefetch={false}
          href="/ossp-odisha-scholarship-portal/"
          className="card-editorial-hover flex h-full items-start gap-3.5 p-4"
        >
          <ScholarshipLogo id="ossp" name="Odisha State Scholarship Portal" size="md" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">
              Odisha State Portal · {osspData.schemes.length} Schemes
            </div>
            <div className="mt-0.5 text-sm font-semibold text-[#0f172a] sm:text-[15px]">
              OSSP Odisha: e-Medhabruti, Post-Matric &amp; Status ({currentYear})
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-[#475569]">
              Eligibility finder for e-Medhabruti, Gopabandhu GSSY, Nirman Shramik, Green Passage &amp; Krishi Vidya Nidhi.
            </p>
            <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#c2410c]">
              <span>Open OSSP Guide</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </div>
          </div>
        </Link>
      </section>

      {/* Band 8B: Dedicated Government Welfare & DBT Schemes Section */}
      <section aria-labelledby="home-schemes-heading" className="card-editorial space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="home-schemes-heading" className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
              Government Welfare &amp; DBT Schemes ({currentYear})
            </h2>
            <p className="text-xs text-[#475569]">
              Dedicated pillar guides for All-India &amp; Odisha citizen DBT schemes — separate from student scholarships
            </p>
          </div>
          <Link
            prefetch={false}
            href="/schemes/"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#c2410c] hover:underline"
          >
            <span>View All Schemes</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            prefetch={false}
            href="/subhadra-yojana-odisha/"
            className="card-editorial-hover flex h-full items-start gap-3.5 border-[#fed7aa] bg-gradient-to-br from-[#fffbf5] to-[#fff7ed] p-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/schemes/subhadra-yojana-logo.png"
              alt="Subhadra Yojana Odisha official logo"
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
              className="h-12 w-12 shrink-0 rounded-full border border-[#f59e0b]/50 bg-white object-cover p-0.5 shadow-xs"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#9a3412]">
                Odisha Welfare · ₹50,000 DBT
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#0f172a] sm:text-[15px]">
                Subhadra Yojana Odisha: Status, List &amp; 6th Installment
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-[#475569]">
                Check beneficiary list, e-KYC, NPCI DBT fix, eligibility checker &amp; helpline 14678 guide.
              </p>
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#9a3412]">
                <span>Open Subhadra Guide</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>

          <Link
            prefetch={false}
            href="/cm-kisan-odisha/"
            className="card-editorial-hover flex h-full items-start gap-3.5 border-[#bbf7d0] bg-gradient-to-br from-[#f7fcf5] to-[#f0fdf4] p-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/schemes/cm-kisan-logo.png"
              alt="CM-KISAN Odisha official logo"
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
              className="h-12 w-12 shrink-0 rounded-full border border-[#16a34a]/40 bg-white object-cover p-0.5 shadow-xs"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">
                Odisha Farmers · Formerly KALIA
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#0f172a] sm:text-[15px]">
                CM-KISAN Odisha: Status, List &amp; ₹4,000 / ₹12,500
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-[#475569]">
                Akshaya Tritiya &amp; Nuakhai payouts, e-KYC, Bhulekh fix, PM-KISAN combo &amp; Krushi Vidya Nidhi.
              </p>
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#15803d]">
                <span>Open CM-KISAN Guide</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section aria-labelledby="home-regional-heading" className="card-editorial space-y-5 p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]">
              <MapPinIcon className="h-4 w-4" />
            </span>
            <div>
              <h2 id="home-regional-heading" className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
                Odisha State &amp; City Directories
              </h2>
              <p className="text-xs text-[#475569]">
                Our verified college directory currently specializes in Odisha campuses — clearly labeled while pan-India coverage expands
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/colleges/odisha/"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#c2410c] hover:underline"
          >
            <span>Odisha Hub</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="space-y-4">
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.3px] text-[#475569]">
                <MapPinIcon className="h-3.5 w-3.5 text-[#c2410c]" />
                <span>Major Odisha Education Cities</span>
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {cityHubs.map((hub) => (
                  <Fragment key={hub.slug}>
                    <Link
                      prefetch={false}
                      href={`/${hub.slug}/`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-white hover:text-[#c2410c]"
                    >
                      <span className="truncate">{hub.label.replace('Colleges in ', '')}</span>
                      <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#64748b]" />
                    </Link>
                    {' '}
                  </Fragment>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.3px] text-[#475569]">
                <LayersIcon className="h-3.5 w-3.5 text-[#0369a1]" />
                <span>Course-Wise Directories (Odisha)</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {courseWisePages.map((cw) => (
                  <Fragment key={cw.slug}>
                    <Link
                      prefetch={false}
                      href={`/${cw.slug}/`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
                    >
                      <span>
                        {cw.slug === 'polytechnic-colleges-in-odisha'
                          ? 'Polytechnic & Diploma'
                          : cw.label.replace(' Colleges in Odisha', '')}
                      </span>
                      <span className="num-mono text-[10px] text-[#64748b]">{cw.rankedRefs.length}</span>
                    </Link>
                    {' '}
                  </Fragment>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.3px] text-[#475569]">
                <CompassIcon className="h-3.5 w-3.5 text-[#15803d]" />
                <span>Stream &amp; Ownership Hubs</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {streamHubs.map((hub) => (
                  <Fragment key={hub.slug}>
                    <Link
                      prefetch={false}
                      href={`/${hub.slug}/`}
                      className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
                    >
                      {hub.label}
                    </Link>
                    {' '}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.3px] text-[#475569]">
                <TrophyIcon className="h-3.5 w-3.5 text-[#c2410c]" />
                <span>Top College Lists &amp; Rankings (Odisha)</span>
              </h3>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {topLists.map((list) => (
                  <Fragment key={list.slug}>
                    <Link
                      prefetch={false}
                      href={`/${list.slug}/`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-medium text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-white hover:text-[#c2410c]"
                    >
                      <span className="truncate">{list.label}</span>
                      <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#64748b]" />
                    </Link>
                    {' '}
                  </Fragment>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.3px] text-[#475569]">
                <FileCheckIcon className="h-3.5 w-3.5 text-[#c2410c]" />
                <span>Counselling Guides &amp; State Exam Hubs</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {pillarGuides.map((g) => (
                  <Fragment key={g.slug}>
                    <Link
                      prefetch={false}
                      href={`/${g.slug}/`}
                      className="rounded-full border border-[#ffcab8] bg-[#fff3ee]/70 px-3 py-1 text-xs font-medium text-[#9a3412] transition hover:bg-[#fff3ee]"
                    >
                      {g.label}
                    </Link>
                    {' '}
                  </Fragment>
                ))}
                {visibleExamHubs.map((hub) => {
                  const examSlugMatch = hub.fullSlug.match(/^\/exams\/([^/]+)\//);
                  const examSlug = examSlugMatch?.[1];
                  return (
                    <Fragment key={hub.slug}>
                      <Link
                        prefetch={false}
                        href={hub.fullSlug}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white py-1 pl-1.5 pr-2.5 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:text-[#c2410c]"
                      >
                        {examSlug && (
                          <ExamLogo slug={examSlug} name={smartTitle(hub.primaryKeyword)} size="xs" className="!h-6 !w-6" />
                        )}
                        <span>{smartTitle(hub.primaryKeyword)}</span>
                      </Link>
                      {' '}
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#f1f5f9] pt-3">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
            Focused Admission Lists
          </div>
          <div className="flex flex-wrap gap-1.5">
            {longtailAndFocused.map((item) => (
              <Fragment key={item.slug}>
                <Link
                  prefetch={false}
                  href={`/${item.slug}/`}
                  className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
                >
                  {item.label}
                </Link>
                {' '}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Band 9: Trust Strip + Visible 5-Q FAQ */}
      <section aria-labelledby="home-trust-heading" className="card-editorial p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="home-trust-heading" className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
              Why Students Use {SITE_NAME}
            </h2>
            <p className="mt-0.5 text-xs text-[#475569]">
              Built for clear, fast research — without lead-generation popups or clutter
            </p>
          </div>
          <Link
            prefetch={false}
            href="/editorial-policy-and-data-sources/"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#c2410c] hover:underline"
          >
            <span>Editorial Policy &amp; Sources</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]">
              <CheckCircleIcon className="h-4 w-4" />
            </div>
            <h3 className="mt-2.5 text-sm font-semibold text-[#0f172a]">Verified Official Portals</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Direct links to NTA, JoSAA, CBSE, CHSE, state boards, NSP, OSSP, and official college websites.
            </p>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]">
              <ShieldCheckIcon className="h-4 w-4" />
            </div>
            <h3 className="mt-2.5 text-sm font-semibold text-[#0f172a]">No Login / No Spam Calls</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Run calculators, save colleges, and compare options locally with zero OTP walls or phone prompts.
            </p>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]">
              <ScaleIcon className="h-4 w-4" />
            </div>
            <h3 className="mt-2.5 text-sm font-semibold text-[#0f172a]">Zero Sponsored Rankings</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              NIRF 2025 rankings, fees, and placement metrics appear straight from verified disclosures.
            </p>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#475569]">
              <BuildingIcon className="h-4 w-4" />
            </div>
            <h3 className="mt-2.5 text-sm font-semibold text-[#0f172a]">Fast Static Platform</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Clean static pages engineered for mobile speed with zero display ads or auto-playing widgets.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-faq-heading" className="card-editorial p-4 sm:p-5">
        <h2 id="home-faq-heading" className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
          Frequently Asked Questions
        </h2>
        <div className="mt-3 divide-y divide-[#f1f5f9]">
          {HOME_FAQS.map((faq) => (
            <details key={faq.question} className="group py-3 first:pt-1 last:pb-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[#0f172a] hover:text-[#c2410c] [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDownIcon className="h-4 w-4 shrink-0 text-[#475569] transition group-open:rotate-180" />
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-[13px]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
