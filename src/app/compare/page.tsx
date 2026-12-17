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
