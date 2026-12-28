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
import { shouldNoindexForRecovery } from '@/lib/seo/recovery-pruning';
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
    noindex: shouldNoindexForRecovery(cmp.fullSlug),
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
      question: `Which college has lower total fees and better ROI: ${nameA} or ${nameB}?`,
      answer: `${nameA} (${colA.ownership}) lists fees of ${statsA.feeSummary || colA.fees.feeNotes || 'disclosed per course schedule'}${statsA.placementSummary ? ` with ${statsA.placementSummary}` : ''}, compared to ${nameB} (${colB.ownership}) at ${statsB.feeSummary || colB.fees.feeNotes || 'disclosed per course schedule'}${statsB.placementSummary ? ` and ${statsB.placementSummary}` : ''}. Verify official fee breakdowns on ${colA.officialWebsite || 'official portals'}.`,
    },
    {
      question: `How do ${nameA} and ${nameB} compare on NIRF 2025 rank and NAAC accreditation?`,
      answer: `${nameA} holds ${[statsA.nirfSummary, statsA.naacGrade ? `NAAC ${statsA.naacGrade}` : null].filter(Boolean).join(', ') || `${colA.institutionType} recognition`} in ${colA.cityName}, whereas ${nameB} holds ${[statsB.nirfSummary, statsB.naacGrade ? `NAAC ${statsB.naacGrade}` : null].filter(Boolean).join(', ') || `${colB.institutionType} recognition`} in ${colB.cityName}.`,
    },
    {
      question: `Which entrance exams are accepted by ${nameA} and ${nameB} for ${academicSession}?`,
      answer: `${nameA} admits students via ${(colA.admission.acceptedExams.value || []).join(', ') || 'official entrance norms'}, while ${nameB} accepts ${(colB.admission.acceptedExams.value || []).join(', ') || 'official entrance norms'}. Confirm round-wise counselling cutoffs on ${colA.admission.admissionAuthority.value || 'official state/central portals'}.`,
    },
  ];

  const coreRows: Array<{ label: string; a: string; b: string }> = [
    {
      label: 'Total Fees',
      a: statsA.feeSummary || colA.fees.feeNotes || 'Refer to official fee schedule',
      b: statsB.feeSummary || colB.fees.feeNotes || 'Refer to official fee schedule',
    },
    {
      label: 'NIRF 2025 Rank & NAAC',
      a: [statsA.nirfSummary, statsA.naacGrade ? `NAAC ${statsA.naacGrade}` : null, colA.ownership].filter(Boolean).join(' · ') || colA.ownership,
      b: [statsB.nirfSummary, statsB.naacGrade ? `NAAC ${statsB.naacGrade}` : null, colB.ownership].filter(Boolean).join(' · ') || colB.ownership,
    },
    {
      label: 'Placements & Median / Avg Package',
      a: statsA.placementSummary || colA.placements.reportingNote || 'Published per placement cycle',
      b: statsB.placementSummary || colB.placements.reportingNote || 'Published per placement cycle',
    },
    {
      label: 'Entrance Exam & Admission Authority',
      a: renderAxisValue('entrance exam', colA, statsA),
      b: renderAxisValue('entrance exam', colB, statsB),
    },
    {
      label: 'Campus, Location & Facilities',
      a: `${colA.cityName}, Odisha${colA.establishedYear ? ` (Est. ${colA.establishedYear})` : ''}${colA.facilities.value?.length ? ` · ${colA.facilities.value.slice(0, 4).join(', ')}` : ''}`,
      b: `${colB.cityName}, Odisha${colB.establishedYear ? ` (Est. ${colB.establishedYear})` : ''}${colB.facilities.value?.length ? ` · ${colB.facilities.value.slice(0, 4).join(', ')}` : ''}`,
    },
  ];

  const extraAxes = cmp.comparisonAxes.filter((axis) => {
    const lower = axis.toLowerCase();
    return (
      !lower.includes('verdict') &&
      !lower.includes('fee') &&
      !lower.includes('nirf') &&
      !lower.includes('placement') &&
      !lower.includes('entrance') &&
      !lower.includes('exam') &&
      !lower.includes('campus')
    );
  });

  const verdictSummary = `Choose ${nameA} (${colA.ownership}, ${colA.cityName}) if you prioritise ${[statsA.nirfSummary, statsA.naacGrade ? `NAAC ${statsA.naacGrade}` : null, colA.highlights[0]].filter(Boolean).slice(0, 2).join(' and ')} via ${(colA.admission.acceptedExams.value || []).slice(0, 2).join('/') || 'merit counselling'}${statsA.feeSummary ? ` (${statsA.feeSummary})` : ''}. Prefer ${nameB} (${colB.ownership}, ${colB.cityName}) if you seek ${[statsB.nirfSummary, statsB.naacGrade ? `NAAC ${statsB.naacGrade}` : null, colB.highlights[0]].filter(Boolean).slice(0, 2).join(' and ')} via ${(colB.admission.acceptedExams.value || []).slice(0, 2).join('/') || 'merit counselling'}${statsB.feeSummary ? ` (${statsB.feeSummary})` : ''}.`;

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
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#c2410c]">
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
                      <Link href={`/colleges/${col.slug}/`} className="hover:text-[#c2410c] hover:underline">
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
                  className="text-sm font-medium text-[#c2410c] hover:underline"
                >
                  Full {cardShort} Profile &rarr;
                </Link>
                <CollegeActions slug={col.slug} name={cardShort} />
              </div>
            </div>
          );
        })}
      </section>

      <section aria-label="Comparison verdict summary" className="card-editorial border-[#ffcab8] bg-[#fff9f7] p-5 sm:p-6">
        <h2 className="text-base font-semibold tracking-[-0.1px] text-[#0f172a] sm:text-lg">
          Verdict Summary: {nameA} vs {nameB} ({academicSession})
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{verdictSummary}</p>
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
            {coreRows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="p-4 text-left font-semibold text-[#0f172a]">{row.label}</th>
                <td className="p-4 text-[#475569]">{row.a}</td>
                <td className="p-4 text-[#475569]">{row.b}</td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="p-4 text-left font-semibold text-[#0f172a]">Courses Offered</th>
              <td className="p-4 text-[#475569]">{colA.courses.map((c) => c.degree).join(', ')}</td>
              <td className="p-4 text-[#475569]">{colB.courses.map((c) => c.degree).join(', ')}</td>
            </tr>
            {extraAxes.map((axis) => (
              <tr key={axis}>
                <th scope="row" className="p-4 text-left font-semibold text-[#0f172a]">{axis}</th>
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
                    className="text-[#c2410c] hover:underline"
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
                    className="text-[#c2410c] hover:underline"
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

      {cmp.slug === 'kiit-vs-soa-university' && (
        <section
          aria-label="Dedicated ITER Engineering Hub link"
          className="card-editorial border-[#ffcab8] bg-[#fff3ee]/70 p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9a3412]">
                Engineering Campus Breakdown (ITER = SOA Engineering)
              </div>
              <p className="mt-1 text-sm text-[#0f172a]">
                Want branch-wise tuition vs hostel split and NIRF #22 Engineering placement details for SOA&apos;s engineering faculty? Explore{' '}
                <strong>ITER Bhubaneswar (SOA University)</strong> alongside Silicon University, OUTR, and CV Raman Global.
              </p>
            </div>
            <Link
              href="/colleges/soa-university-iter-bhubaneswar/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#c2410c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
            >
              <span>View ITER Bhubaneswar Hub &rarr;</span>
            </Link>
          </div>
        </section>
      )}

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
            className="card-editorial-hover flex items-center justify-between bg-[#f8fafc] px-5 py-3.5 text-sm font-medium text-[#c2410c]"
          >
            <span>All Odisha College Comparisons</span>
            <span>&rarr;</span>
          </Link>
          {otherComparisons.map((item) => (
            <Link
              key={item.slug}
              href={item.fullSlug}
              className="card-editorial-hover flex items-center justify-between px-5 py-3.5 text-sm font-medium text-[#c2410c]"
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
