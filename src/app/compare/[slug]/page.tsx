import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  extractCollegeDisplayStats,
  getCollegeBySlug,
  getCollegeLogoUrl,
  getMasterCollegeBySlug,
  getSeedHighlightsMap,
} from '@/lib/data/colleges';
import type { CollegeRecord } from '@/lib/data/types';
import {
  applySeoTokens,
  buildTitleCandidates,
  getComparisonBySlug,
  getComparisonPages,
} from '@/lib/seo/pillars';
import { smartTitle } from '@/lib/seo/seo-core';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildDirectoryItemListSchema,
  buildFaqSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CollegeActions } from '@/components/CollegeActions';
import { CollegeLogo } from '@/components/CollegeLogo';

export const dynamicParams = false;

export async function generateStaticParams() {
  const comparisons = await getComparisonPages();
  return comparisons.map((cmp) => ({ slug: cmp.slug }));
}

function buildCompareTitleCandidates(template: string, a: string, b: string): string[] {
  const base = buildTitleCandidates(template);
  const { currentYear } = getSeoYear();
  return [
    ...base,
    `${a} vs ${b} ${currentYear}: Fees & Cutoffs`,
    `${a} vs ${b} ${currentYear} Comparison`,
    `${a} vs ${b} ${currentYear}`,
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmp = await getComparisonBySlug(slug);
  if (!cmp) return {};

  const [colA, colB] = await Promise.all([
    getCollegeBySlug(cmp.collegeSlugs[0]),
    getCollegeBySlug(cmp.collegeSlugs[1]),
  ]);

  return buildNextMetadata({
    titleCandidates: buildCompareTitleCandidates(
      cmp.titleTemplate,
      colA?.shortName || colA?.name || cmp.collegeSlugs[0],
      colB?.shortName || colB?.name || cmp.collegeSlugs[1],
    ),
    description: applySeoTokens(cmp.metaDescriptionTemplate),
    pathname: cmp.fullSlug,
    type: 'website',
  });
}

function renderAxisValue(
  axis: string,
  college: CollegeRecord,
  stats: ReturnType<typeof extractCollegeDisplayStats>,
): string {
  const lower = axis.toLowerCase();
  if (lower.includes('ownership') || lower.includes('nirf') || lower.includes('tier') || lower.includes('autonomous')) {
    return [
      college.ownership,
      college.institutionType,
      stats.nirfSummary,
      stats.naacGrade ? `NAAC ${stats.naacGrade}` : null,
    ]
      .filter(Boolean)
      .join(' · ');
  }
  if (lower.includes('exam') || lower.includes('entrance') || lower.includes('admission') || lower.includes('counsel')) {
    const exams = college.admission.acceptedExams.value?.join(', ');
    const auth = college.admission.admissionAuthority.value;
    return [exams ? `Exams: ${exams}` : null, auth ? `Authority: ${auth}` : null].filter(Boolean).join(' · ') || '—';
  }
  if (lower.includes('fee')) {
    return stats.feeSummary || college.fees.feeNotes || '—';
  }
  if (lower.includes('placement') || lower.includes('roi') || lower.includes('package')) {
    return (
      stats.placementSummary ||
      college.placements.reportingNote ||
      '—'
    );
  }
  if (lower.includes('hostel') || lower.includes('campus') || lower.includes('hospital') || lower.includes('clinical') || lower.includes('seat')) {
    const fac = college.facilities.value?.slice(0, 4).join(', ');
    return [stats.seatSummary, fac ? `Facilities: ${fac}` : null].filter(Boolean).join(' · ') || '—';
  }
  if (lower.includes('choose') || lower.includes('verdict')) {
    return `${college.shortName || college.name} (${college.ownership}, ${college.cityName}) — ${college.highlights[0] || college.institutionType}`;
  }
  return college.highlights[0] || `${college.institutionType} (${college.cityName})`;
}

export default async function CollegeComparisonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cmp = await getComparisonBySlug(slug);
  if (!cmp) notFound();

  const [colA, colB, seedMap, masterA, masterB, logoA, logoB, allComparisons] = await Promise.all([
    getCollegeBySlug(cmp.collegeSlugs[0]),
    getCollegeBySlug(cmp.collegeSlugs[1]),
    getSeedHighlightsMap(),
    getMasterCollegeBySlug(cmp.collegeSlugs[0]),
    getMasterCollegeBySlug(cmp.collegeSlugs[1]),
    getCollegeLogoUrl(cmp.collegeSlugs[0]),
    getCollegeLogoUrl(cmp.collegeSlugs[1]),
    getComparisonPages(),
  ]);

  if (!colA || !colB) notFound();

  const statsA = extractCollegeDisplayStats(colA, seedMap.get(colA.slug), masterA);
  const statsB = extractCollegeDisplayStats(colB, seedMap.get(colB.slug), masterB);

  const nameA = colA.shortName || colA.name;
  const nameB = colB.shortName || colB.name;

  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(cmp.fullSlug);
  const h1 = applySeoTokens(cmp.titleTemplate);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Compare Colleges', url: buildCanonical('/compare/') },
    { name: `${nameA} vs ${nameB}`, url: canonical },
  ];

  const faqs: FaqItem[] = [
    {
      question: `How do ${nameA} and ${nameB} differ in ownership and rankings in ${currentYear}?`,
      answer: `${nameA} is a ${colA.ownership} ${colA.institutionType} in ${colA.cityName}${statsA.nirfSummary ? ` (${statsA.nirfSummary})` : ''}, whereas ${nameB} is a ${colB.ownership} ${colB.institutionType} in ${colB.cityName}${statsB.nirfSummary ? ` (${statsB.nirfSummary})` : ''}.`,
    },
    {
      question: `Which entrance exams are accepted by ${nameA} and ${nameB} for ${academicSession}?`,
      answer: `${nameA} considers ${(colA.admission.acceptedExams.value || []).join(', ') || 'official entrance norms'}, while ${nameB} considers ${(colB.admission.acceptedExams.value || []).join(', ') || 'official entrance norms'}.`,
    },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildDirectoryItemListSchema(h1, canonical, [colA, colB], SITE_URL),
    buildFaqSchema(faqs),
    buildArticleSchema({
      headline: h1,
      description: applySeoTokens(cmp.metaDescriptionTemplate),
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
    }),
  ];

  const otherComparisons = allComparisons.filter((item) => item.slug !== cmp.slug);

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#ff5522]">
            Side-by-Side Comparison
          </span>
          <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">{h1}</h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
          {applySeoTokens(cmp.metaDescriptionTemplate)}
        </p>
      </section>

      <section aria-label="Compared institution overview cards" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {[
          { col: colA, stats: statsA, logo: logoA },
          { col: colB, stats: statsB, logo: logoB },
        ].map(({ col, stats, logo }) => {
          const cardShort = col.shortName || col.name;
          return (
            <div key={col.slug} className="card-editorial flex flex-col justify-between p-5">
              <div>
                <div className="mb-3 flex items-start gap-3">
                  <CollegeLogo name={col.name} shortName={cardShort} logoUrl={logo} ownership={col.ownership} size="md" />
                  <div className="min-w-0">
                    <div className="chip-scroll mb-1 text-xs font-medium">
                      <span className="shrink-0 rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[#0f172a]">
                        {col.ownership}
                      </span>
                      <span className="shrink-0 rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[#475569]">
                        {col.cityName}
                      </span>
                      {stats.nirfSummary && (
                        <span className="num-mono shrink-0 rounded-full bg-[#f0fdf4] px-2.5 py-0.5 font-semibold text-[#15803d]">
                          {stats.nirfSummary}
                        </span>
                      )}
                    </div>
                    <h2 className="text-base font-semibold tracking-[-0.01em] text-[#0f172a] sm:text-lg">
                      <Link href={`/colleges/${col.slug}/`} className="hover:text-[#ff5522] hover:underline">
                        {col.name}
                      </Link>
                    </h2>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#475569]">{col.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] pt-3.5">
                <Link
                  href={`/colleges/${col.slug}/`}
                  className="text-sm font-medium text-[#ff5522] hover:underline"
                >
                  Full {cardShort} Profile &rarr;
                </Link>
                <CollegeActions slug={col.slug} name={cardShort} />
              </div>
            </div>
          );
        })}
      </section>

      <section aria-label="Comparison matrix" className="table-shell">
        <table className="data-table">
          <thead>
            <tr>
              <th className="w-1/4">Comparison Parameter</th>
              <th className="w-[37.5%] text-[#0f172a]">{nameA}</th>
              <th className="w-[37.5%] text-[#0f172a]">{nameB}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 font-semibold text-[#0f172a]">Institution Type &amp; City</td>
              <td className="p-4 text-[#475569]">
                {colA.institutionType} · {colA.cityName} {colA.establishedYear ? `(Est. ${colA.establishedYear})` : ''}
              </td>
              <td className="p-4 text-[#475569]">
                {colB.institutionType} · {colB.cityName} {colB.establishedYear ? `(Est. ${colB.establishedYear})` : ''}
              </td>
            </tr>
            <tr>
              <td className="p-4 font-semibold text-[#0f172a]">Courses Offered</td>
              <td className="p-4 text-[#475569]">{colA.courses.map((c) => c.degree).join(', ')}</td>
              <td className="p-4 text-[#475569]">{colB.courses.map((c) => c.degree).join(', ')}</td>
            </tr>
            {cmp.comparisonAxes.map((axis) => (
              <tr key={axis}>
                <td className="p-4 font-semibold text-[#0f172a]">{axis}</td>
                <td className="p-4 text-[#475569]">{renderAxisValue(axis, colA, statsA)}</td>
                <td className="p-4 text-[#475569]">{renderAxisValue(axis, colB, statsB)}</td>
              </tr>
            ))}
            <tr>
              <td className="p-4 font-semibold text-[#0f172a]">Official Website</td>
              <td className="p-4">
                {colA.officialWebsite ? (
                  <a
                    href={colA.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ff5522] hover:underline"
                  >
                    {colA.officialWebsite}
                  </a>
                ) : (
                  'Not available'
                )}
              </td>
              <td className="p-4">
                {colB.officialWebsite ? (
                  <a
                    href={colB.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ff5522] hover:underline"
                  >
                    {colB.officialWebsite}
                  </a>
                ) : (
                  'Not available'
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">Frequently Asked Questions (<span className="num-mono">{currentYear}</span>)</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="More Odisha college comparisons" className="space-y-3">
        <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">More Odisha College Comparisons</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          <Link
            href="/compare/"
            className="card-editorial-hover flex items-center justify-between bg-[#f8fafc] px-5 py-3.5 text-sm font-medium text-[#ff5522]"
          >
            <span>All Odisha College Comparisons</span>
            <span>&rarr;</span>
          </Link>
          {otherComparisons.map((item) => (
            <Link
              key={item.slug}
              href={item.fullSlug}
              className="card-editorial-hover flex items-center justify-between px-5 py-3.5 text-sm font-medium text-[#ff5522]"
            >
              <span>{smartTitle(item.primaryKeyword)}</span>
              <span>&rarr;</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
