import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  extractCollegeDisplayStats,
  FLAGSHIP_SLUGS,
  getCollegeBySlug,
  getMasterCollegeBySlug,
  getSeedHighlightsMap,
} from '@/lib/data/colleges';
import { getCollegeSubPageMetadata } from '@/lib/seo/college-meta';
import { buildCanonical } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildCollegeSchema, buildFaqSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { CollegeShell } from '@/components/CollegeShell';

export const dynamicParams = false;

export async function generateStaticParams() {
  return Array.from(FLAGSHIP_SLUGS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const college = await getCollegeBySlug(slug);
  if (!college) return {};
  return getCollegeSubPageMetadata(college, 'placements');
}

export default async function CollegePlacementsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [college, seedMap, master] = await Promise.all([
    getCollegeBySlug(slug),
    getSeedHighlightsMap(),
    getMasterCollegeBySlug(slug),
  ]);
  if (!college) notFound();

  const { currentYear } = getSeoYear();
  const focusName = college.shortName || college.name;
  const stats = extractCollegeDisplayStats(college, seedMap.get(college.slug), master);
  const canonical = buildCanonical(`/colleges/${college.slug}/placements/`);
  const ps = master?.placementsSummary ?? null;
  const isMedical =
    college.categorySlugs.includes('medical') || Boolean(ps?.internship_stipend || ps?.service_bond);

  const averagePackage = ps?.average_package_lpa || 'Not yet verified';
  const medianPackage =
    ps?.median_package_lpa ||
    (college.placements.medianSalaryInr.value
      ? `₹${college.placements.medianSalaryInr.value.toLocaleString('en-IN')}`
      : 'Not yet verified');
  const highestPackage =
    ps?.highest_package_lpa ||
    (college.placements.highestSalaryInr.value
      ? `₹${college.placements.highestSalaryInr.value.toLocaleString('en-IN')}`
      : 'Not yet verified');
  const topRecruiters = ps?.top_recruiters ?? [];

  const faqs = [
    {
      question: `How does ${focusName} report official placement statistics?`,
      answer: `Verified placement metrics are published only from official Career Development / NIRF Data Submitted reports rather than unverified estimates.`,
    },
  ];

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: buildCanonical('/') },
      { name: focusName, url: buildCanonical(`/colleges/${college.slug}/`) },
      { name: 'Placements', url: canonical },
    ]),
    buildCollegeSchema(college, canonical),
    buildFaqSchema(faqs),
  ];

  return (
    <CollegeShell
      college={college}
      activeTab="placements"
      h1={`${focusName} Placements ${currentYear} - Packages, NIRF & Outcomes`}
      subtitle={`Source-verified placement highlights, NIRF standing, and official placement disclosures for ${college.name}.`}
    >
      <JsonLd schemas={schemas} />

      <section aria-label="Placement KPI summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Average Package</div>
          <div className="mt-2 text-base font-bold text-slate-900">{averagePackage}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Median Package</div>
          <div className="mt-2 text-base font-bold text-slate-900">{medianPackage}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Highest Package</div>
          <div className="mt-2 text-base font-bold text-slate-900">{highestPackage}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">NIRF Standing</div>
          <div className="mt-2 text-sm font-bold text-slate-900">{stats.nirfSummary ?? 'Not yet verified'}</div>
        </div>
      </section>

      {isMedical && (
        <section aria-label="Medical internship and bond details" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wide text-emerald-800">Internship Stipend</div>
            <div className="mt-2 text-base font-bold text-slate-900">
              {ps?.internship_stipend || 'Not yet verified'}
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wide text-emerald-800">Service Bond</div>
            <div className="mt-2 text-base font-bold text-slate-900">
              {ps?.service_bond || 'Not yet verified'}
            </div>
          </div>
        </section>
      )}

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Top Recruiters</h2>
        {topRecruiters.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {topRecruiters.map((recruiter) => (
              <span
                key={recruiter}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-800"
              >
                {recruiter}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-600">Not yet verified</p>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Placement Disclosure ({currentYear})</h2>
        <p className="text-sm text-slate-700">
          <strong>Verified Package Highlight:</strong>{' '}
          {stats.placementSummary ?? 'Awaiting direct NIRF / institutional placement report verification.'}
        </p>
        <p className="text-sm text-slate-700">
          <strong>Median Salary (Audited Field):</strong>{' '}
          {college.placements.medianSalaryInr.value
            ? `₹${college.placements.medianSalaryInr.value.toLocaleString('en-IN')}`
            : 'Not yet verified'}
        </p>
        {college.placements.reportingNote && (
          <p className="text-sm text-slate-600">{college.placements.reportingNote}</p>
        )}
        {stats.nirfSummary && (
          <p className="text-sm text-slate-700">
            <strong>NIRF Standing:</strong> {stats.nirfSummary}
          </p>
        )}
      </section>

      <div className="flex flex-wrap gap-3 text-sm font-semibold">
        <Link href={`/colleges/${college.slug}/fees/`} className="text-blue-700 hover:underline">
          View {focusName} Fees &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/cutoff/`} className="text-blue-700 hover:underline">
          View {focusName} Cutoffs &rarr;
        </Link>
        <Link
          href="/tools/odisha-college-fee-scholarship-roi-calculator/"
          className="text-blue-700 hover:underline"
        >
          Compare Fee vs ROI Calculator &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
