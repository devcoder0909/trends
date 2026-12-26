import Link from 'next/link';
import type { Metadata } from 'next';
import { getCompactColleges } from '@/lib/data/colleges';
import { getComparisonPages } from '@/lib/seo/pillars';
import { smartTitle } from '@/lib/seo/seo-core';
import { buildCanonical, buildNextMetadata, SITE_NAME } from '@/lib/seo/meta';
import { buildBreadcrumbSchema, buildSimpleItemListSchema } from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CollegeLogo } from '@/components/CollegeLogo';
import { JsonLd } from '@/components/JsonLd';
import { getSeoYear } from '@/lib/seo/year';

export function generateMetadata(): Metadata {
  const { academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `Compare Odisha Colleges (${academicSession}) - Side-by-Side`,
      `Odisha College Comparisons ${academicSession} - Fees & NIRF`,
    ],
    description: `Compare leading Odisha engineering, medical, management, and university campuses side by side for ${academicSession} on tuition fees, NIRF ranks, and exams.`,
    pathname: '/compare/',
  });
}

export default async function CompareHubPage() {
  const [comparisons, colleges] = await Promise.all([
    getComparisonPages(),
    getCompactColleges(),
  ]);
  const collegeBySlug = new Map(colleges.map((c) => [c.slug, c]));
  const { academicSession } = getSeoYear();
  const canonical = buildCanonical('/compare/');
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Compare Colleges', url: canonical },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      'Odisha College Side-by-Side Comparisons',
      canonical,
      comparisons.map((c) => ({
        name: smartTitle(c.primaryKeyword),
        url: buildCanonical(c.fullSlug),
      })),
    ),
  ];

  return (
    <div className="space-y-5">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-6">
        <div className="mb-2 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#c2410c]">
            Comparison Hub
          </span>
          <span className="num-mono rounded bg-[#f1f5f9] px-2.5 py-0.5 text-[#475569]">
            Session {academicSession}
          </span>
        </div>
        <h1 className="text-2xl font-semibold tracking-[-0.4px] text-[#0f172a] sm:text-3xl">
          Compare Top Odisha Colleges Side by Side ({academicSession})
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569]">
          Evaluate Odisha universities and professional institutes across verified tuition ranges, placement records, NIRF 2025 standings, and accepted entrance exams.
        </p>
      </section>

      <section aria-label="Available head-to-head comparisons" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {comparisons.map((cmp) => {
          const colA = collegeBySlug.get(cmp.collegeSlugs[0]);
          const colB = collegeBySlug.get(cmp.collegeSlugs[1]);
          return (
            <Link
              key={cmp.slug}
              href={cmp.fullSlug}
              className="card-editorial-hover flex h-full flex-col justify-between p-4"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {colA && (
                      <CollegeLogo
                        name={colA.name}
                        shortName={colA.shortName}
                        logoUrl={colA.logoUrl}
                        ownership={colA.ownership}
                        size="sm"
                      />
                    )}
                    <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#c2410c]">
                      vs
                    </span>
                    {colB && (
                      <CollegeLogo
                        name={colB.name}
                        shortName={colB.shortName}
                        logoUrl={colB.logoUrl}
                        ownership={colB.ownership}
                        size="sm"
                      />
                    )}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
                    Battle
                  </span>
                </div>
                <h2 className="text-base font-semibold text-[#0f172a]">
                  {smartTitle(cmp.primaryKeyword)}
                </h2>
                <p className="mt-1 text-xs text-[#64748b]">
                  {cmp.comparisonAxes.slice(0, 3).join(' · ')}
                </p>
              </div>
              <div className="mt-3 border-t border-dashed border-[#e2e8f0] pt-2 text-xs font-semibold text-[#c2410c]">
                Compare Side by Side &rarr;
              </div>
            </Link>
          );
        })}
      </section>

      <section aria-label="Side-by-side comparison overview matrix" className="space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Comparison Quick Reference Matrix ({academicSession})
        </h2>
        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Matchup</th>
                <th>Location</th>
                <th>Ownership &amp; Type</th>
                <th>NIRF / NAAC</th>
                <th>Evaluation Focus</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((cmp) => {
                const colA = collegeBySlug.get(cmp.collegeSlugs[0]);
                const colB = collegeBySlug.get(cmp.collegeSlugs[1]);
                return (
                  <tr key={`${cmp.slug}-row`}>
                    <td className="font-semibold text-[#c2410c]">
                      <Link href={cmp.fullSlug} className="hover:underline">
                        {smartTitle(cmp.primaryKeyword)}
                      </Link>
                    </td>
                    <td className="text-[#475569]">
                      {[colA?.cityName, colB?.cityName].filter(Boolean).join(' vs ') || 'Odisha'}
                    </td>
                    <td className="text-[#475569]">
                      {[colA?.ownership, colB?.ownership].filter(Boolean).join(' vs ') || 'Verified Campuses'}
                    </td>
                    <td className="num-mono text-[#0f172a]">
                      {[colA?.nirfSummary || colA?.naacGrade, colB?.nirfSummary || colB?.naacGrade]
                        .filter(Boolean)
                        .join(' · ') || 'Accredited'}
                    </td>
                    <td className="text-[#475569]">{cmp.comparisonAxes.slice(0, 3).join(', ')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="How to compare colleges objectively" className="card-editorial space-y-3 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-[#0f172a]">
          How to Evaluate Fee-to-Placement ROI Before Choosing a Campus
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Headline salary outliers can distort college selection. Each side-by-side battle weighs full multi-year
          program tuition against NIRF-disclosed median packages, internship stipends, regulatory approvals (AICTE,
          UGC, NMC), and statutory counselling channels (JoSAA, OJEE, NEET-UG MCC/DMET, and SAMS Odisha).
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <h3 className="text-sm font-semibold text-[#0f172a]">1. Compare Net Outflow</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Factor hostel/mess estimates and OJEE TFW or OSSP e-Medhabruti tuition waivers alongside base fees.
            </p>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <h3 className="text-sm font-semibold text-[#0f172a]">2. Prioritize Median CTC</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Use NIRF median package disclosures to estimate typical Year-1 payback across graduating cohorts.
            </p>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <h3 className="text-sm font-semibold text-[#0f172a]">3. Verify Admission Odds</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Check closing rank trends via{' '}
              <Link href="/exams/" className="font-semibold text-[#c2410c] hover:underline">
                Exam Hubs
              </Link>{' '}
              and{' '}
              <Link href="/tools/ojee-rank-college-predictor/" className="font-semibold text-[#c2410c] hover:underline">
                Rank Predictors
              </Link>{' '}
              before locking choices.
            </p>
          </div>
        </div>
      </section>

      <section className="card-editorial flex flex-wrap items-center justify-between gap-3 bg-[#f8fafc] p-4">
        <div className="text-xs text-[#475569]">
          Reviewed by <strong className="text-[#0f172a]">{SITE_NAME} Editorial Desk</strong> ·{' '}
          <Link href="/editorial-policy-and-data-sources/" className="font-semibold text-[#c2410c] hover:underline">
            Data Sources &amp; Methodology
          </Link>
        </div>
        <Link href="/colleges-odisha/" className="inline-flex items-center gap-1.5 rounded-lg bg-[#c2410c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9a3412]">
          Filter All Odisha Colleges &rarr;
        </Link>
      </section>
    </div>
  );
}
