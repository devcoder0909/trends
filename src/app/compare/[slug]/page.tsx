import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  extractCollegeDisplayStats,
  getCollegeBySlug,
  getSeedHighlightsMap,
} from '@/lib/data/colleges';
import type { CollegeRecord } from '@/lib/data/types';
import {
  applySeoTokens,
  buildTitleCandidates,
  getComparisonBySlug,
  getComparisonPages,
  getFlatPageBySlug,
} from '@/lib/seo/pillars';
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
    type: 'article',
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
    return [exams ? `Exams: ${exams}` : null, auth ? `Authority: ${auth}` : null].filter(Boolean).join(' · ') || 'Not yet verified';
  }
  if (lower.includes('fee')) {
    return stats.feeSummary || college.fees.feeNotes || 'Not yet verified (check official website)';
  }
  if (lower.includes('placement') || lower.includes('roi') || lower.includes('package')) {
    return (
      stats.placementSummary ||
      college.placements.reportingNote ||
      'Not yet verified (refer to official NIRF / placement report)'
    );
  }
  if (lower.includes('hostel') || lower.includes('campus') || lower.includes('hospital') || lower.includes('clinical') || lower.includes('seat')) {
    const fac = college.facilities.value?.slice(0, 4).join(', ');
    return [stats.seatSummary, fac ? `Facilities: ${fac}` : null].filter(Boolean).join(' · ') || 'Not yet verified';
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

  const [colA, colB, seedMap, allComparisons, parentPillarPage] = await Promise.all([
    getCollegeBySlug(cmp.collegeSlugs[0]),
    getCollegeBySlug(cmp.collegeSlugs[1]),
    getSeedHighlightsMap(),
    getComparisonPages(),
    cmp.parentPillar ? getFlatPageBySlug(cmp.parentPillar.replace(/^\/+|\/+$/g, '')) : Promise.resolve(undefined),
  ]);

  if (!colA || !colB) notFound();

  const statsA = extractCollegeDisplayStats(colA, seedMap.get(colA.slug));
  const statsB = extractCollegeDisplayStats(colB, seedMap.get(colB.slug));

  const nameA = colA.shortName || colA.name;
  const nameB = colB.shortName || colB.name;

  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(cmp.fullSlug);
  const h1 = applySeoTokens(cmp.titleTemplate);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    ...(parentPillarPage
      ? [{ name: parentPillarPage.label, url: buildCanonical(`/${parentPillarPage.slug}/`) }]
      : [{ name: 'Colleges in Odisha', url: buildCanonical('/colleges-odisha/') }]),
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

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
            Side-by-Side Comparison
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{h1}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
          {applySeoTokens(cmp.metaDescriptionTemplate)}
        </p>
      </section>

      <section aria-label="Compared institution overview cards" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {[
          { col: colA, stats: statsA },
          { col: colB, stats: statsB },
        ].map(({ col, stats }) => {
          const cardShort = col.shortName || col.name;
          return (
            <div key={col.slug} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div>
                <div className="mb-2 flex flex-wrap gap-1.5 text-xs font-semibold">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-700">
                    {col.ownership}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-700">
                    {col.cityName}
                  </span>
                  {stats.nirfSummary && (
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-800">
                      {stats.nirfSummary}
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  <Link href={`/colleges/${col.slug}/`} className="hover:text-blue-700 hover:underline">
                    {col.name}
                  </Link>
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">{col.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <Link
                  href={`/colleges/${col.slug}/`}
                  className="text-sm font-semibold text-blue-700 hover:underline"
                >
                  Full {cardShort} Profile &rarr;
                </Link>
                <CollegeActions slug={col.slug} name={cardShort} />
              </div>
            </div>
          );
        })}
      </section>

      <section aria-label="Comparison matrix" className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
            <tr className="border-b border-slate-200">
              <th className="w-1/4 p-4">Comparison Parameter</th>
              <th className="w-[37.5%] p-4 text-slate-900">{nameA}</th>
              <th className="w-[37.5%] p-4 text-slate-900">{nameB}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="p-4 font-semibold text-slate-800">Institution Type &amp; City</td>
              <td className="p-4 text-slate-700">
                {colA.institutionType} · {colA.cityName} {colA.establishedYear ? `(Est. ${colA.establishedYear})` : ''}
              </td>
              <td className="p-4 text-slate-700">
                {colB.institutionType} · {colB.cityName} {colB.establishedYear ? `(Est. ${colB.establishedYear})` : ''}
              </td>
            </tr>
            <tr>
              <td className="p-4 font-semibold text-slate-800">Courses Offered</td>
              <td className="p-4 text-slate-700">{colA.courses.map((c) => c.degree).join(', ')}</td>
              <td className="p-4 text-slate-700">{colB.courses.map((c) => c.degree).join(', ')}</td>
            </tr>
            {cmp.comparisonAxes.map((axis) => (
              <tr key={axis}>
                <td className="p-4 font-semibold text-slate-800">{axis}</td>
                <td className="p-4 text-slate-700">{renderAxisValue(axis, colA, statsA)}</td>
                <td className="p-4 text-slate-700">{renderAxisValue(axis, colB, statsB)}</td>
              </tr>
            ))}
            <tr>
              <td className="p-4 font-semibold text-slate-800">Official Website</td>
              <td className="p-4">
                {colA.officialWebsite ? (
                  <a
                    href={colA.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 hover:underline"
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
                    className="text-blue-700 hover:underline"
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
        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions ({currentYear})</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="More Odisha college comparisons" className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">More Odisha College Comparisons</h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
          {parentPillarPage && (
            <Link
              href={`/${parentPillarPage.slug}/`}
              className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-800 hover:border-blue-400"
            >
              <span>{parentPillarPage.label} Guide</span>
              <span>&rarr;</span>
            </Link>
          )}
          {otherComparisons.map((item) => (
            <Link
              key={item.slug}
              href={item.fullSlug}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 hover:border-blue-400"
            >
              <span>{item.primaryKeyword.replace(/\b\w/g, (ch) => ch.toUpperCase())}</span>
              <span>&rarr;</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
