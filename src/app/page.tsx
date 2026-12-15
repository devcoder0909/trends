import Link from 'next/link';
import type { Metadata } from 'next';
import { getCompactColleges } from '@/lib/data/colleges';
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
import { buildWebsiteSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { DirectoryClient } from '@/components/DirectoryClient';

export function generateMetadata(): Metadata {
  const { currentYear, academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `Odisha College Directory ${currentYear} - Top Colleges & Fees`,
      `Top Colleges in Odisha ${currentYear} - Fees & Cutoffs`,
    ],
    description: `Explore verified government and private colleges in Odisha for ${academicSession}. Compare NIRF rankings, total fees, placements, and entrance exams.`,
    pathname: '/',
  });
}

export default async function HomePage() {
  const [colleges, unifiedPages, cbsePages, boardPillars, examHubs, interactiveTools, comparisonPages] =
    await Promise.all([
      getCompactColleges(),
      getUnifiedFlatPages(),
      getUnifiedCbsePages(),
      getUnifiedBoardPillars(),
      getEntranceExamHubs(),
      getInteractiveTools(),
      getComparisonPages(),
    ]);

  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const streamHubs = HUB_DEFINITIONS.filter((h) => h.kind === 'stream' || h.kind === 'institution' || h.kind === 'ownership');
  const cityHubs = unifiedPages.filter((p) => p.kind === 'city-hub' || p.hubDefinition?.kind === 'city');
  const pillarGuides = unifiedPages.filter((p) => p.kind === 'pillar-guide');
  const topLists = unifiedPages.filter((p) => p.kind === 'top-list');
  const courseWisePages = unifiedPages.filter((p) => p.kind === 'course-wise');
  const longtailAndFocused = unifiedPages.filter(
    (p) => p.kind === 'longtail-directory' || p.kind === 'keyword-directory',
  );
  const cbseMainAndFunnels = cbsePages.filter((c) => c.kind === 'cbse-pillar' || c.kind === 'cbse-funnel');
  const cbseSubjects = cbsePages.filter((c) => c.kind === 'cbse-subject');

  return (
    <div className="space-y-8">
      <JsonLd schemas={[buildWebsiteSchema(SITE_URL, SITE_NAME)]} />

      <section className="rounded-xl border border-[#e2e8f0] bg-white p-6 text-[#0f172a] sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
                <span className="num-mono">{colleges.length}</span> Verified Institutions
              </span>
              <span className="rounded border border-[#99f6e4] bg-[#f0fdfa] px-2.5 py-1 text-[#0f766e]">
                Session <span className="num-mono">{academicSession}</span>
              </span>
              <span className="rounded bg-[#f1f5f9] px-2.5 py-1 text-[#475569]">
                Updated <span className="num-mono">{lastUpdatedDisplay}</span>
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-[-0.8px] text-[#0f172a] sm:text-[40px] sm:leading-[1.15]">
              Top Colleges in Odisha <span className="num-mono">{currentYear}</span> - Govt, Private &amp; INI Directory
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#475569]">
              Discover, filter, and compare Odisha&apos;s verified engineering, medical, law, pharmacy, nursing, MBA, MCA, BCA,
              and autonomous degree colleges across JoSAA, OJEE, NEET-UG, CLAT, and SAMS Odisha portals.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/colleges-bhubaneswar/"
                className="rounded-lg bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#115e59]"
              >
                Bhubaneswar Rankings (12 Courses)
              </Link>
              <Link
                href="/colleges-odisha/"
                className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                Browse All {colleges.length} Odisha Colleges
              </Link>
              <Link
                href="/top-10-colleges-in-odisha/"
                className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                Top 10 Colleges {currentYear}
              </Link>
              <Link
                href="/government-colleges-odisha/"
                className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                Government Colleges
              </Link>
              <Link
                href="/private-colleges-odisha/"
                className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                Private &amp; Deemed
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-5 lg:col-span-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
              Live Verified Index · {academicSession}
            </div>
            <div className="mt-4 space-y-3 divide-y divide-[#e2e8f0]">
              <div className="flex items-baseline justify-between pb-3">
                <span className="text-xs font-medium text-[#475569]">Government &amp; INI Leaders</span>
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
                <Link href="/ossp-odisha-scholarship-portal/" className="text-xs font-semibold text-[#0f766e] hover:underline">
                  OSSP + NSP &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Counselling and scholarship pillar guides">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Counselling, Cutoff &amp; Scholarship Pillar Guides (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillarGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/${guide.slug}/`}
              className="card-editorial-hover p-5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#0f766e]">{guide.badgeLabel}</div>
              <div className="mt-1.5 text-base font-semibold text-[#0f172a]">{guide.h1}</div>
              <div className="mt-1.5 text-xs text-[#475569]">Keyword: {guide.primaryKeyword}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Browse by stream and institution category">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">Browse Odisha Colleges by Stream &amp; Category</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {streamHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}/`}
              className="card-editorial-hover p-5"
            >
              <div className="text-base font-semibold text-[#0f172a]">{hub.label}</div>
              <div className="mt-1.5 text-xs text-[#475569]">Exams: {hub.defaultExams.slice(0, 3).join(', ')}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Course-wise directories">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">Course-Wise Odisha Directories</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {courseWisePages.map((cw) => (
            <Link
              key={cw.slug}
              href={`/${cw.slug}/`}
              className="card-editorial-hover p-4"
            >
              <div className="font-semibold text-[#0f172a]">{cw.label.replace(' Colleges in Odisha', '')}</div>
              <div className="num-mono mt-1.5 text-xs font-medium text-[#0f766e]">
                Explore {cw.rankedRefs.length} colleges &rarr;
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Top college pillar rankings">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">Top College Lists &amp; Specialized Rankings</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topLists.map((list) => (
            <Link
              key={list.slug}
              href={`/${list.slug}/`}
              className="card-editorial-hover flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-[#0f172a] hover:text-[#0f766e]"
            >
              <span>{list.label}</span>
              <span className="text-[#0f766e]">&rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Head-to-head college comparisons">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">Head-to-Head College Comparisons</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {comparisonPages.map((cmp) => (
            <Link
              key={cmp.slug}
              href={cmp.fullSlug}
              className="card-editorial-hover p-4"
            >
              <div className="text-sm font-semibold text-[#0f766e]">
                {cmp.primaryKeyword.replace(/\b\w/g, (ch) => ch.toUpperCase())}
              </div>
              <div className="mt-1.5 text-xs text-[#475569]">
                {cmp.comparisonAxes.slice(0, 2).join(' · ')}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Browse by Odisha city">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">Major Education Hubs in Odisha</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {cityHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}/`}
              className="card-editorial-hover p-4 text-center"
            >
              <div className="font-semibold text-[#0f172a]">{hub.label.replace('Colleges in ', '')}</div>
              <div className="mt-1 text-xs font-semibold text-[#0f766e]">Explore &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Focused and long-tail Odisha college directories">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">Focused Entrance, Low-Fee &amp; City Stream Directories</h2>
        <div className="flex flex-wrap gap-2">
          {longtailAndFocused.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-semibold text-[#1e293b] transition hover:border-[#99f6e4] hover:bg-[#f0fdfa] hover:text-[#0f766e]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="CBSE Board Class 10 and Class 12 Courses">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            CBSE Class 10 &amp; 12 Board Guides, Subjects &amp; Career Pathways (<span className="num-mono">{academicSession}</span>)
          </h2>
          <Link href="/cbse-board/" className="text-sm font-semibold text-[#0f766e] hover:underline">
            Explore Full CBSE Board Hub &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cbseMainAndFunnels.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="card-editorial-hover p-4"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#0f766e]">{item.classLevel}</div>
              <div className="mt-1 text-sm font-semibold text-[#0f172a]">{item.label}</div>
            </Link>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {cbseSubjects.map((sub) => (
            <Link
              key={sub.slug}
              href={`/${sub.slug}/`}
              className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-semibold text-[#1e293b] transition hover:bg-[#f0fdfa] hover:text-[#0f766e]"
            >
              {sub.label}
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="BSE and CHSE Odisha Board Guides">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            BSE Odisha 10th, CHSE +2 &amp; SAMS Admission Guides (<span className="num-mono">{academicSession}</span>)
          </h2>
          <Link href="/chse-board/" className="text-sm font-semibold text-[#0f766e] hover:underline">
            Explore Full CHSE &amp; BSE Odisha Hub &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {boardPillars.map((bp) => (
            <Link
              key={bp.slug}
              href={`/${bp.slug}/`}
              className="card-editorial-hover p-4"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">{bp.boardLevel}</div>
              <div className="mt-1 text-sm font-semibold text-[#0f172a]">{bp.label}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Odisha Entrance Exam Hubs and Interactive Tools">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Entrance Exam Hubs &amp; Interactive Rank / Cutoff Tools (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {examHubs.map((exam) => (
            <Link
              key={exam.slug}
              href={exam.fullSlug}
              className="card-editorial-hover p-4"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#0f766e]">Entrance Exam Hub</div>
              <div className="mt-1 text-sm font-semibold text-[#0f172a]">{exam.primaryKeyword.toUpperCase()}</div>
            </Link>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {interactiveTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.fullSlug}
              className="card-editorial-hover bg-[#f8fafc] p-4"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Interactive Calculator / Checker</div>
              <div className="mt-1 text-sm font-semibold text-[#0f172a]">
                {tool.primaryKeyword.replace(/\b\w/g, (c) => c.toUpperCase())}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="National and State Scholarship Portals">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Scholarship Portals: OSSP Odisha &amp; National Scholarship Portal (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/ossp-odisha-scholarship-portal/"
            className="card-editorial-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#15803d]">Odisha State Portal (scholarship.odisha.gov.in)</div>
              <div className="mt-1.5 text-base font-semibold text-[#0f172a]">
                OSSP Odisha Scholarship Portal: e-Medhabruti, Post-Matric &amp; Status
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Interactive eligibility finder for e-Medhabruti, Gopabandhu GSSY, Nirman Shramik, Green Passage &amp; Krishi Vidya Nidhi.
              </p>
            </div>
            <div className="mt-3 text-xs font-semibold text-[#0f766e]">Open OSSP Portal Guide &rarr;</div>
          </Link>

          <Link
            href="/national-scholarship-portal/"
            className="card-editorial-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#0369a1]">Central Government Portal (scholarships.gov.in)</div>
              <div className="mt-1.5 text-base font-semibold text-[#0f172a]">
                National Scholarship Portal (NSP): 14-Digit OTR, Login &amp; PFMS Status
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Complete guide for PM-USP CSSS, AICTE Pragati/Saksham/Swanath, NMMS, PM-YASASVI, UGC Ishan Uday &amp; FaceAuth.
              </p>
            </div>
            <div className="mt-3 text-xs font-semibold text-[#0f766e]">Open NSP Portal Guide &rarr;</div>
          </Link>
        </div>
      </section>

      <DirectoryClient
        colleges={colleges}
        heading={`Search, Filter & Compare Odisha Colleges (${academicSession})`}
      />
    </div>
  );
}
