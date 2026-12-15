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

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-800 border border-emerald-200">
            {colleges.length} Verified Institutions
          </span>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-800 border border-blue-200">
            Session {academicSession}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 border border-slate-200">
            Last Updated: {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Top Colleges in Odisha {currentYear} - Govt, Private &amp; INI Directory
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-600">
          Discover, filter, and compare Odisha&apos;s verified engineering, medical, law, pharmacy, nursing, MBA, MCA, BCA,
          and autonomous degree colleges across JoSAA, OJEE, NEET-UG, CLAT, and SAMS Odisha portals.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href="/colleges-bhubaneswar/"
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Bhubaneswar Rankings (12 Courses)
          </Link>
          <Link
            href="/colleges-odisha/"
            className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100"
          >
            Browse All {colleges.length} Odisha Colleges
          </Link>
          <Link
            href="/top-10-colleges-in-odisha/"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Top 10 Colleges {currentYear}
          </Link>
          <Link
            href="/government-colleges-odisha/"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Government Colleges
          </Link>
          <Link
            href="/private-colleges-odisha/"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Private &amp; Deemed
          </Link>
        </div>
      </section>

      <section aria-label="Counselling and scholarship pillar guides">
        <h2 className="mb-3 text-xl font-bold text-slate-900">
          Counselling, Cutoff &amp; Scholarship Pillar Guides ({currentYear})
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pillarGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/${guide.slug}/`}
              className="rounded-xl border border-indigo-200 bg-white p-4 shadow-xs transition hover:border-indigo-400"
            >
              <div className="text-xs font-semibold uppercase text-indigo-700">{guide.badgeLabel}</div>
              <div className="mt-1 font-bold text-slate-900">{guide.h1}</div>
              <div className="mt-1 text-xs text-slate-500">Keyword: {guide.primaryKeyword}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Browse by stream and institution category">
        <h2 className="mb-3 text-xl font-bold text-slate-900">Browse Odisha Colleges by Stream &amp; Category</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {streamHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}/`}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-blue-400"
            >
              <div className="font-bold text-slate-900">{hub.label}</div>
              <div className="mt-1 text-xs text-slate-500">Exams: {hub.defaultExams.slice(0, 3).join(', ')}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Course-wise directories">
        <h2 className="mb-3 text-xl font-bold text-slate-900">Course-Wise Odisha Directories</h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {courseWisePages.map((cw) => (
            <Link
              key={cw.slug}
              href={`/${cw.slug}/`}
              className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs transition hover:border-blue-400"
            >
              <div className="font-bold text-slate-900">{cw.label.replace(' Colleges in Odisha', '')}</div>
              <div className="mt-1 text-xs text-blue-700">Explore {cw.rankedRefs.length} colleges &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Top college pillar rankings">
        <h2 className="mb-3 text-xl font-bold text-slate-900">Top College Lists &amp; Specialized Rankings</h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {topLists.map((list) => (
            <Link
              key={list.slug}
              href={`/${list.slug}/`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-xs hover:border-blue-400 hover:text-blue-700"
            >
              <span>{list.label}</span>
              <span className="text-blue-700">&rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Head-to-head college comparisons">
        <h2 className="mb-3 text-xl font-bold text-slate-900">Head-to-Head College Comparisons</h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {comparisonPages.map((cmp) => (
            <Link
              key={cmp.slug}
              href={cmp.fullSlug}
              className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs transition hover:border-blue-400"
            >
              <div className="text-sm font-bold text-blue-700">
                {cmp.primaryKeyword.replace(/\b\w/g, (ch) => ch.toUpperCase())}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {cmp.comparisonAxes.slice(0, 2).join(' · ')}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Browse by Odisha city">
        <h2 className="mb-3 text-xl font-bold text-slate-900">Major Education Hubs in Odisha</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {cityHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}/`}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center shadow-xs transition hover:border-blue-400"
            >
              <div className="font-bold text-slate-900">{hub.label.replace('Colleges in ', '')}</div>
              <div className="mt-1 text-xs text-blue-700">Explore &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Focused and long-tail Odisha college directories">
        <h2 className="mb-3 text-xl font-bold text-slate-900">Focused Entrance, Low-Fee &amp; City Stream Directories</h2>
        <div className="flex flex-wrap gap-2">
          {longtailAndFocused.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs hover:border-blue-400 hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="CBSE Board Class 10 and Class 12 Courses">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">
            CBSE Class 10 &amp; 12 Board Guides, Subjects &amp; Career Pathways ({academicSession})
          </h2>
          <Link href="/cbse-board/" className="text-sm font-semibold text-indigo-700 hover:underline">
            Explore Full CBSE Board Hub &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {cbseMainAndFunnels.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="rounded-xl border border-indigo-200 bg-white p-3.5 shadow-xs transition hover:border-indigo-400"
            >
              <div className="text-xs font-semibold uppercase text-indigo-700">{item.classLevel}</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">{item.label}</div>
            </Link>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {cbseSubjects.map((sub) => (
            <Link
              key={sub.slug}
              href={`/${sub.slug}/`}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700"
            >
              {sub.label}
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="BSE and CHSE Odisha Board Guides">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">
            BSE Odisha 10th, CHSE +2 &amp; SAMS Admission Guides ({academicSession})
          </h2>
          <Link href="/chse-odisha-board/" className="text-sm font-semibold text-emerald-700 hover:underline">
            Explore Full CHSE &amp; BSE Odisha Hub &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {boardPillars.map((bp) => (
            <Link
              key={bp.slug}
              href={`/${bp.slug}/`}
              className="rounded-xl border border-emerald-200 bg-white p-3.5 shadow-xs transition hover:border-emerald-400"
            >
              <div className="text-xs font-semibold uppercase text-emerald-700">{bp.boardLevel}</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">{bp.label}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Odisha Entrance Exam Hubs and Interactive Tools">
        <h2 className="mb-3 text-xl font-bold text-slate-900">
          Entrance Exam Hubs &amp; Interactive Rank / Cutoff Tools ({currentYear})
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {examHubs.map((exam) => (
            <Link
              key={exam.slug}
              href={exam.fullSlug}
              className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs transition hover:border-blue-400"
            >
              <div className="text-xs font-semibold uppercase text-blue-700">Entrance Exam Hub</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">{exam.primaryKeyword.toUpperCase()}</div>
            </Link>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {interactiveTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.fullSlug}
              className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 shadow-xs transition hover:border-amber-400"
            >
              <div className="text-xs font-semibold uppercase text-amber-800">Interactive Calculator / Checker</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">
                {tool.primaryKeyword.replace(/\b\w/g, (c) => c.toUpperCase())}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="National and State Scholarship Portals">
        <h2 className="mb-3 text-xl font-bold text-slate-900">
          Scholarship Portals: OSSP Odisha &amp; National Scholarship Portal ({currentYear})
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/ossp-odisha-scholarship-portal/"
            className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 shadow-xs transition hover:border-emerald-400"
          >
            <div>
              <div className="text-xs font-semibold uppercase text-emerald-800">Odisha State Portal (scholarship.odisha.gov.in)</div>
              <div className="mt-1 text-base font-bold text-slate-900">
                OSSP Odisha Scholarship Portal: e-Medhabruti, Post-Matric &amp; Status
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Interactive eligibility finder for e-Medhabruti, Gopabandhu GSSY, Nirman Shramik, Green Passage &amp; Krishi Vidya Nidhi.
              </p>
            </div>
            <div className="mt-2.5 text-xs font-semibold text-emerald-800">Open OSSP Portal Guide &rarr;</div>
          </Link>

          <Link
            href="/national-scholarship-portal/"
            className="flex flex-col justify-between rounded-xl border border-blue-200 bg-blue-50/40 p-4 shadow-xs transition hover:border-blue-400"
          >
            <div>
              <div className="text-xs font-semibold uppercase text-blue-800">Central Government Portal (scholarships.gov.in)</div>
              <div className="mt-1 text-base font-bold text-slate-900">
                National Scholarship Portal (NSP): 14-Digit OTR, Login &amp; PFMS Status
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Complete guide for PM-USP CSSS, AICTE Pragati/Saksham/Swanath, NMMS, PM-YASASVI, UGC Ishan Uday &amp; FaceAuth.
              </p>
            </div>
            <div className="mt-2.5 text-xs font-semibold text-blue-800">Open NSP Portal Guide &rarr;</div>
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
