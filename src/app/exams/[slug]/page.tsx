import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getCompactColleges,
  getPublishedColleges,
  resolveCollegeSlug,
} from '@/lib/data/colleges';
import type { CollegeRecord } from '@/lib/data/types';
import {
  getEntranceExamBySlug,
  getEntranceExamHubs,
  getInteractiveTools,
  type EntranceExamHub,
  type InteractiveToolEntry,
} from '@/lib/seo/expansion';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { shouldNoindexForRecovery } from '@/lib/seo/recovery-pruning';
import { applySeoTokens, buildTitleCandidates } from '@/lib/seo/pillars';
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
import { DirectoryClient } from '@/components/DirectoryClient';
import { LatestNewsStrip } from '@/components/LatestNewsStrip';
import { NationalExamHubView } from '@/components/NationalExamViews';
import { getCollegesForExam, getAllExams, getExamBySlug } from '@/lib/exams';
import { getNewsByExamSlug, getNewsMatchingTags } from '@/lib/news';

export const dynamicParams = false;

const EXAM_LABELS: Record<string, string> = {
  ojee: 'OJEE',
  kiitee: 'KIITEE',
  saat: 'SAAT (SOA University)',
  'jee-main-odisha': 'JEE Main Odisha',
  'neet-ug-odisha': 'NEET UG Odisha',
  'xgmt-cat-xat-odisha': 'XGMT, CAT & XAT Odisha',
  'clat-odisha': 'CLAT Odisha',
  'ouat-entrance': 'OUAT Entrance',
};

const EXAM_TOOL_RELEVANCE: Record<string, string[]> = {
  ojee: ['tool-ojee-predictor', 'tool-fee-scholarship-roi'],
  'jee-main-odisha': ['tool-ojee-predictor', 'tool-fee-scholarship-roi'],
  kiitee: ['tool-fee-scholarship-roi', 'tool-ojee-predictor'],
  saat: ['tool-fee-scholarship-roi', 'tool-ojee-predictor'],
  'neet-ug-odisha': ['tool-neet-odisha-checker', 'tool-fee-scholarship-roi'],
  'xgmt-cat-xat-odisha': ['tool-ojee-predictor', 'tool-fee-scholarship-roi'],
  'clat-odisha': ['tool-fee-scholarship-roi', 'tool-sams-plus3-checker'],
  'ouat-entrance': ['tool-sams-plus3-checker', 'tool-fee-scholarship-roi'],
};

function formatExamLabel(slug: string): string {
  if (EXAM_LABELS[slug]) return EXAM_LABELS[slug];
  return slug
    .split('-')
    .map((word) =>
      ['ojee', 'kiitee', 'saat', 'jee', 'neet', 'ug', 'xgmt', 'cat', 'xat', 'clat', 'ouat'].includes(word)
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ');
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function buildExamTitleCandidates(exam: EntranceExamHub): string[] {
  const { currentYear } = getSeoYear();
  const examLabel = formatExamLabel(exam.slug);
  const primaryTitle = applySeoTokens(exam.titleTemplate);
  const generated = buildTitleCandidates(exam.titleTemplate);

  return Array.from(
    new Set([
      primaryTitle,
      ...generated.slice(0, 3),
      `${examLabel} ${currentYear} Odisha Colleges & Cutoffs`,
      `${examLabel} ${currentYear} Odisha Colleges`,
      ...generated.slice(3),
    ]),
  ).filter(Boolean);
}

function orderToolsForExam(examSlug: string, tools: InteractiveToolEntry[]): InteractiveToolEntry[] {
  const preferred = EXAM_TOOL_RELEVANCE[examSlug] ?? [];
  const preferredOrder = new Map(preferred.map((id, index) => [id, index]));
  return [...tools].sort((a, b) => {
    const aIdx = preferredOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER;
    const bIdx = preferredOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER;
    return aIdx - bIdx;
  });
}

export async function generateStaticParams() {
  const [odishaHubs, nationalExams] = await Promise.all([
    getEntranceExamHubs(),
    getAllExams(),
  ]);
  const seen = new Set<string>();
  return [...nationalExams.map((e) => e.slug), ...odishaHubs.map((exam) => exam.slug)]
    .filter((slug) => {
      if (seen.has(slug)) return false;
      seen.add(slug);
      return true;
    })
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const nationalExam = await getExamBySlug(slug);
  if (nationalExam) {
    const pathname = `/exams/${nationalExam.slug}/`;
    return buildNextMetadata({
      titleCandidates: [
        nationalExam.seoTitle || '',
        `${nationalExam.shortName}: Dates, Pattern & Colleges`,
        `${nationalExam.shortName} Dates, Syllabus & Cutoffs`,
      ].filter(Boolean),
      description: nationalExam.seoDescription || nationalExam.quickAnswer,
      pathname,
      noindex: shouldNoindexForRecovery(pathname),
      type: 'article',
    });
  }

  const exam = await getEntranceExamBySlug(slug);
  if (!exam) return {};

  return buildNextMetadata({
    titleCandidates: buildExamTitleCandidates(exam),
    description: applySeoTokens(exam.metaDescriptionTemplate),
    pathname: exam.fullSlug,
    noindex: shouldNoindexForRecovery(exam.fullSlug),
    type: 'article',
  });
}

export default async function EntranceExamHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const nationalExam = await getExamBySlug(slug);
  if (nationalExam) {
    const [latestNews, matchingColleges] = await Promise.all([
      getNewsByExamSlug(nationalExam.slug, nationalExam.newsTags ?? [nationalExam.shortName], 3),
      getCollegesForExam(nationalExam),
    ]);
    return (
      <NationalExamHubView
        exam={nationalExam}
        latestNews={latestNews}
        collegeCount={matchingColleges.length}
      />
    );
  }

  const [allRecords, allCompact, allExams, allTools] = await Promise.all([
    getPublishedColleges(),
    getCompactColleges(),
    getEntranceExamHubs(),
    getInteractiveTools(),
  ]);

  const exam = allExams.find((item) => item.slug === slug);
  if (!exam) notFound();

  const recordBySlug = new Map(allRecords.map((record) => [record.slug, record]));
  const compactBySlug = new Map(allCompact.map((compact) => [compact.slug, compact]));

  const seenSlugs = new Set<string>();
  const acceptingRecords: CollegeRecord[] = [];
  for (const rawSlug of exam.acceptingCollegeSlugs) {
    const resolved = recordBySlug.get(rawSlug) ?? recordBySlug.get(resolveCollegeSlug(rawSlug));
    if (resolved && !seenSlugs.has(resolved.slug)) {
      seenSlugs.add(resolved.slug);
      acceptingRecords.push(resolved);
    }
  }

  const acceptingCompact = acceptingRecords
    .map((record) => compactBySlug.get(record.slug))
    .filter((compact): compact is NonNullable<typeof compact> => Boolean(compact));

  const govtCount = acceptingCompact.filter(
    (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
  ).length;
  const pvtCount = acceptingCompact.filter((c) => c.ownership === 'Private').length;

  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const examLabel = formatExamLabel(exam.slug);
  const h1 = applySeoTokens(exam.titleTemplate);
  const description = applySeoTokens(exam.metaDescriptionTemplate);
  const canonical = buildCanonical(exam.fullSlug);
  const portalHost = getHostname(exam.officialPortal);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges in Odisha', url: buildCanonical('/colleges-odisha/') },
    { name: examLabel, url: canonical },
  ];

  const uniqueCourses = Array.from(new Set(acceptingCompact.flatMap((c) => c.courses))).slice(0, 8);
  const sampleCollegeNames = acceptingCompact.slice(0, 4).map((c) => c.shortName || c.name);

  const faqs: FaqItem[] = [
    {
      question: `How many verified Odisha colleges accept ${examLabel} in ${academicSession}?`,
      answer: `${acceptingCompact.length} verified Odisha institutions on this hub accept ${examLabel} scores (${govtCount} Government/Public and ${pvtCount} Private/Deemed), including ${sampleCollegeNames.join(', ')}.`,
    },
    {
      question: `Where can candidates check official ${examLabel} ${currentYear} dates, syllabus, and counselling?`,
      answer: `Official ${examLabel} notifications, application forms, admit cards, and counselling schedules are published at ${exam.officialPortal}. Always verify live round deadlines directly on the official portal.`,
    },
    {
      question: `Which degree courses are covered across ${examLabel}-accepting colleges in Odisha?`,
      answer: uniqueCourses.length > 0
        ? `Participating institutes offer verified programs across ${uniqueCourses.join(', ')}. Click any college profile below to inspect verified course intake, fees, and accreditations.`
        : `Participating Odisha institutes offer undergraduate and postgraduate programs verified on each individual college profile page.`,
    },
  ];

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema(breadcrumbs),
    buildDirectoryItemListSchema(h1, canonical, acceptingRecords, SITE_URL),
    buildFaqSchema(faqs),
    buildArticleSchema({
      headline: h1,
      description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
    }),
  ];

  const orderedTools = orderToolsForExam(exam.slug, allTools);
  const otherExams = allExams.filter((item) => item.slug !== exam.slug);
  const examTagMap: Record<string, string[]> = {
    ojee: ['OJEE'],
    kiitee: ['KIITEE'],
    saat: ['SAAT'],
    'jee-main-odisha': ['JEE', 'JEE Main'],
    'neet-ug-odisha': ['NEET', 'NEET-UG'],
    'xgmt-cat-xat-odisha': ['CAT', 'XAT', 'XGMT'],
    'clat-odisha': ['CLAT'],
    'ouat-entrance': ['OUAT'],
  };
  const examNews = await getNewsMatchingTags(examTagMap[exam.slug] ?? [examLabel], 3);

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#c2410c]">
            Odisha Entrance Exam Hub
          </span>
          <span className="num-mono rounded-full bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
            {acceptingCompact.length} Accepting Verified Colleges
          </span>
          <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#0f172a]">
            Govt: {govtCount} · Private/Deemed: {pvtCount}
          </span>
          <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">{h1}</h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{description}</p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={exam.officialPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#c2410c] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#9a3412]"
          >
            <span>Official Exam Portal ({portalHost})</span>
            <span aria-hidden="true">&#8599;</span>
          </a>

          {exam.secondaryKeywords.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {exam.secondaryKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full bg-[#f1f5f9] px-3 py-1 font-medium text-[#0f172a]"
                >
                  {kw}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section aria-label={`Verified Odisha colleges accepting ${examLabel}`} className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            Verified Odisha Colleges Accepting {examLabel} (<span className="num-mono">{currentYear}</span>)
          </h2>
          <span className="num-mono text-xs font-medium text-[#475569]">
            Ordered by curated relevance · {acceptingCompact.length} institutes
          </span>
        </div>

        <div className="card-editorial overflow-x-auto overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
              <tr className="border-b border-[#e2e8f0]">
                <th className="p-3.5">College</th>
                <th className="p-3.5">City</th>
                <th className="p-3.5">Ownership</th>
                <th className="p-3.5">NIRF / NAAC</th>
                <th className="p-3.5">Courses</th>
                <th className="p-3.5">Official Domain</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {acceptingCompact.map((college) => {
                const accreditationSummary = [
                  college.nirfSummary,
                  college.naacGrade ? `NAAC ${college.naacGrade}` : null,
                ]
                  .filter(Boolean)
                  .join(' · ');

                return (
                  <tr key={college.slug} className="hover:bg-[#f8fafc]">
                    <td className="p-3.5 font-semibold text-[#0f172a]">
                      <Link href={`/colleges/${college.slug}/`} className="text-[#c2410c] hover:underline">
                        {college.name}
                      </Link>
                    </td>
                    <td className="p-3.5 text-[#475569]">{college.cityName}</td>
                    <td className="p-3.5 text-[#475569]">{college.ownership}</td>
                    <td className="num-mono p-3.5 text-[#475569]">{accreditationSummary || '—'}</td>
                    <td className="p-3.5 text-[#475569]">
                      {college.courses.length > 0 ? college.courses.slice(0, 4).join(', ') : '—'}
                    </td>
                    <td className="p-3.5">
                      {college.officialWebsite ? (
                        <a
                          href={college.officialWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#c2410c] hover:underline"
                        >
                          {getHostname(college.officialWebsite)}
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
        </div>
      </section>

      <DirectoryClient colleges={acceptingCompact} heading="Filter Accepting Odisha Colleges" />

      {orderedTools.length > 0 && (
        <section aria-label="Related interactive predictors and calculators" className="space-y-3">
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">
            Interactive Predictors &amp; Fee Calculators (<span className="num-mono">{currentYear}</span>)
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {orderedTools.map((tool) => (
              <Link
                key={tool.id}
                href={tool.fullSlug}
                className="card-editorial-hover flex flex-col justify-between p-5"
              >
                <div>
                  <div className="text-sm font-semibold text-[#c2410c]">
                    {applySeoTokens(tool.titleTemplate)}
                  </div>
                  <p className="mt-1.5 text-xs text-[#475569]">
                    {applySeoTokens(tool.metaDescriptionTemplate)}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                  <span>Inputs: {tool.toolInputs.join(' · ')}</span>
                  <span className="font-medium text-[#c2410c]">Open Tool &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {otherExams.length > 0 && (
        <section aria-label="Other Odisha entrance exam hubs" className="space-y-3">
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">
            Explore Other Odisha Entrance Exam Hubs (<span className="num-mono">{currentYear}</span>)
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {otherExams.map((other) => (
              <Link
                key={other.id}
                href={other.fullSlug}
                className="card-editorial-hover flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-[#0f172a] hover:text-[#c2410c]"
              >
                <div>
                  <div>{formatExamLabel(other.slug)}</div>
                  <div className="num-mono text-xs font-normal text-[#475569]">
                    {other.acceptingCollegeSlugs.length} Verified Colleges · {getHostname(other.officialPortal)}
                  </div>
                </div>
                <span className="text-[#c2410c]">&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <LatestNewsStrip
        posts={examNews}
        heading={`Latest ${examLabel} News & Alerts`}
        compact
      />

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">Frequently Asked Questions (<span className="num-mono">{currentYear}</span>)</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
