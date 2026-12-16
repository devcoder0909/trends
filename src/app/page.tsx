import Link from 'next/link';
import type { Metadata } from 'next';
import { getCompactColleges } from '@/lib/data/colleges';
import { buildCourseNavItems } from '@/lib/data/course-nav';
import { getRankedSlugsByCourseMap } from '@/lib/seo/programmatic-taxonomy';
import { HUB_DEFINITIONS } from '@/lib/seo/hubs';
import { getUnifiedCbsePages } from '@/lib/seo/cbse';
import {
  getEntranceExamHubs,
  getInteractiveTools,
  getUnifiedBoardPillars,
} from '@/lib/seo/expansion';
import { getComparisonPages, getUnifiedFlatPages } from '@/lib/seo/pillars';
import { getAllNews } from '@/lib/news';
import { buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { smartTitle } from '@/lib/seo/seo-core';
import { buildWebsiteSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { CourseNavChips } from '@/components/CourseNavChips';
import { CollegeCard } from '@/components/CollegeCard';
import { HorizontalCarousel } from '@/components/HorizontalCarousel';
import { LatestNewsStrip } from '@/components/LatestNewsStrip';
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  BriefcaseIcon,
  BuildingIcon,
  CalculatorIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  CodeIcon,
  CompassIcon,
  CpuIcon,
  FileCheckIcon,
  FilterIcon,
  FlaskIcon,
  GraduationCapIcon,
  LandmarkIcon,
  LayersIcon,
  MapPinIcon,
  ScaleIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  TrophyIcon,
} from '@/components/Icons';

export function generateMetadata(): Metadata {
  const { academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `India College & Exam Hub: Colleges, CBSE & Exams ${academicSession}`,
      `India College & Exam Hub (${academicSession}) - Fees & Exams`,
    ],
    description: `Explore All-India entrance exams (JEE Main, NEET UG, CUET, GATE, CLAT), CBSE & CHSE boards, education news, scholarships, and 79 verified Odisha colleges for ${academicSession}.`,
    pathname: '/',
  });
}

function renderStreamIcon(slug: string) {
  if (slug.includes('engineering') || slug.includes('btech') || slug.includes('diploma')) {
    return <CpuIcon className="h-4 w-4 text-[#f35514]" />;
  }
  if (slug.includes('mba') || slug.includes('bba') || slug.includes('management')) {
    return <BriefcaseIcon className="h-4 w-4 text-[#f35514]" />;
  }
  if (slug.includes('medical') || slug.includes('pharmacy') || slug.includes('nursing')) {
    return <StethoscopeIcon className="h-4 w-4 text-[#15803d]" />;
  }
  if (slug.includes('bca') || slug.includes('mca')) {
    return <CodeIcon className="h-4 w-4 text-[#0369a1]" />;
  }
  if (slug.includes('bsc') || slug.includes('msc') || slug.includes('science')) {
    return <FlaskIcon className="h-4 w-4 text-[#0369a1]" />;
  }
  if (slug.includes('law')) {
    return <ScaleIcon className="h-4 w-4 text-[#475569]" />;
  }
  if (slug.includes('government') || slug.includes('autonomous') || slug.includes('universities')) {
    return <LandmarkIcon className="h-4 w-4 text-[#15803d]" />;
  }
  return <BuildingIcon className="h-4 w-4 text-[#475569]" />;
}

export default async function HomePage() {
  const [colleges, unifiedPages, cbsePages, boardPillars, examHubs, interactiveTools, comparisonPages, rankedSlugsMap, allNews] =
    await Promise.all([
      getCompactColleges(),
      getUnifiedFlatPages(),
      getUnifiedCbsePages(),
      getUnifiedBoardPillars(),
      getEntranceExamHubs(),
      getInteractiveTools(),
      getComparisonPages(),
      getRankedSlugsByCourseMap(),
      getAllNews(),
    ]);
  const latestNews = allNews.slice(0, 4);

  const courseNavItems = buildCourseNavItems(colleges, {
    activeKey: 'all',
    rankedSlugsByCourse: rankedSlugsMap,
  });

  const { currentYear, academicSession } = getSeoYear();
  const featuredColleges = colleges.filter((c) => c.isFlagship).slice(0, 12);
  const streamHubs = HUB_DEFINITIONS.filter((h) => h.kind === 'stream' || h.kind === 'institution' || h.kind === 'ownership');
  const cityHubs = unifiedPages.filter((p) => p.kind === 'city-hub' || p.hubDefinition?.kind === 'city');
  const pillarGuides = unifiedPages.filter((p) => p.kind === 'pillar-guide');
  const topLists = unifiedPages.filter((p) => p.kind === 'top-list');
  const courseWisePages = unifiedPages
    .filter((p) => p.kind === 'course-wise' && p.slug !== 'top-diploma-colleges-in-odisha')
    .slice(0, 10);

  const pillarGuideCards = [
    ...pillarGuides.map((g) => ({
      slug: g.slug,
      href: `/${g.slug}/`,
      badgeLabel: g.badgeLabel,
      h1: g.h1,
    })),
    {
      slug: 'national-scholarship-portal',
      href: '/national-scholarship-portal/',
      badgeLabel: 'Central Scholarship Guide',
      h1: `National Scholarship Portal (${currentYear}): 14-Digit OTR, CSSS & PFMS`,
    },
  ].slice(0, 6);

  const longtailAndFocused = unifiedPages.filter(
    (p) => p.kind === 'longtail-directory' || p.kind === 'keyword-directory',
  );
  const cbseMainAndFunnels = cbsePages.filter((c) => c.kind === 'cbse-pillar' || c.kind === 'cbse-funnel');
  const cbseSubjects = cbsePages.filter((c) => c.kind === 'cbse-subject');

  return (
    <div className="space-y-5">
      <JsonLd schemas={[buildWebsiteSchema(SITE_URL, SITE_NAME)]} />

      {/* Hero Section */}
      <section className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white via-orange-50/40 to-slate-50 p-4 text-[#0f172a] shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-6">
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="chip-scroll mb-3 text-xs font-semibold">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
                <CheckCircleIcon className="h-3.5 w-3.5" />
                <span>
                  <span className="num-mono">{colleges.length}</span> Verified Institutions
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#f35514]">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>
                  Session <span className="num-mono">{academicSession}</span>
                </span>
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-[32px] sm:leading-[1.15]">
              Top Colleges in Odisha <span className="num-mono">{academicSession}</span>: Fees, Cutoffs, Admissions &amp; Rankings
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
              Compare Odisha&apos;s verified engineering, medical, diploma, law, pharmacy, MBA, MCA, BCA, and autonomous colleges across
              JoSAA, OJEE, NEET-UG, CLAT, and SAMS Odisha portals.
            </p>

            <div className="mt-4 flex flex-col gap-2.5 md:flex-row md:flex-wrap md:items-center md:gap-2">
              <Link prefetch={false}
                href="/colleges-odisha/"
                className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#f35514] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#9a3412] md:w-auto md:py-2"
              >
                <span>{`Explore All ${colleges.length} Odisha Colleges →`}</span>
              </Link>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:contents">
                <Link prefetch={false}
                  href="/colleges-bhubaneswar/"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-orange-50/50 hover:text-orange-600 md:min-h-0"
                >
                  <AwardIcon className="h-3.5 w-3.5 shrink-0 text-[#f35514]" />
                  <span className="truncate">Bhubaneswar Rankings</span>
                </Link>
                <Link prefetch={false}
                  href="/top-10-colleges-in-odisha/"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-orange-50/50 hover:text-orange-600 md:min-h-0"
                >
                  <TrophyIcon className="h-3.5 w-3.5 shrink-0 text-[#f35514]" />
                  <span className="truncate">{`Top 10 Colleges ${currentYear}`}</span>
                </Link>
                <Link prefetch={false}
                  href="/top-diploma-colleges-in-odisha/"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-orange-50/50 hover:text-orange-600 md:min-h-0"
                >
                  <CpuIcon className="h-3.5 w-3.5 shrink-0 text-[#475569]" />
                  <span className="truncate">Diploma &amp; Polytechnic</span>
                </Link>
                <Link prefetch={false}
                  href="/compare/"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-orange-50/50 hover:text-orange-600 md:min-h-0"
                >
                  <ScaleIcon className="h-3.5 w-3.5 shrink-0 text-[#475569]" />
                  <span className="truncate">Compare Colleges</span>
                </Link>
                <Link prefetch={false}
                  href="/exams/"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-orange-50/50 hover:text-orange-600 md:min-h-0"
                >
                  <BookOpenIcon className="h-3.5 w-3.5 shrink-0 text-[#f35514]" />
                  <span className="truncate">All-India Exams</span>
                </Link>
                <Link prefetch={false}
                  href="/tools/marks-percentile-estimator/"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-orange-50/50 hover:text-orange-600 md:min-h-0"
                >
                  <CalculatorIcon className="h-3.5 w-3.5 shrink-0 text-[#0369a1]" />
                  <span className="truncate">Percentile Estimator</span>
                </Link>
                <Link prefetch={false}
                  href="/boards/"
                  className="col-span-2 inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-orange-50/50 hover:text-orange-600 sm:col-span-1 md:min-h-0"
                >
                  <BookOpenIcon className="h-3.5 w-3.5 shrink-0 text-[#475569]" />
                  <span className="truncate">CBSE &amp; CHSE Boards</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] sm:p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
              <span>Live Verified Index</span>
              <span className="num-mono rounded-full bg-orange-50 px-2 py-0.5 text-[#f35514]">{academicSession}</span>
            </div>

            <div className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
              <div className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition hover:bg-orange-50/60 hover:text-orange-600">
                <span className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-[#475569] group-hover:text-orange-600">
                  <CompassIcon className="h-3.5 w-3.5 shrink-0 text-[#f35514]" />
                  <span className="truncate">Counselling Portals</span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0f172a]">
                  <Link prefetch={false} href="/ojee-counselling-odisha/" className="text-[#f35514] hover:text-orange-600 hover:underline">
                    OJEE
                  </Link>
                  <span className="text-slate-300">·</span>
                  <Link prefetch={false} href="/sams-odisha-plus-3-admission/" className="text-[#f35514] hover:text-orange-600 hover:underline">
                    SAMS +3
                  </Link>
                  <span className="text-slate-300">·</span>
                  <Link prefetch={false} href="/odisha-btech-cutoff-jee-main/" className="text-[#f35514] hover:text-orange-600 hover:underline">
                    JoSAA
                  </Link>
                </span>
              </div>

              <Link prefetch={false}
                href="/top-10-colleges-in-odisha/"
                className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition hover:bg-orange-50/60 hover:text-orange-600"
              >
                <span className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-[#475569] group-hover:text-orange-600">
                  <LandmarkIcon className="h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                  <span className="truncate">NIRF 2025 Ranked Colleges</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#15803d] group-hover:text-orange-600">
                  <span>Top List</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </span>
              </Link>

              <div className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition hover:bg-orange-50/60 hover:text-orange-600">
                <span className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-[#475569] group-hover:text-orange-600">
                  <BookOpenIcon className="h-3.5 w-3.5 shrink-0 text-[#0369a1]" />
                  <span className="truncate">Board Hubs</span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-xs font-semibold">
                  <Link prefetch={false} href="/cbse-board/" className="text-[#f35514] hover:text-orange-600 hover:underline">
                    CBSE
                  </Link>
                  <span className="text-slate-300">&amp;</span>
                  <Link prefetch={false} href="/chse-board/" className="text-[#f35514] hover:text-orange-600 hover:underline">
                    CHSE
                  </Link>
                </span>
              </div>

              <div className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition hover:bg-orange-50/60 hover:text-orange-600">
                <span className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-[#475569] group-hover:text-orange-600">
                  <AwardIcon className="h-3.5 w-3.5 shrink-0 text-[#f35514]" />
                  <span className="truncate">Scholarships</span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-xs font-semibold">
                  <Link prefetch={false} href="/ossp-odisha-scholarship-portal/" className="text-[#f35514] hover:text-orange-600 hover:underline">
                    OSSP
                  </Link>
                  <span className="text-slate-300">+</span>
                  <Link prefetch={false} href="/national-scholarship-portal/" className="text-[#f35514] hover:text-orange-600 hover:underline">
                    NSP
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course & Stream Quick Pills */}
      <CourseNavChips items={courseNavItems} ariaLabel="Browse Odisha colleges by stream or course" />

      {/* Latest News & Exam Alerts Strip */}
      <LatestNewsStrip
        posts={latestNews}
        heading="Latest News & Exam Alerts"
        subheading="Verified CHSE Odisha, CBSE 2027, entrance exam & scholarship updates"
      />

      {/* Featured Verified Colleges — Horizontal Scroll Showcase */}
      <HorizontalCarousel
        ariaLabel="Featured verified Odisha colleges"
        title={
          <>
            Featured Verified Odisha Colleges (<span className="num-mono">{academicSession}</span>)
          </>
        }
        subtitle="Swipe flagship NIRF-ranked, INI, state government & top private campuses"
        icon={<AwardIcon className="h-4 w-4" />}
        iconTone="brand"
        actionHref="/colleges/odisha/"
        actionLabel={`Browse All ${colleges.length}`}
        scrollStep={340}
      >
        {featuredColleges.map((college) => (
          <div key={college.slug} className="w-[295px] shrink-0 snap-start sm:w-[325px]">
            <CollegeCard college={college} />
          </div>
        ))}
      </HorizontalCarousel>

      {/* Compact Streams, Courses & Cities Discovery Card */}
      <section aria-label="Discover colleges by stream, course, and city" className="card-editorial space-y-5 p-4 sm:p-5">
        <HorizontalCarousel
          embedded
          ariaLabel="Browse by stream and institution category"
          title="Browse Odisha Colleges by Stream & Category"
          icon={<CompassIcon className="h-4 w-4" />}
          iconTone="brand"
          actionHref="/colleges/"
          actionLabel="All India Directory"
          scrollStep={280}
        >
          {streamHubs.map((hub) => (
            <div key={hub.slug} className="flex w-[215px] shrink-0 snap-start sm:w-[235px]">
              <Link prefetch={false}
                href={`/${hub.slug}/`}
                className="card-editorial-hover flex h-full w-full items-start gap-2.5 p-3"
              >
                <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] bg-[#f8fafc]">
                  {renderStreamIcon(hub.slug)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-[#0f172a] sm:text-[13px]">{hub.label}</div>
                  <div className="mt-0.5 truncate text-[11px] text-[#475569]">
                    {hub.defaultExams.slice(0, 3).join(', ')}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </HorizontalCarousel>

        <div className="border-t border-[#f1f5f9] pt-4">
          <HorizontalCarousel
            embedded
            ariaLabel="Course-wise directories"
            title="Course-Wise Odisha Directories"
            icon={<LayersIcon className="h-4 w-4" />}
            iconTone="sky"
            scrollStep={260}
          >
            {courseWisePages.map((cw) => (
              <div key={cw.slug} className="flex w-[185px] shrink-0 snap-start sm:w-[200px]">
                <Link prefetch={false}
                  href={`/${cw.slug}/`}
                  className="card-editorial-hover flex h-full w-full flex-col justify-between p-3"
                >
                  <div className="flex items-center gap-2">
                    <GraduationCapIcon className="h-4 w-4 shrink-0 text-[#f35514]" />
                    <span className="truncate text-xs font-semibold text-[#0f172a] sm:text-[13px]">
                      {cw.slug === 'polytechnic-colleges-in-odisha'
                        ? 'Polytechnic & Diploma'
                        : cw.label.replace(' Colleges in Odisha', '')}
                    </span>
                  </div>
                  <div className="num-mono mt-2 inline-flex items-center justify-between text-[11px] font-semibold text-[#f35514]">
                    <span>{cw.rankedRefs.length} colleges</span>
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </div>
            ))}
          </HorizontalCarousel>
        </div>

        <div className="space-y-3 border-t border-[#f1f5f9] pt-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]">
              <MapPinIcon className="h-3.5 w-3.5" />
            </span>
            <h2 className="text-sm font-semibold text-[#0f172a] sm:text-base">Major Education Hubs in Odisha</h2>
          </div>

          <div
            data-hscroll="true"
            className="flex flex-nowrap gap-2.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-7 lg:overflow-visible"
          >
            {cityHubs.map((hub) => (
              <div key={hub.slug} className="flex min-w-[125px] shrink-0 lg:min-w-0">
                <Link prefetch={false}
                  href={`/${hub.slug}/`}
                  className="card-editorial-hover flex h-full w-full items-center justify-between gap-2 px-3 py-2.5"
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#f35514]" />
                    <span className="truncate text-xs font-semibold text-[#0f172a]">
                      {hub.label.replace('Colleges in ', '')}
                    </span>
                  </span>
                  <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
                </Link>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
              <FilterIcon className="h-3 w-3 text-[#f35514]" />
              <span>Focused Lists:</span>
            </span>
            <div className="chip-scroll flex-1 pb-0.5">
              {longtailAndFocused.map((item) => (
                <span key={item.slug} className="inline-flex shrink-0">
                  <Link prefetch={false}
                    href={`/${item.slug}/`}
                    className="shrink-0 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#f35514]"
                  >
                    {item.label}
                  </Link>
                  {' '}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pillar Guides, Top Rankings & Head-to-Head Comparisons */}
      <HorizontalCarousel
        ariaLabel="Counselling and scholarship pillar guides"
        title={
          <>
            Counselling, Cutoff &amp; Scholarship Pillar Guides (<span className="num-mono">{currentYear}</span>)
          </>
        }
        icon={<FileCheckIcon className="h-4 w-4" />}
        iconTone="brand"
        scrollStep={310}
      >
        {pillarGuideCards.map((guide) => (
          <div key={guide.slug} className="flex w-[275px] shrink-0 snap-start sm:w-[295px]">
            <Link prefetch={false}
              href={guide.href}
              className="card-editorial-hover flex h-full w-full flex-col justify-between p-3.5"
            >
              <div>
                <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#f35514]">
                  <FileCheckIcon className="h-3 w-3" />
                  <span>{guide.badgeLabel}</span>
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-semibold leading-snug text-[#0f172a] sm:text-sm">
                  {guide.h1}
                </div>
              </div>
              <div className="mt-2.5 inline-flex items-center gap-1 border-t border-dashed border-[#f1f5f9] pt-2 text-xs font-semibold text-[#f35514]">
                <span>Read Guide</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        ))}
      </HorizontalCarousel>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section aria-label="Top college pillar rankings" className="card-editorial p-4 sm:p-5">
          <HorizontalCarousel
            embedded
            ariaLabel="Top college lists and specialized rankings"
            title="Top College Lists & Rankings"
            icon={<TrophyIcon className="h-4 w-4" />}
            iconTone="brand"
            scrollStep={260}
          >
            {topLists.map((list) => (
              <div key={list.slug} className="flex w-[235px] shrink-0 snap-start">
                <Link prefetch={false}
                  href={`/${list.slug}/`}
                  className="card-editorial-hover flex h-full w-full items-center justify-between gap-2 bg-[#f8fafc] px-3 py-2.5 text-xs font-semibold text-[#0f172a] hover:bg-white hover:text-[#f35514]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <TrophyIcon className="h-3.5 w-3.5 shrink-0 text-[#f35514]" />
                    <span className="truncate">{list.label}</span>
                  </span>
                  <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
                </Link>
              </div>
            ))}
          </HorizontalCarousel>
        </section>

        <section aria-label="Head-to-head college comparisons" className="card-editorial p-4 sm:p-5">
          <HorizontalCarousel
            embedded
            ariaLabel="Head-to-head college comparison strips"
            title="Head-to-Head Comparisons"
            icon={<ScaleIcon className="h-4 w-4" />}
            iconTone="sky"
            actionHref="/compare/"
            actionLabel="Compare Odisha Colleges"
            scrollStep={260}
          >
            {comparisonPages.map((cmp) => (
              <div key={cmp.slug} className="flex w-[235px] shrink-0 snap-start">
                <Link prefetch={false}
                  href={cmp.fullSlug}
                  className="card-editorial-hover flex h-full w-full flex-col justify-between bg-[#f8fafc] p-3 hover:bg-white"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#f35514]">
                    <ScaleIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{smartTitle(cmp.primaryKeyword)}</span>
                  </div>
                  <div className="mt-1 truncate text-[11px] text-[#475569]">
                    {cmp.comparisonAxes.slice(0, 2).join(' · ')}
                  </div>
                </Link>
              </div>
            ))}
          </HorizontalCarousel>
        </section>
      </div>

      {/* Boards, Entrance Exams & Student Calculators */}
      <div className="card-editorial space-y-5 p-4 sm:p-5">
        <HorizontalCarousel
          embedded
          ariaLabel="CBSE and Odisha CHSE BSE board guides"
          title={
            <>
              CBSE, BSE 10th &amp; CHSE +2 Board Guides (<span className="num-mono">{academicSession}</span>)
            </>
          }
          icon={<BookOpenIcon className="h-4 w-4" />}
          iconTone="green"
          actionHref="/boards/"
          actionLabel="All Boards"
          scrollStep={260}
        >
          {cbseMainAndFunnels.map((item) => (
            <div key={item.slug} className="flex w-[230px] shrink-0 snap-start">
              <Link prefetch={false}
                href={`/${item.slug}/`}
                className="card-editorial-hover flex h-full w-full flex-col justify-between p-3"
              >
                <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#f35514]">
                  <BookOpenIcon className="h-3 w-3" />
                  <span>{item.classLevel}</span>
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-semibold text-[#0f172a]">{item.label}</div>
              </Link>
            </div>
          ))}
          {boardPillars.map((bp) => (
            <div key={bp.slug} className="flex w-[230px] shrink-0 snap-start">
              <Link prefetch={false}
                href={`/${bp.slug}/`}
                className="card-editorial-hover flex h-full w-full flex-col justify-between p-3"
              >
                <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">
                  <GraduationCapIcon className="h-3 w-3" />
                  <span>{bp.boardLevel}</span>
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-semibold text-[#0f172a]">{bp.label}</div>
              </Link>
            </div>
          ))}
        </HorizontalCarousel>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#f1f5f9] pt-3">
          <Link prefetch={false}
            href="/cbse-board/"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#f35514] hover:underline"
          >
            <span>CBSE Hub</span>
            <ChevronRightIcon className="h-3 w-3" />
          </Link>
          {' '}
          <Link prefetch={false}
            href="/chse-board/"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#15803d] hover:underline"
          >
            <span>CHSE Odisha Hub</span>
            <ChevronRightIcon className="h-3 w-3" />
          </Link>
          {' '}
          <div className="chip-scroll min-w-0 flex-1 pb-0.5">
            {cbseSubjects.map((sub) => (
              <span key={sub.slug} className="inline-flex shrink-0">
                <Link prefetch={false}
                  href={`/${sub.slug}/`}
                  className="shrink-0 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#f35514]"
                >
                  {sub.label}
                </Link>
                {' '}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-[#f1f5f9] pt-4">
          <HorizontalCarousel
            embedded
            ariaLabel="Odisha entrance exam hubs and interactive tools"
            title={
              <>
                Entrance Exam Hubs &amp; Interactive Calculators (<span className="num-mono">{currentYear}</span>)
              </>
            }
            icon={<CalculatorIcon className="h-4 w-4" />}
            iconTone="slate"
            scrollStep={260}
          >
            {examHubs.map((exam) => (
              <div key={exam.slug} className="flex w-[230px] shrink-0 snap-start">
                <Link prefetch={false}
                  href={exam.fullSlug}
                  className="card-editorial-hover flex h-full w-full flex-col justify-between p-3"
                >
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#f35514]">
                    <FileCheckIcon className="h-3 w-3" />
                    <span>Exam Hub</span>
                  </div>
                  <div className="mt-1 line-clamp-2 text-xs font-semibold text-[#0f172a]">
                    {smartTitle(exam.primaryKeyword)}
                  </div>
                </Link>
              </div>
            ))}
            {interactiveTools.map((tool) => (
              <div key={tool.slug} className="flex w-[230px] shrink-0 snap-start">
                <Link prefetch={false}
                  href={tool.fullSlug}
                  className="card-editorial-hover flex h-full w-full flex-col justify-between bg-[#f8fafc] p-3 hover:bg-white"
                >
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#0369a1]">
                    <CalculatorIcon className="h-3 w-3" />
                    <span>Calculator / Predictor</span>
                  </div>
                  <div className="mt-1 line-clamp-2 text-xs font-semibold text-[#0f172a]">
                    {smartTitle(tool.primaryKeyword)}
                  </div>
                </Link>
              </div>
            ))}
          </HorizontalCarousel>
        </div>
      </div>

      {/* National & State Scholarship Portals */}
      <section aria-label="National and State Scholarship Portals">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link prefetch={false}
            href="/ossp-odisha-scholarship-portal/"
            className="card-editorial-hover flex h-full items-start gap-3.5 p-4"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]">
              <LandmarkIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">
                Odisha State Scholarship Portal
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#0f172a] sm:text-[15px]">
                OSSP Odisha: e-Medhabruti, Post-Matric &amp; Status ({currentYear})
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-[#475569]">
                Eligibility finder for e-Medhabruti, Gopabandhu GSSY, Nirman Shramik, Green Passage &amp; Krishi Vidya Nidhi.
              </p>
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#f35514]">
                <span>Open OSSP Guide</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>

          <Link prefetch={false}
            href="/national-scholarship-portal/"
            className="card-editorial-hover flex h-full items-start gap-3.5 p-4"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]">
              <ShieldCheckIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#0369a1]">
                Central Government Portal
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#0f172a] sm:text-[15px]">
                National Scholarship Portal (NSP): OTR, CSSS &amp; PFMS ({currentYear})
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-[#475569]">
                Complete guide for 14-digit OTR, PM-USP CSSS, AICTE Pragati/Saksham, NMMS, UGC Ishan Uday &amp; FaceAuth.
              </p>
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#f35514]">
                <span>Open NSP Guide</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
