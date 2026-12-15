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
import { DirectoryClient } from '@/components/DirectoryClient';
import { ArrowRightIcon } from '@/components/Icons';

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

      <section className="rounded-lg border border-[#e2e8f0] bg-white p-5 text-[#0f172a] sm:p-6">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="chip-scroll mb-3 text-xs font-semibold">
              <span className="shrink-0 rounded bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
                <span className="num-mono">{colleges.length}</span> Verified Institutions
              </span>
              <span className="shrink-0 rounded border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#ff5522]">
                Session <span className="num-mono">{academicSession}</span>
              </span>
              <span className="shrink-0 rounded bg-[#f1f5f9] px-2.5 py-0.5 text-[#475569]">
                Updated <span className="num-mono">{lastUpdatedDisplay}</span>
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-[34px] sm:leading-[1.15]">
              Odisha College Directory: Compare Fees, Cutoffs &amp; Exams (<span className="num-mono">{academicSession}</span>)
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#475569]">
              Discover, filter, and compare Odisha&apos;s verified engineering, medical, diploma, law, pharmacy, nursing, MBA, MCA, BCA,
              and autonomous degree colleges across JoSAA, OJEE, NEET-UG, CLAT, and SAMS Odisha portals.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 pb-0.5">
              <Link
                href="/colleges-bhubaneswar/"
                className="shrink-0 rounded-lg bg-[#ff5522] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#e04416]"
              >
                Bhubaneswar Rankings (12 Courses)
              </Link>
              <Link
                href="/colleges-odisha/"
                className="shrink-0 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                Browse All {colleges.length} Odisha Colleges
              </Link>
              <Link
                href="/top-10-colleges-in-odisha/"
                className="shrink-0 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                Top 10 Colleges {currentYear}
              </Link>
              <Link
                href="/top-diploma-colleges-in-odisha/"
                className="shrink-0 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                Diploma &amp; Polytechnic
              </Link>
              <Link
                href="/compare/"
                className="shrink-0 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                Compare Colleges
              </Link>
              <Link
                href="/boards/"
                className="shrink-0 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                CBSE &amp; CHSE Boards
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-5 lg:col-span-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
              Live Verified Index · {academicSession}
            </div>
            <div className="mt-4 space-y-3 divide-y divide-[#e2e8f0]">
              <div className="flex items-baseline justify-between pb-3">
                <span className="text-xs font-medium text-[#475569]">Government &amp; State Leaders</span>
                <span className="num-mono text-sm font-medium text-[#15803d]">NIRF &amp; Govt Ranked</span>
              </div>
              <div className="flex items-baseline justify-between pb-3">
                <span className="text-xs font-medium text-[#475569]">Highest ROI Benchmarked</span>
                <span className="num-mono text-sm font-medium text-[#0f172a]">OUTR 215%+ ROI</span>
              </div>
              <div className="flex items-baseline justify-between pb-3">
                <span className="text-xs font-medium text-[#475569]">Bhubaneswar Course Feeds</span>
                <span className="num-mono text-sm font-medium text-[#0f172a]">12 Streams</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-[#475569]">Scholarships &amp; Fee Waivers</span>
                <Link href="/ossp-odisha-scholarship-portal/" className="text-xs font-semibold text-[#ff5522] hover:underline">
                  OSSP + NSP &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CourseNavChips items={courseNavItems} ariaLabel="Browse Odisha colleges by stream or course" />

      <section aria-label="Counselling and scholarship pillar guides">
        <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
          Counselling, Cutoff &amp; Scholarship Pillar Guides (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pillarGuideCards.map((guide) => (
            <Link
              key={guide.slug}
              href={guide.href}
              className="card-editorial-hover flex h-full flex-col justify-between p-4"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#ff5522]">{guide.badgeLabel}</div>
                <div className="mt-1 text-sm font-semibold leading-snug text-[#0f172a] sm:text-[15px]">{guide.h1}</div>
              </div>
              <div className="mt-2.5 inline-flex items-center gap-1 border-t border-dashed border-[#f1f5f9] pt-2 text-xs font-semibold text-[#ff5522]">
                <span>Read Guide</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Browse by stream and institution category">
        <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">Browse Odisha Colleges by Stream &amp; Category</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {streamHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}/`}
              className="card-editorial-hover flex h-full flex-col justify-between p-3.5 sm:p-4"
            >
              <div className="text-sm font-semibold text-[#0f172a] sm:text-[15px]">{hub.label}</div>
              <div className="mt-1.5 truncate text-xs text-[#64748b]">Exams: {hub.defaultExams.slice(0, 3).join(', ')}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Course-wise directories">
        <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">Course-Wise Odisha Directories</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {courseWisePages.map((cw) => (
            <Link
              key={cw.slug}
              href={`/${cw.slug}/`}
              className="card-editorial-hover flex h-full flex-col justify-between p-3.5"
            >
              <div className="text-sm font-semibold text-[#0f172a]">
                {cw.slug === 'polytechnic-colleges-in-odisha'
                  ? 'Polytechnic & Diploma'
                  : cw.label.replace(' Colleges in Odisha', '')}
              </div>
              <div className="num-mono mt-1.5 text-xs font-semibold text-[#ff5522]">
                Explore {cw.rankedRefs.length} colleges &rarr;
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Top college pillar rankings">
        <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">Top College Lists &amp; Specialized Rankings</h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {topLists.map((list) => (
            <Link
              key={list.slug}
              href={`/${list.slug}/`}
              className="card-editorial-hover flex items-center justify-between gap-2 px-4 py-3 text-xs font-semibold text-[#0f172a] hover:text-[#ff5522] sm:text-sm"
            >
              <span className="truncate">{list.label}</span>
              <span className="shrink-0 text-[#ff5522]">&rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Head-to-head college comparisons">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">Head-to-Head College Comparisons</h2>
          <Link href="/compare/" className="text-xs font-semibold text-[#ff5522] hover:underline sm:text-sm">
            View All Comparisons &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {comparisonPages.map((cmp) => (
            <Link
              key={cmp.slug}
              href={cmp.fullSlug}
              className="card-editorial-hover flex h-full flex-col justify-between p-3.5"
            >
              <div className="text-sm font-semibold text-[#ff5522]">
                {smartTitle(cmp.primaryKeyword)}
              </div>
              <div className="mt-1.5 truncate text-xs text-[#64748b]">
                {cmp.comparisonAxes.slice(0, 2).join(' · ')}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Browse by Odisha city">
        <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">Major Education Hubs in Odisha</h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {cityHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}/`}
              className="card-editorial-hover flex flex-col items-center justify-center p-3 text-center"
            >
              <div className="text-sm font-semibold text-[#0f172a]">{hub.label.replace('Colleges in ', '')}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-[#ff5522]">Explore &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Focused and long-tail Odisha college directories">
        <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
          Focused Entrance, Low-Fee &amp; City Stream Directories
        </h2>
        <div className="chip-scroll pb-1">
          {longtailAndFocused.map((item) => (
            <span key={item.slug} className="inline-flex shrink-0">
              <Link
                href={`/${item.slug}/`}
                className="shrink-0 rounded-full border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#ff5522]"
              >
                {item.label}
              </Link>
              {' '}
            </span>
          ))}
        </div>
      </section>

      <section aria-label="CBSE Board Class 10 and Class 12 Courses">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
            CBSE Class 10 &amp; 12 Board Guides, Subjects &amp; Career Pathways (<span className="num-mono">{academicSession}</span>)
          </h2>
          <Link href="/cbse-board/" className="text-xs font-semibold text-[#ff5522] hover:underline sm:text-sm">
            Explore Full CBSE Board Hub &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cbseMainAndFunnels.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="card-editorial-hover flex h-full flex-col justify-between p-3.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#ff5522]">{item.classLevel}</div>
              <div className="mt-1 text-sm font-semibold text-[#0f172a]">{item.label}</div>
            </Link>
          ))}
        </div>
        <div className="chip-scroll mt-2.5 pb-1">
          {cbseSubjects.map((sub) => (
            <span key={sub.slug} className="inline-flex shrink-0">
              <Link
                href={`/${sub.slug}/`}
                className="shrink-0 rounded-full border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#ff5522]"
              >
                {sub.label}
              </Link>
              {' '}
            </span>
          ))}
        </div>
      </section>

      <section aria-label="BSE and CHSE Odisha Board Guides">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
            BSE Odisha 10th, CHSE +2 &amp; SAMS Admission Guides (<span className="num-mono">{academicSession}</span>)
          </h2>
          <Link href="/chse-board/" className="text-xs font-semibold text-[#ff5522] hover:underline sm:text-sm">
            Explore Full CHSE &amp; BSE Odisha Hub &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {boardPillars.map((bp) => (
            <Link
              key={bp.slug}
              href={`/${bp.slug}/`}
              className="card-editorial-hover flex h-full flex-col justify-between p-3.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">{bp.boardLevel}</div>
              <div className="mt-1 text-sm font-semibold text-[#0f172a]">{bp.label}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Odisha Entrance Exam Hubs and Interactive Tools">
        <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
          Entrance Exam Hubs &amp; Interactive Rank / Cutoff Tools (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {examHubs.map((exam) => (
            <Link
              key={exam.slug}
              href={exam.fullSlug}
              className="card-editorial-hover flex h-full flex-col justify-between p-3.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#ff5522]">Entrance Exam Hub</div>
              <div className="mt-1 text-sm font-semibold text-[#0f172a]">{smartTitle(exam.primaryKeyword)}</div>
            </Link>
          ))}
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {interactiveTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.fullSlug}
              className="card-editorial-hover flex h-full flex-col justify-between bg-[#f8fafc] p-3.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Interactive Calculator / Checker</div>
              <div className="mt-1 text-sm font-semibold text-[#0f172a]">
                {smartTitle(tool.primaryKeyword)}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="National and State Scholarship Portals">
        <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
          Scholarship Portals: OSSP Odisha &amp; National Scholarship Portal (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/ossp-odisha-scholarship-portal/"
            className="card-editorial-hover flex h-full flex-col justify-between p-4 sm:p-5"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">Odisha State Portal (scholarship.odisha.gov.in)</div>
              <div className="mt-1 text-base font-semibold text-[#0f172a]">
                OSSP Odisha Scholarship Portal: e-Medhabruti, Post-Matric &amp; Status
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Interactive eligibility finder for e-Medhabruti, Gopabandhu GSSY, Nirman Shramik, Green Passage &amp; Krishi Vidya Nidhi.
              </p>
            </div>
            <div className="mt-2.5 border-t border-dashed border-[#e2e8f0] pt-2 text-xs font-semibold text-[#ff5522]">
              Open OSSP Portal Guide &rarr;
            </div>
          </Link>

          <Link
            href="/national-scholarship-portal/"
            className="card-editorial-hover flex h-full flex-col justify-between p-4 sm:p-5"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#0369a1]">Central Government Portal (scholarships.gov.in)</div>
              <div className="mt-1 text-base font-semibold text-[#0f172a]">
                National Scholarship Portal (NSP): 14-Digit OTR, Login &amp; PFMS Status
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Complete guide for PM-USP CSSS, AICTE Pragati/Saksham/Swanath, NMMS, PM-YASASVI, UGC Ishan Uday &amp; FaceAuth.
              </p>
            </div>
            <div className="mt-2.5 border-t border-dashed border-[#e2e8f0] pt-2 text-xs font-semibold text-[#ff5522]">
              Open NSP Portal Guide &rarr;
            </div>
          </Link>
        </div>
      </section>

      <DirectoryClient
        colleges={colleges.filter((c) => c.isFlagship).slice(0, 12)}
        heading={`Featured Verified Odisha Colleges (${academicSession})`}
      />

      <div className="flex justify-center">
        <Link
          href="/colleges/odisha/"
          className="pill-cta-primary inline-flex items-center gap-1.5 px-6 py-2.5 text-sm"
        >
          <span>Browse All {colleges.length} Odisha Colleges</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
