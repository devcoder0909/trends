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
import { buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { smartTitle } from '@/lib/seo/seo-core';
import { buildWebsiteSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { CourseNavChips } from '@/components/CourseNavChips';
import { CollegeCard } from '@/components/CollegeCard';
import { HorizontalCarousel } from '@/components/HorizontalCarousel';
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
  TrendingUpIcon,
  TrophyIcon,
} from '@/components/Icons';

export function generateMetadata(): Metadata {
  const { academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `Odisha College Directory: Fees, Cutoffs & NIRF (${academicSession})`,
      `Odisha College Directory (${academicSession}) - Fees & NIRF`,
    ],
    description: `Compare 79 Odisha colleges for ${academicSession} by verified fees, NIRF ranks, entrance exams, and official portals across OJEE, JEE Main, NEET-UG, and SAMS +3.`,
    pathname: '/',
  });
}

function renderStreamIcon(slug: string) {
  if (slug.includes('engineering') || slug.includes('btech') || slug.includes('diploma')) {
    return <CpuIcon className="h-4 w-4 text-[#ff5522]" />;
  }
  if (slug.includes('mba') || slug.includes('bba') || slug.includes('management')) {
    return <BriefcaseIcon className="h-4 w-4 text-[#ff5522]" />;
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
  const [colleges, unifiedPages, cbsePages, boardPillars, examHubs, interactiveTools, comparisonPages, rankedSlugsMap] =
    await Promise.all([
      getCompactColleges(),
      getUnifiedFlatPages(),
      getUnifiedCbsePages(),
      getUnifiedBoardPillars(),
      getEntranceExamHubs(),
      getInteractiveTools(),
      getComparisonPages(),
      getRankedSlugsByCourseMap(),
    ]);

  const courseNavItems = buildCourseNavItems(colleges, {
    activeKey: 'all',
    rankedSlugsByCourse: rankedSlugsMap,
  });

  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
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
      <section className="card-editorial p-4 text-[#0f172a] sm:p-6">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="chip-scroll mb-3 text-xs font-semibold">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
                <CheckCircleIcon className="h-3.5 w-3.5" />
                <span>
                  <span className="num-mono">{colleges.length}</span> Verified Institutions
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#ff5522]">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>
                  Session <span className="num-mono">{academicSession}</span>
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[#475569]">
                Updated <span className="num-mono ml-1">{lastUpdatedDisplay}</span>
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-[32px] sm:leading-[1.15]">
              Odisha College Directory: Compare Fees, Cutoffs &amp; Exams (<span className="num-mono">{academicSession}</span>)
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
              Compare Odisha&apos;s verified engineering, medical, diploma, law, pharmacy, MBA, MCA, BCA, and autonomous colleges across
              JoSAA, OJEE, NEET-UG, CLAT, and SAMS Odisha portals.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Link
                href="/colleges-bhubaneswar/"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#ff5522] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#e04416]"
              >
                <AwardIcon className="h-3.5 w-3.5" />
                <span>Bhubaneswar Rankings (12 Courses)</span>
              </Link>
              {' '}
              <Link
                href="/colleges-odisha/"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
              >
                <BuildingIcon className="h-3.5 w-3.5 text-[#64748b]" />
                <span>Browse All {colleges.length} Odisha Colleges</span>
              </Link>
              {' '}
              <Link
                href="/top-10-colleges-in-odisha/"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
              >
                <TrophyIcon className="h-3.5 w-3.5 text-[#ff5522]" />
                <span>Top 10 Colleges {currentYear}</span>
              </Link>
              {' '}
              <Link
                href="/top-diploma-colleges-in-odisha/"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
              >
                <CpuIcon className="h-3.5 w-3.5 text-[#64748b]" />
                <span>Diploma &amp; Polytechnic</span>
              </Link>
              {' '}
              <Link
                href="/compare/"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
              >
                <ScaleIcon className="h-3.5 w-3.5 text-[#64748b]" />
                <span>Compare Colleges</span>
              </Link>
              {' '}
              <Link
                href="/boards/"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
              >
                <BookOpenIcon className="h-3.5 w-3.5 text-[#64748b]" />
                <span>CBSE &amp; CHSE Boards</span>
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 sm:p-5 lg:col-span-4">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
              <span>Live Verified Index</span>
              <span className="num-mono text-[#0f172a]">{academicSession}</span>
            </div>
            <div className="mt-3 space-y-2.5 divide-y divide-[#e2e8f0]">
              <div className="flex items-center justify-between pb-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                  <LandmarkIcon className="h-3.5 w-3.5 text-[#15803d]" />
                  <span>Govt &amp; State Leaders</span>
                </span>
                <span className="num-mono text-xs font-semibold text-[#15803d] sm:text-sm">NIRF &amp; Govt Ranked</span>
              </div>
              <div className="flex items-center justify-between pb-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                  <TrendingUpIcon className="h-3.5 w-3.5 text-[#ff5522]" />
                  <span>Highest ROI Benchmarked</span>
                </span>
                <span className="num-mono text-xs font-semibold text-[#0f172a] sm:text-sm">OUTR 215%+ ROI</span>
              </div>
              <div className="flex items-center justify-between pb-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                  <LayersIcon className="h-3.5 w-3.5 text-[#0369a1]" />
                  <span>Bhubaneswar Course Feeds</span>
                </span>
                <span className="num-mono text-xs font-semibold text-[#0f172a] sm:text-sm">12 Streams</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                  <AwardIcon className="h-3.5 w-3.5 text-[#ff5522]" />
                  <span>Scholarships &amp; Waivers</span>
                </span>
                <Link
                  href="/ossp-odisha-scholarship-portal/"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#ff5522] hover:underline"
                >
                  <span>OSSP + NSP</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course & Stream Quick Pills */}
      <CourseNavChips items={courseNavItems} ariaLabel="Browse Odisha colleges by stream or course" />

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
              <Link
                href={`/${hub.slug}/`}
                className="card-editorial-hover flex h-full w-full items-start gap-2.5 p-3"
              >
                <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] bg-[#f8fafc]">
                  {renderStreamIcon(hub.slug)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-[#0f172a] sm:text-[13px]">{hub.label}</div>
                  <div className="mt-0.5 truncate text-[11px] text-[#64748b]">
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
                <Link
                  href={`/${cw.slug}/`}
                  className="card-editorial-hover flex h-full w-full flex-col justify-between p-3"
                >
                  <div className="flex items-center gap-2">
                    <GraduationCapIcon className="h-4 w-4 shrink-0 text-[#ff5522]" />
                    <span className="truncate text-xs font-semibold text-[#0f172a] sm:text-[13px]">
                      {cw.slug === 'polytechnic-colleges-in-odisha'
                        ? 'Polytechnic & Diploma'
                        : cw.label.replace(' Colleges in Odisha', '')}
                    </span>
                  </div>
                  <div className="num-mono mt-2 inline-flex items-center justify-between text-[11px] font-semibold text-[#ff5522]">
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

          <div className="flex flex-nowrap gap-2.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-7 lg:overflow-visible">
            {cityHubs.map((hub) => (
              <div key={hub.slug} className="flex min-w-[125px] shrink-0 lg:min-w-0">
                <Link
                  href={`/${hub.slug}/`}
                  className="card-editorial-hover flex h-full w-full items-center justify-between gap-2 px-3 py-2.5"
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#ff5522]" />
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
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
              <FilterIcon className="h-3 w-3 text-[#ff5522]" />
              <span>Focused Lists:</span>
            </span>
            <div className="chip-scroll flex-1 pb-0.5">
              {longtailAndFocused.map((item) => (
                <span key={item.slug} className="inline-flex shrink-0">
                  <Link
                    href={`/${item.slug}/`}
                    className="shrink-0 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#ff5522]"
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
            <Link
              href={guide.href}
              className="card-editorial-hover flex h-full w-full flex-col justify-between p-3.5"
            >
              <div>
                <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#ff5522]">
                  <FileCheckIcon className="h-3 w-3" />
                  <span>{guide.badgeLabel}</span>
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-semibold leading-snug text-[#0f172a] sm:text-sm">
                  {guide.h1}
                </div>
              </div>
              <div className="mt-2.5 inline-flex items-center gap-1 border-t border-dashed border-[#f1f5f9] pt-2 text-xs font-semibold text-[#ff5522]">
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
                <Link
                  href={`/${list.slug}/`}
                  className="card-editorial-hover flex h-full w-full items-center justify-between gap-2 bg-[#f8fafc] px-3 py-2.5 text-xs font-semibold text-[#0f172a] hover:bg-white hover:text-[#ff5522]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <TrophyIcon className="h-3.5 w-3.5 shrink-0 text-[#ff5522]" />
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
            actionLabel="View All"
            scrollStep={260}
          >
            {comparisonPages.map((cmp) => (
              <div key={cmp.slug} className="flex w-[235px] shrink-0 snap-start">
                <Link
                  href={cmp.fullSlug}
                  className="card-editorial-hover flex h-full w-full flex-col justify-between bg-[#f8fafc] p-3 hover:bg-white"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#ff5522]">
                    <ScaleIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{smartTitle(cmp.primaryKeyword)}</span>
                  </div>
                  <div className="mt-1 truncate text-[11px] text-[#64748b]">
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
              <Link
                href={`/${item.slug}/`}
                className="card-editorial-hover flex h-full w-full flex-col justify-between p-3"
              >
                <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#ff5522]">
                  <BookOpenIcon className="h-3 w-3" />
                  <span>{item.classLevel}</span>
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-semibold text-[#0f172a]">{item.label}</div>
              </Link>
            </div>
          ))}
          {boardPillars.map((bp) => (
            <div key={bp.slug} className="flex w-[230px] shrink-0 snap-start">
              <Link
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
          <Link
            href="/cbse-board/"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#ff5522] hover:underline"
          >
            <span>CBSE Hub</span>
            <ChevronRightIcon className="h-3 w-3" />
          </Link>
          {' '}
          <Link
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
                <Link
                  href={`/${sub.slug}/`}
                  className="shrink-0 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-xs font-medium text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#ff5522]"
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
                <Link
                  href={exam.fullSlug}
                  className="card-editorial-hover flex h-full w-full flex-col justify-between p-3"
                >
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#ff5522]">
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
                <Link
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
          <Link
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
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#ff5522]">
                <span>Open OSSP Guide</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>

          <Link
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
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#ff5522]">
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
