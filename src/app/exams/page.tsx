import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllExams } from '@/lib/exams';
import { getEntranceExamHubs } from '@/lib/seo/expansion';
import { applySeoTokens } from '@/lib/seo/pillars';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildSimpleItemListSchema } from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { ExamsDirectoryClient, type ExamDirectoryCard } from '@/components/ExamsDirectoryClient';

export async function generateMetadata(): Promise<Metadata> {
  const { admissionYear } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `All-India Entrance Exams ${admissionYear}: Dates & Syllabus`,
      `Top India Exams ${admissionYear}: JEE, NEET, CUET & GATE`,
    ],
    description: `All-India Exam Hub ${admissionYear}: verified dates, status, syllabus, pattern, cutoffs & accepting colleges for JEE Main, NEET UG, CUET, GATE, CLAT & CBSE.`,
    pathname: '/exams/',
    type: 'website',
  });
}

export default async function ExamsDirectoryPage() {
  const [nationalExams, odishaExams] = await Promise.all([
    getAllExams(),
    getEntranceExamHubs(),
  ]);
  const { admissionYear } = getSeoYear();
  const canonical = buildCanonical('/exams/');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Exams', url: canonical },
  ];

  const cards: ExamDirectoryCard[] = nationalExams.map((e) => ({
    slug: e.slug,
    name: e.name,
    shortName: e.shortName,
    category: e.category,
    conductingBody: e.conductingBody,
    level: e.level,
    status: e.status,
    nextKeyDate: e.nextKeyDate,
    quickAnswer: e.quickAnswer,
    hasCollegesSpoke: Boolean(e.collegeFilterKey),
  }));

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `All-India & State Entrance Exams ${admissionYear}`,
      canonical,
      [
        ...nationalExams.map((e) => ({ name: e.shortName, url: buildCanonical(`/exams/${e.slug}/`) })),
        ...odishaExams.map((o) => ({ name: applySeoTokens(o.titleTemplate), url: buildCanonical(o.fullSlug) })),
      ],
    ),
  ];

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#f35514]">
            All-India Exam Hub
          </span>
          <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 font-medium text-[#475569]">
            {nationalExams.length} National · {odishaExams.length} Odisha Hubs
          </span>
        </div>

        <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
          All-India Entrance Exams <span className="num-mono">{admissionYear}</span>: Dates, Syllabus, Pattern &amp; Accepting Colleges
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
          Verified timelines, conducting authorities, exam patterns, cutoff benchmarks, live status badges, and direct links to accepting colleges across India and Odisha.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          <Link href="/tools/marks-percentile-estimator/" className="pill-cta-primary">
            JEE &amp; NEET Marks-to-Percentile Estimator &rarr;
          </Link>
          <Link href="/news/" className="pill-cta-secondary">
            Latest Exam Alerts
          </Link>
          <Link href="/colleges-odisha/" className="pill-cta-secondary">
            Browse Colleges
          </Link>
        </div>
      </section>

      <ExamsDirectoryClient exams={cards} />

      {/* Existing Odisha State & University Exam Hubs */}
      <section aria-label="Odisha State and University Entrance Exam Hubs" className="space-y-3">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            Odisha State &amp; University Entrance Exam Hubs
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Dedicated state counselling and university entrance guides linked directly to participating Odisha institutions.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {odishaExams.map((ox) => (
            <Link
              key={ox.slug}
              href={ox.fullSlug}
              className="card-editorial-hover flex flex-col justify-between p-4"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">
                  Odisha Hub
                </div>
                <div className="mt-1 text-sm font-semibold text-[#0f172a]">
                  {applySeoTokens(ox.titleTemplate)}
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <span className="num-mono text-[#475569]">{ox.acceptingCollegeSlugs.length} colleges</span>
                <span className="font-semibold text-[#f35514]">Open &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
