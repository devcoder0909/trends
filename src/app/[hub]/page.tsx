import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCompactColleges, getPublishedColleges } from '@/lib/data/colleges';
import { getRankingDirectoryPayload } from '@/lib/data/course-rankings';
import { getCbsePageBySlug, getUnifiedCbsePages } from '@/lib/seo/cbse';
import { getBoardPillarBySlug, getUnifiedBoardPillars } from '@/lib/seo/expansion';
import {
  getComparisonPages,
  getFlatPageBySlug,
  getUnifiedFlatPages,
} from '@/lib/seo/pillars';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildDirectoryItemListSchema,
  buildFaqSchema,
} from '@/lib/schema/jsonld';
import { buildHubSiloProfile } from '@/lib/seo/silos';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectoryClient } from '@/components/DirectoryClient';
import { RankingDirectoryClient } from '@/components/RankingDirectoryClient';
import { CbsePageView } from '@/components/CbsePageView';
import { ChseBseView } from '@/components/ChseBseView';
import { ScholarshipPortalView } from '@/components/ScholarshipPortalView';
import { getOdishaScholarshipDataset } from '@/lib/seo/scholarships';

interface RankingHubConfig {
  initialCourseKey: string;
  lockCity?: string;
  geographyLabel: string;
  initialOwnership?: 'All' | 'Government' | 'Private';
  initialSortBy?: 'merit' | 'lowest_fee' | 'highest_avg' | 'highest_pkg';
}

const RANKING_HUB_CONFIG: Record<string, RankingHubConfig> = {
  'colleges-bhubaneswar': { initialCourseKey: 'all', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'btech-colleges-bhubaneswar': { initialCourseKey: 'btech', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'mba-colleges-bhubaneswar': { initialCourseKey: 'mba', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'mca-colleges-bhubaneswar': { initialCourseKey: 'mca', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'bca-colleges-bhubaneswar': { initialCourseKey: 'bca', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'colleges-cuttack': { initialCourseKey: 'all', lockCity: 'Cuttack', geographyLabel: 'Cuttack' },
  'colleges-rourkela': { initialCourseKey: 'all', lockCity: 'Rourkela', geographyLabel: 'Rourkela' },
  'colleges-sambalpur': { initialCourseKey: 'all', lockCity: 'Sambalpur', geographyLabel: 'Sambalpur' },
  'colleges-berhampur': { initialCourseKey: 'all', lockCity: 'Berhampur', geographyLabel: 'Berhampur' },
  'colleges-balasore': { initialCourseKey: 'all', lockCity: 'Balasore', geographyLabel: 'Balasore' },
  'colleges-puri': { initialCourseKey: 'all', lockCity: 'Puri', geographyLabel: 'Puri' },
  'engineering-colleges-cuttack': { initialCourseKey: 'engineering', lockCity: 'Cuttack', geographyLabel: 'Cuttack' },
  'engineering-colleges-rourkela': { initialCourseKey: 'engineering', lockCity: 'Rourkela', geographyLabel: 'Rourkela' },
  'engineering-colleges-sambalpur': { initialCourseKey: 'engineering', lockCity: 'Sambalpur', geographyLabel: 'Sambalpur' },
  'engineering-colleges-berhampur': { initialCourseKey: 'engineering', lockCity: 'Berhampur', geographyLabel: 'Berhampur' },
  'colleges-odisha': { initialCourseKey: 'all', geographyLabel: 'Odisha' },
  'private-colleges-odisha': { initialCourseKey: 'all', geographyLabel: 'Odisha', initialOwnership: 'Private' },
  'government-colleges-odisha': { initialCourseKey: 'all', geographyLabel: 'Odisha', initialOwnership: 'Government' },
  'engineering-colleges-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha' },
  'btech-colleges-odisha': { initialCourseKey: 'btech', geographyLabel: 'Odisha' },
  'private-engineering-colleges-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha', initialOwnership: 'Private' },
  'government-engineering-colleges-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha', initialOwnership: 'Government' },
  'btech-colleges-odisha-low-fees': { initialCourseKey: 'btech', geographyLabel: 'Odisha', initialSortBy: 'lowest_fee' },
  'ojee-engineering-colleges-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha' },
  'top-10-engineering-colleges-in-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha' },
  'top-mtech-colleges-in-odisha': { initialCourseKey: 'mtech', geographyLabel: 'Odisha' },
  'polytechnic-colleges-in-odisha': { initialCourseKey: 'polytechnic', geographyLabel: 'Odisha' },
  'bca-colleges-odisha': { initialCourseKey: 'bca', geographyLabel: 'Odisha' },
  'mca-colleges-odisha': { initialCourseKey: 'mca', geographyLabel: 'Odisha' },
  'mba-colleges-odisha': { initialCourseKey: 'mba', geographyLabel: 'Odisha' },
  'mba-colleges-odisha-low-fees': { initialCourseKey: 'mba', geographyLabel: 'Odisha', initialSortBy: 'lowest_fee' },
  'ojee-mba-colleges-odisha': { initialCourseKey: 'mba', geographyLabel: 'Odisha' },
  'top-bba-colleges-in-odisha': { initialCourseKey: 'bba', geographyLabel: 'Odisha' },
  'bsc-colleges-odisha': { initialCourseKey: 'bsc', geographyLabel: 'Odisha' },
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const [pages, cbsePages, boardPages] = await Promise.all([
    getUnifiedFlatPages(),
    getUnifiedCbsePages(),
    getUnifiedBoardPillars(),
  ]);
  return [
    ...pages.map((page) => ({ hub: page.slug })),
    ...cbsePages.map((cbse) => ({ hub: cbse.slug })),
    ...boardPages.map((bp) => ({ hub: bp.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hub: string }>;
}): Promise<Metadata> {
  const { hub: slug } = await params;
  const page = await getFlatPageBySlug(slug);
  if (page) {
    return buildNextMetadata({
      titleCandidates: page.titleCandidates,
      description: page.description,
      pathname: `/${page.slug}/`,
      type: page.includeArticleSchema ? 'article' : 'website',
    });
  }

  const cbsePage = await getCbsePageBySlug(slug);
  if (cbsePage) {
    return buildNextMetadata({
      titleCandidates: cbsePage.titleCandidates,
      description: cbsePage.description,
      descriptionExtension: 'Official CBSE syllabus, SQP papers & Odisha admission routes.',
      pathname: `/${cbsePage.slug}/`,
      type: 'article',
    });
  }

  const boardPage = await getBoardPillarBySlug(slug);
  if (boardPage) {
    return buildNextMetadata({
      titleCandidates: boardPage.titleCandidates,
      description: boardPage.description,
      descriptionExtension: 'Official Odisha board routine, passing norms & SAMS portals.',
      pathname: `/${boardPage.slug}/`,
      type: 'article',
    });
  }

  return {};
}

function formatFactLabel(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export default async function HubDirectoryPage({
  params,
}: {
  params: Promise<{ hub: string }>;
}) {
  const { hub: slug } = await params;
  const page = await getFlatPageBySlug(slug);
  if (!page) {
    const [cbsePage, allCbse, boardPage, allBoard, allUnified] = await Promise.all([
      getCbsePageBySlug(slug),
      getUnifiedCbsePages(),
      getBoardPillarBySlug(slug),
      getUnifiedBoardPillars(),
      getUnifiedFlatPages(),
    ]);
    if (cbsePage) {
      return (
        <CbsePageView
          page={cbsePage}
          allCbsePages={allCbse}
          unifiedDirectoryPages={allUnified}
        />
      );
    }
    if (boardPage) {
      return (
        <ChseBseView
          page={boardPage}
          allBoardPillars={allBoard}
          unifiedDirectoryPages={allUnified}
        />
      );
    }
    notFound();
  }

  const [allRecords, allCompact, allUnified, allComparisons] = await Promise.all([
    getPublishedColleges(),
    getCompactColleges(),
    getUnifiedFlatPages(),
    getComparisonPages(),
  ]);

  const recordMap = new Map(allRecords.map((r) => [r.slug, r]));
  const compactMap = new Map(allCompact.map((c) => [c.slug, c]));
  const unifiedByPath = new Map(allUnified.map((p) => [`/${p.slug}/`, p]));

  const rankBySlug = new Map<string, number>();
  const orderedRecords = [];

  for (const ref of page.rankedRefs) {
    const rec = recordMap.get(ref.slug);
    if (rec && !rankBySlug.has(rec.slug)) {
      rankBySlug.set(rec.slug, ref.rank);
      orderedRecords.push(rec);
    }
  }

  if (page.hubDefinition) {
    for (const rec of allRecords) {
      if (!rankBySlug.has(rec.slug) && page.hubDefinition.filterFn(rec)) {
        orderedRecords.push(rec);
      }
    }
  }

  const orderedCompact = orderedRecords
    .map((r) => compactMap.get(r.slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const govtCount = orderedCompact.filter(
    (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
  ).length;
  const pvtCount = orderedCompact.filter((c) => c.ownership === 'Private').length;

  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(`/${page.slug}/`);

  const silo = buildHubSiloProfile(page, {
    collegeCount: orderedCompact.length,
    govtCount,
    pvtCount,
    topCollegeNames: orderedCompact.slice(0, 5).map((c) => c.shortName),
    currentYear,
    academicSession,
  });

  const breadcrumbs = silo.breadcrumbs;
  const hasRankedOrder = page.rankedRefs.length > 0;
  const faqs = silo.faqs;

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(breadcrumbs),
    buildDirectoryItemListSchema(page.h1, canonical, orderedRecords, SITE_URL),
    buildFaqSchema(faqs),
    buildArticleSchema({
      headline: page.h1,
      description: page.description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: silo.topicKeywords,
      aboutName: page.label,
    }),
  ];

  const pageCollegeSlugs = new Set(orderedCompact.map((c) => c.slug));
  const relatedComparisons = allComparisons
    .filter((cmp) => cmp.parentPillar === `/${page.slug}/` || cmp.collegeSlugs.some((s) => pageCollegeSlugs.has(s)))
    .slice(0, 4);

  const relatedPages = silo.siloSpokeSlugs
    .map((s) => unifiedByPath.get(`/${s}/`))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p) => p.slug !== page.slug);

  const factEntries = page.keyGroundedFacts ? Object.entries(page.keyGroundedFacts) : [];
  if (page.slug === 'ossp-odisha-scholarship-portal') {
    const scholarshipDataset = await getOdishaScholarshipDataset();
    return (
      <ScholarshipPortalView
        page={page}
        dataset={scholarshipDataset}
        colleges={orderedCompact}
        relatedPages={relatedPages}
      />
    );
  }

  const rankingConfig = RANKING_HUB_CONFIG[page.slug];
  const rankingPayload = rankingConfig ? await getRankingDirectoryPayload() : null;

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />

      {rankingConfig && rankingPayload ? (
        <RankingDirectoryClient
          colleges={rankingPayload.colleges}
          courseTabs={rankingPayload.courseTabs}
          initialCourseKey={rankingConfig.initialCourseKey}
          initialOwnership={rankingConfig.initialOwnership}
          initialSortBy={rankingConfig.initialSortBy}
          lockCity={rankingConfig.lockCity}
          geographyLabel={rankingConfig.geographyLabel}
          currentYear={currentYear}
          academicSession={academicSession}
          lastUpdatedDisplay={lastUpdatedDisplay}
          defaultHeader={true}
          pageH1={page.h1}
          siloBreadcrumbs={breadcrumbs.map((b) => ({ name: b.name, href: new URL(b.url).pathname }))}
        />
      ) : (
        <>
          <Breadcrumbs items={breadcrumbs} />

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
                {page.badgeLabel}
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
                {orderedCompact.length} Verified Colleges
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-slate-700">
                Govt: {govtCount} · Private/Deemed: {pvtCount}
              </span>
              <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
                Session {academicSession} · Updated {lastUpdatedDisplay}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {page.h1}
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">{page.description}</p>

            {page.defaultExams.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-semibold text-slate-700">Accepted Exams / Portals:</span>
                {page.defaultExams.map((exam) => (
                  <span
                    key={exam}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-slate-700"
                  >
                    {exam}
                  </span>
                ))}
              </div>
            )}
          </section>

          {factEntries.length > 0 && (
            <section
              aria-label="Verified counselling and policy facts"
              className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 shadow-xs"
            >
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                Official Norms, Seat Matrix &amp; Key Verified Facts ({currentYear})
              </h2>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {factEntries.map(([key, value]) => {
                  const isUrl = typeof value === 'string' && /^https?:\/\//i.test(value.trim());
                  return (
                    <div key={key} className="rounded-xl border border-blue-100 bg-white p-3.5 shadow-2xs">
                      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {formatFactLabel(key)}
                      </div>
                      <div className="mt-1 text-sm font-medium text-slate-900">
                        {isUrl ? (
                          <a
                            href={value.trim()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all text-blue-700 underline hover:text-blue-900"
                          >
                            {value.trim()}
                          </a>
                        ) : (
                          value
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section
            aria-label="Structured comparison table"
            className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs"
          >
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                <tr className="border-b border-slate-200">
                  {hasRankedOrder && <th className="p-3">Rank</th>}
                  <th className="p-3">College</th>
                  <th className="p-3">City</th>
                  <th className="p-3">Ownership</th>
                  <th className="p-3">NIRF / NAAC</th>
                  <th className="p-3">Entrance Exams</th>
                  <th className="p-3">Official Domain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {orderedCompact.map((c) => {
                  const rank = rankBySlug.get(c.slug);
                  return (
                    <tr key={c.slug} className="hover:bg-slate-50">
                      {hasRankedOrder && (
                        <td className="p-3 font-bold text-slate-700">
                          {rank ? `#${rank}` : '—'}
                        </td>
                      )}
                      <td className="p-3 font-semibold text-slate-900">
                        <Link href={`/colleges/${c.slug}/`} className="text-blue-700 hover:underline">
                          {c.shortName}
                        </Link>
                      </td>
                      <td className="p-3 text-slate-700">{c.cityName}</td>
                      <td className="p-3 text-slate-700">{c.ownership}</td>
                      <td className="p-3 text-slate-700">
                        {[c.nirfSummary, c.naacGrade ? `NAAC ${c.naacGrade}` : null]
                          .filter(Boolean)
                          .join(' · ') || '—'}
                      </td>
                      <td className="p-3 text-slate-700">{c.exams.slice(0, 3).join(', ') || '—'}</td>
                      <td className="p-3">
                        {c.officialWebsite ? (
                          <a
                            href={c.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 hover:underline"
                          >
                            {new URL(c.officialWebsite).hostname}
                          </a>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <DirectoryClient
            colleges={orderedCompact}
            lockCity={page.lockedCity}
            heading={`Filter ${page.label}`}
          />
        </>
      )}

      <section aria-label="Silo overview and covered search topics" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">
          {silo.siloName} Overview &amp; Key Search Topics ({academicSession})
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{silo.overviewSummary}</p>
        {silo.topicKeywords.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {silo.topicKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
              >
                {kw}
              </span>
            ))}
          </div>
        )}
      </section>

      {relatedComparisons.length > 0 && (
        <section aria-label="Head-to-head college comparisons">
          <h2 className="mb-3 text-lg font-bold text-slate-900">
            Head-to-Head College Comparisons ({currentYear})
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {relatedComparisons.map((cmp) => (
              <Link
                key={cmp.slug}
                href={cmp.fullSlug}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 shadow-2xs hover:border-blue-400"
              >
                <span>{cmp.primaryKeyword.replace(/\b\w/g, (ch) => ch.toUpperCase())}</span>
                <span>&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3">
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

      {relatedPages.length > 0 && (
        <section aria-label="Related silo directories">
          <h2 className="mb-3 text-lg font-bold text-slate-900">
            Explore Within {silo.siloName} &amp; Related Guides
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {relatedPages.map((rp) => (
              <Link
                key={rp.slug}
                href={`/${rp.slug}/`}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 hover:border-blue-400"
              >
                <span>{rp.label}</span>
                <span>&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
