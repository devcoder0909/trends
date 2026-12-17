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
  const [college, master] = await Promise.all([getCollegeBySlug(slug), getMasterCollegeBySlug(slug)]);
  if (!college) return {};
  return getCollegeSubPageMetadata(college, 'placements', master);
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

  const averagePackage = ps?.average_package_lpa || '—';
  const medianPackage =
    ps?.median_package_lpa ||
    (college.placements.medianSalaryInr.value
      ? `₹${college.placements.medianSalaryInr.value.toLocaleString('en-IN')}`
      : '—');
  const highestPackage =
    ps?.highest_package_lpa ||
    (college.placements.highestSalaryInr.value
      ? `₹${college.placements.highestSalaryInr.value.toLocaleString('en-IN')}`
      : '—');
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
        <div className="card-editorial p-5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Average Package</div>
          <div className="num-mono mt-2 text-base font-medium text-[#15803d]">{averagePackage}</div>
        </div>
        <div className="card-editorial p-5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Median Package</div>
          <div className="num-mono mt-2 text-base font-medium text-[#0f172a]">{medianPackage}</div>
        </div>
        <div className="card-editorial p-5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Highest Package</div>
          <div className="num-mono mt-2 text-base font-medium text-[#15803d]">{highestPackage}</div>
        </div>
        <div className="card-editorial p-5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">NIRF Standing</div>
          <div className="num-mono mt-2 text-sm font-medium text-[#0f172a]">{stats.nirfSummary ?? '—'}</div>
        </div>
      </section>

      {isMedical && (
        <section aria-label="Medical internship and bond details" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="card-editorial bg-[#f8fafc] p-5">
            <div className="text-[11px] font-medium uppercase tracking-wide text-[#15803d]">Internship Stipend</div>
            <div className="num-mono mt-2 text-base font-medium text-[#0f172a]">
              {ps?.internship_stipend || '—'}
            </div>
          </div>
          <div className="card-editorial bg-[#f8fafc] p-5">
            <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Service Bond</div>
            <div className="num-mono mt-2 text-base font-medium text-[#0f172a]">
              {ps?.service_bond || '—'}
            </div>
          </div>
        </section>
      )}

      <section className="card-editorial space-y-3 p-6">
        <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">Top Recruiters</h2>
        {topRecruiters.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {topRecruiters.map((recruiter) => (
              <span
                key={recruiter}
                className="rounded-full bg-[#f1f5f9] px-3.5 py-1 text-xs font-medium text-[#0f172a]"
              >
                {recruiter}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#475569]">Recruiter list pending direct institutional disclosure.</p>
        )}
      </section>

      <section className="card-editorial space-y-3 p-6">
        <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">Placement Disclosure (<span className="num-mono">{currentYear}</span>)</h2>
        <p className="text-sm text-[#475569]">
          <strong className="font-semibold text-[#0f172a]">Verified Package Highlight:</strong>{' '}
          <span className="num-mono text-[#0f172a]">
            {stats.placementSummary ?? 'Awaiting direct NIRF / institutional placement report verification.'}
          </span>
        </p>
        <p className="text-sm text-[#475569]">
          <strong className="font-semibold text-[#0f172a]">Median Salary (Audited Field):</strong>{' '}
          <span className="num-mono text-[#0f172a]">
            {college.placements.medianSalaryInr.value
              ? `₹${college.placements.medianSalaryInr.value.toLocaleString('en-IN')}`
              : '—'}
          </span>
        </p>
        {college.placements.reportingNote && (
          <p className="text-sm text-[#475569]">{college.placements.reportingNote}</p>
        )}
        {stats.nirfSummary && (
          <p className="text-sm text-[#475569]">
            <strong className="font-semibold text-[#0f172a]">NIRF Standing:</strong>{' '}
            <span className="num-mono">{stats.nirfSummary}</span>
          </p>
        )}
      </section>

      <section className="card-editorial space-y-3 p-6">
        <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">How to Evaluate &amp; Verify {focusName} Placement Data</h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Students comparing {college.name} against alternative institutions should prioritize audited median salary
          figures over headline highest CTC numbers, because median packages reflect the typical outcome earned by
          half of the graduating batch rather than a single international or outlier offer.
        </p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-[#475569]">
          <li>Compare total multi-year tuition and hostel fees directly against median salary to calculate realistic payback time.</li>
          <li>Cross-check branch-wise placement percentages and higher-studies counts published in the annual NIRF Data Submitted PDF.</li>
          <li>For medical and allied health programs, evaluate rotating internship stipends, clinical bed exposure, and applicable state service bonds instead of corporate CTC metrics.</li>
          <li>Verify official recruiter lists and placement brochures directly on the institution&apos;s verified placement cell portal before admission counselling.</li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-3 text-sm font-medium">
        <Link href={`/colleges/${college.slug}/fees/`} className="rounded-full bg-[#f1f5f9] px-4 py-2 text-[#ff5522] hover:bg-[#e2e8f0]">
          View {focusName} Fees &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/cutoff/`} className="rounded-full bg-[#f1f5f9] px-4 py-2 text-[#ff5522] hover:bg-[#e2e8f0]">
          View {focusName} Cutoffs &rarr;
        </Link>
        <Link
          href="/tools/odisha-college-fee-scholarship-roi-calculator/"
          className="rounded-lg bg-[#ff5522] px-4 py-2 text-white hover:bg-[#e04416]"
        >
          Compare Fee vs ROI Calculator &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
