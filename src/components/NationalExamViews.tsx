import Link from 'next/link';
import type { CompactCollegeInfo } from '@/lib/data/colleges';
import type { ExamData, ExamSpokeSection } from '@/lib/exams';
import type { NewsPost } from '@/lib/news';
import { buildCanonical, SITE_URL } from '@/lib/seo/meta';
import { buildBreadcrumbSchema, buildEventSchema, buildFaqSchema } from '@/lib/schema/jsonld';
import { Breadcrumbs } from './Breadcrumbs';
import { JsonLd } from './JsonLd';
import { CbseFaqAccordion } from './CbseFaqAccordion';
import { LatestNewsStrip } from './LatestNewsStrip';
import { CollegeCard } from './CollegeCard';
import { ExamLogo } from './ExamLogo';
import { EXAM_STATUS_BADGE } from './ExamsDirectoryClient';

const TIMELINE_DOT: Record<'completed' | 'active' | 'upcoming', string> = {
  completed: 'bg-[#15803d] ring-[#dcfce7]',
  active: 'bg-[#f35514] ring-[#ffe4d6]',
  upcoming: 'bg-[#94a3b8] ring-[#f1f5f9]',
};

const TIMELINE_LABEL: Record<'completed' | 'active' | 'upcoming', string> = {
  completed: 'text-[#15803d] bg-[#f0fdf4] border-[#bbf7d0]',
  active: 'text-[#c2410c] bg-[#fff3ee] border-[#ffcab8]',
  upcoming: 'text-[#475569] bg-[#f8fafc] border-[#e2e8f0]',
};

export function ExamSubNavTabs({
  slug,
  active,
}: {
  slug: string;
  active: 'overview' | ExamSpokeSection;
}) {
  const tabs: Array<{ id: 'overview' | ExamSpokeSection; label: string; href: string }> = [
    { id: 'overview', label: 'Overview', href: `/exams/${slug}/` },
    { id: 'dates', label: 'Dates', href: `/exams/${slug}/dates/` },
    { id: 'syllabus', label: 'Syllabus & Pattern', href: `/exams/${slug}/syllabus/` },
    { id: 'cutoff', label: 'Cutoffs & PYQs', href: `/exams/${slug}/cutoff/` },
    { id: 'accepting-colleges', label: 'Accepting Colleges', href: `/exams/${slug}/accepting-colleges/` },
  ];

  return (
    <nav
      aria-label="Exam hub section tabs"
      data-hscroll="true"
      className="chip-scroll sticky top-14 z-30 rounded-xl border border-[#e2e8f0] bg-white/95 px-2.5 py-2 shadow-[0_2px_8px_rgba(15,23,42,0.06)] backdrop-blur-sm md:top-[97px] lg:top-[105px]"
    >
      {tabs.map((tab) => {
        const isCurrent = tab.id === active;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            aria-current={isCurrent ? 'page' : undefined}
            className={`inline-flex min-h-[36px] shrink-0 items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              isCurrent
                ? 'border-[#f35514] bg-[#c2410c] text-white'
                : 'border-transparent bg-[#f1f5f9] text-[#0f172a] hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]'
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}

function buildUpcomingEventSchemas(exam: ExamData, canonical: string): Array<Record<string, unknown>> {
  const dated = exam.timeline.filter((item) => item.startDate && item.status !== 'completed');
  return dated.slice(0, 3).map((item) =>
    buildEventSchema({
      name: `${exam.shortName}: ${item.event}`,
      description: `${item.event} (${item.date}) — conducted by ${exam.conductingBody}.`,
      startDate: item.startDate!,
      url: canonical,
      organizerName: exam.conductingBody,
      organizerUrl: exam.officialUrl,
    }),
  );
}

export function ExamStepperTimeline({ exam }: { exam: ExamData }) {
  return (
    <ol className="space-y-3">
      {exam.timeline.map((step) => (
        <li
          key={step.event}
          className="flex items-start gap-3 rounded-xl border border-[#e2e8f0] bg-white p-3.5 sm:p-4"
        >
          <span
            aria-hidden="true"
            className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ring-4 ${TIMELINE_DOT[step.status]}`}
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-semibold text-[#0f172a]">{step.event}</div>
              <span
                className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${TIMELINE_LABEL[step.status]}`}
              >
                {step.status}
              </span>
            </div>
            <div className="num-mono mt-0.5 text-xs font-medium text-[#475569]">{step.date}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function NationalExamHubView({
  exam,
  latestNews,
  collegeCount,
}: {
  exam: ExamData;
  latestNews: NewsPost[];
  collegeCount: number;
}) {
  const canonical = buildCanonical(`/exams/${exam.slug}/`);
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Exams', url: buildCanonical('/exams/') },
    { name: exam.shortName, url: canonical },
  ];

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema(breadcrumbs),
    ...buildUpcomingEventSchemas(exam, canonical),
  ];
  if (exam.faqs.length > 0) schemas.push(buildFaqSchema(exam.faqs));

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className={`rounded-full border px-2.5 py-1 ${EXAM_STATUS_BADGE[exam.status]}`}>
                {exam.status}
              </span>
              <span className="rounded-full bg-[#f1f5f9] px-2.5 py-1 text-[#0f172a]">
                {exam.level} · {exam.category}
              </span>
              <span className="num-mono rounded-full bg-[#f8fafc] px-2.5 py-1 font-medium text-[#475569]">
                Updated <time dateTime={exam.lastUpdated}>{exam.lastUpdated}</time>
              </span>
            </div>

            <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
              {exam.name}: Dates, Syllabus, Pattern &amp; Accepting Colleges
            </h1>
          </div>

          <ExamLogo slug={exam.slug} name={exam.shortName} size="lg" priority />
        </div>

        <div className="mt-4 rounded-xl border border-[#ffcab8] bg-[#fff3ee]/70 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#c2410c]">
            Quick Answer
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#0f172a]">{exam.quickAnswer}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <a
            href={exam.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-cta-primary"
          >
            Official Portal ↗
          </a>
          {exam.estimatorTab && (
            <Link href="/tools/marks-percentile-estimator/" className="pill-cta-secondary">
              Marks-to-Percentile Estimator &rarr;
            </Link>
          )}
          {exam.relatedDirectoryHref && exam.relatedDirectoryLabel && (
            <Link href={exam.relatedDirectoryHref} className="pill-cta-secondary">
              {exam.relatedDirectoryLabel} &rarr;
            </Link>
          )}
        </div>
      </section>

      <ExamSubNavTabs slug={exam.slug} active="overview" />

      {latestNews.length > 0 && (
        <LatestNewsStrip
          posts={latestNews}
          heading={`Latest ${exam.shortName} Updates`}
          compact
        />
      )}

      <section aria-label={`${exam.shortName} Highlights`} className="space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          {exam.shortName} Highlights
        </h2>
        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-1/3">Parameter</th>
                <th>Verified Details</th>
              </tr>
            </thead>
            <tbody>
              {exam.highlights.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="text-left font-semibold text-[#0f172a]">
                    {row.label}
                  </th>
                  <td className="text-[#475569]">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label={`${exam.shortName} Timeline`} className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            {exam.shortName} Important Dates Timeline
          </h2>
          <Link href={`/exams/${exam.slug}/dates/`} className="text-xs font-semibold text-[#c2410c] hover:underline">
            View Full Dates Page &rarr;
          </Link>
        </div>
        <ExamStepperTimeline exam={exam} />
      </section>

      <section aria-label={`${exam.shortName} Exam Pattern`} className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            {exam.shortName} Exam Pattern
          </h2>
          <Link href={`/exams/${exam.slug}/syllabus/`} className="text-xs font-semibold text-[#c2410c] hover:underline">
            View Syllabus &amp; Pattern &rarr;
          </Link>
        </div>
        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Section / Paper</th>
                <th>Questions</th>
                <th>Marks / Weightage</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {exam.pattern.map((row) => (
                <tr key={row.section}>
                  <td className="font-semibold text-[#0f172a]">{row.section}</td>
                  <td className="num-mono text-[#475569]">{row.questions}</td>
                  <td className="num-mono font-semibold text-[#c2410c]">{row.marks}</td>
                  <td className="text-[#475569]">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {exam.syllabusOverview && exam.syllabusOverview.length > 0 && (
        <section aria-label={`${exam.shortName} Syllabus Summary`} className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              {exam.shortName} Core Syllabus Topics &amp; Subject Weightage
            </h2>
            <Link href={`/exams/${exam.slug}/syllabus/`} className="text-xs font-semibold text-[#c2410c] hover:underline">
              Full Syllabus Breakdown &rarr;
            </Link>
          </div>
          <div className="table-shell" data-hscroll="true">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject / Paper Group</th>
                  <th>Core Topics Tested</th>
                  <th>Weightage</th>
                </tr>
              </thead>
              <tbody>
                {exam.syllabusOverview.map((row) => (
                  <tr key={row.subject}>
                    <td className="font-semibold text-[#0f172a]">{row.subject}</td>
                    <td className="text-[#475569]">{row.topics}</td>
                    <td className="num-mono font-semibold text-[#c2410c]">{row.weightage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {exam.cutoffNotes && exam.cutoffNotes.length > 0 && (
        <section aria-label={`${exam.shortName} Cutoff Benchmarks`} className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              {exam.shortName} Qualifying &amp; Admission Benchmarks
            </h2>
            <Link href={`/exams/${exam.slug}/cutoff/`} className="text-xs font-semibold text-[#c2410c] hover:underline">
              Cutoffs &amp; Counselling Details &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {exam.cutoffNotes.map((c) => (
              <div key={c.category} className="card-editorial p-4">
                <div className="text-xs font-semibold text-[#475569]">{c.category}</div>
                <div className="num-mono mt-1 text-base font-semibold text-[#c2410c]">{c.benchmark}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">{c.notes}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {collegeCount > 0 && (
        <section className="card-editorial flex flex-wrap items-center justify-between gap-3 bg-[#f8fafc] p-5">
          <div>
            <h2 className="text-base font-semibold text-[#0f172a]">
              {collegeCount} Verified Colleges Accept {exam.shortName} in Our Directory
            </h2>
            <p className="mt-0.5 text-xs text-[#475569]">
              Compare verified tuition fees, NAAC/NIRF rankings, and placement packages.
            </p>
          </div>
          <Link href={`/exams/${exam.slug}/accepting-colleges/`} className="pill-cta-primary">
            View Accepting Colleges &rarr;
          </Link>
        </section>
      )}

      {exam.faqs.length > 0 && (
        <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3">
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            Frequently Asked Questions
          </h2>
          <CbseFaqAccordion items={exam.faqs} compact={false} defaultOpenFirst />
        </section>
      )}
    </div>
  );
}

const SECTION_LABEL: Record<ExamSpokeSection, string> = {
  dates: 'Important Dates',
  syllabus: 'Syllabus & Pattern',
  cutoff: 'Cutoffs & PYQs',
  'accepting-colleges': 'Accepting Colleges',
};

export function NationalExamSpokeView({
  exam,
  section,
  colleges,
}: {
  exam: ExamData;
  section: ExamSpokeSection;
  colleges: CompactCollegeInfo[];
}) {
  const canonical = buildCanonical(`/exams/${exam.slug}/${section}/`);
  const sectionLabel = SECTION_LABEL[section];
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Exams', url: buildCanonical('/exams/') },
    { name: exam.shortName, url: buildCanonical(`/exams/${exam.slug}/`) },
    { name: sectionLabel, url: canonical },
  ];

  const schemas: Array<Record<string, unknown>> = [buildBreadcrumbSchema(breadcrumbs)];
  if (section === 'dates') {
    schemas.push(...buildUpcomingEventSchemas(exam, canonical));
  }
  if (exam.faqs.length > 0) {
    schemas.push(buildFaqSchema(exam.faqs));
  }

  return (
    <div className="space-y-6">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className={`rounded-full border px-2.5 py-0.5 ${EXAM_STATUS_BADGE[exam.status]}`}>
                {exam.status}
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-2.5 py-0.5 font-medium text-[#475569]">
                Updated <time dateTime={exam.lastUpdated}>{exam.lastUpdated}</time>
              </span>
            </div>

            <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
              {exam.shortName} {sectionLabel}
            </h1>
          </div>

          <ExamLogo slug={exam.slug} name={exam.shortName} size="md" priority />
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569]">
          {exam.quickAnswer}
        </p>
      </section>

      <ExamSubNavTabs slug={exam.slug} active={section} />

      {section === 'dates' && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-[#0f172a]">
            {exam.shortName} Complete Schedule &amp; Deadlines
          </h2>
          <ExamStepperTimeline exam={exam} />
          <div className="table-shell" data-hscroll="true">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Schedule</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {exam.timeline.map((row) => (
                  <tr key={row.event}>
                    <td className="font-semibold text-[#0f172a]">{row.event}</td>
                    <td className="num-mono text-[#475569]">{row.date}</td>
                    <td className="capitalize text-[#0f172a]">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {section === 'syllabus' && (
        <section className="space-y-5">
          {exam.syllabusOverview && exam.syllabusOverview.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-[#0f172a]">
                {exam.shortName} Syllabus Overview
              </h2>
              <div className="table-shell" data-hscroll="true">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Subject / Group</th>
                      <th>Core Topics</th>
                      <th>Weightage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exam.syllabusOverview.map((row) => (
                      <tr key={row.subject}>
                        <td className="font-semibold text-[#0f172a]">{row.subject}</td>
                        <td className="text-[#475569]">{row.topics}</td>
                        <td className="num-mono font-semibold text-[#c2410c]">{row.weightage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#0f172a]">
              {exam.shortName} Exam Pattern
            </h2>
            <div className="table-shell" data-hscroll="true">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Section / Paper</th>
                    <th>Questions</th>
                    <th>Marks / Weightage</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {exam.pattern.map((row) => (
                    <tr key={row.section}>
                      <td className="font-semibold text-[#0f172a]">{row.section}</td>
                      <td className="num-mono text-[#475569]">{row.questions}</td>
                      <td className="num-mono font-semibold text-[#c2410c]">{row.marks}</td>
                      <td className="text-[#475569]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {section === 'cutoff' && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-[#0f172a]">
            {exam.shortName} Cutoff Benchmarks &amp; PYQ Preparation
          </h2>
          {exam.cutoffNotes && exam.cutoffNotes.length > 0 && (
            <div className="table-shell" data-hscroll="true">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Category / Tier</th>
                    <th>Reference Benchmark</th>
                    <th>Counselling Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {exam.cutoffNotes.map((row) => (
                    <tr key={row.category}>
                      <td className="font-semibold text-[#0f172a]">{row.category}</td>
                      <td className="num-mono font-semibold text-[#c2410c]">{row.benchmark}</td>
                      <td className="text-[#475569]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="card-editorial bg-[#f8fafc] p-5 text-sm text-[#475569]">
            Official past-year question papers, final answer keys, and round-wise closing ranks are published directly on{' '}
            <a
              href={exam.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#c2410c] hover:underline"
            >
              {new URL(exam.officialUrl).hostname} ↗
            </a>
            . Always validate category-wise opening and closing ranks from the latest counselling brochure before locking final preferences during seat allotment.
            {exam.estimatorTab && (
              <div className="mt-3">
                <Link href="/tools/marks-percentile-estimator/" className="pill-cta-primary">
                  Open Marks-to-Percentile Estimator &rarr;
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {(section === 'dates' || section === 'syllabus' || section === 'cutoff') && (
        <section className="card-editorial space-y-2 p-5">
          <h2 className="text-base font-semibold text-[#0f172a]">
            Official Verification Checklist for {exam.shortName}
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#475569]">
            <li>
              Download the latest information bulletin, syllabus PDF, and date revisions only from{' '}
              <a
                href={exam.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#c2410c] hover:underline"
              >
                {new URL(exam.officialUrl).hostname}
              </a>
              .
            </li>
            <li>Keep government photo ID, category/PwD certificates (if applicable), and recent passport photographs ready before the registration window closes.</li>
            <li>Review previous-year exam patterns, negative marking norms, and tie-breaking criteria early so mock practice matches official scoring.</li>
            <li>
              Explore{' '}
              <Link href={`/exams/${exam.slug}/accepting-colleges/`} className="font-semibold text-[#c2410c] hover:underline">
                verified colleges accepting {exam.shortName}
              </Link>{' '}
              and compare total course fees against placement outcomes before counselling begins.
            </li>
          </ul>
        </section>
      )}

      {section === 'accepting-colleges' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-[#0f172a]">
                Colleges Accepting {exam.shortName} ({colleges.length} Listed)
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Verified colleges from our structured directory that recognize {exam.shortName} scores for admission.
              </p>
            </div>
            {exam.relatedDirectoryHref && exam.relatedDirectoryLabel && (
              <Link href={exam.relatedDirectoryHref} className="text-xs font-semibold text-[#c2410c] hover:underline">
                {exam.relatedDirectoryLabel} &rarr;
              </Link>
            )}
          </div>

          {colleges.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {colleges.map((col) => (
                <CollegeCard
                  key={col.slug}
                  college={col}
                  priorityExams={exam.collegeFilterKey ? [exam.collegeFilterKey] : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="card-editorial p-6 text-sm text-[#475569]">
              <p>
                {exam.shortName} is a board or national-level exam whose participating colleges span across India. Explore our dedicated Odisha hubs below while nationwide institutional records continue to expand.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {exam.relatedDirectoryHref && exam.relatedDirectoryLabel && (
                  <Link href={exam.relatedDirectoryHref} className="pill-cta-primary">
                    {exam.relatedDirectoryLabel} &rarr;
                  </Link>
                )}
                <Link href="/colleges-odisha/" className="pill-cta-secondary">
                  Browse All 79 Colleges &rarr;
                </Link>
              </div>
            </div>
          )}
        </section>
      )}

      {exam.faqs.length > 0 && (
        <section aria-label="Frequently Asked Questions" className="space-y-3">
          <h2 className="text-xl font-semibold text-[#0f172a]">Frequently Asked Questions</h2>
          <CbseFaqAccordion items={exam.faqs} compact={false} />
        </section>
      )}

      <div className="text-xs text-[#475569]">
        Explore more exams:{' '}
        <Link href="/exams/" className="font-semibold text-[#c2410c] hover:underline">
          View All-India Exam Directory ({SITE_URL.replace('https://', '')}/exams/) &rarr;
        </Link>
      </div>
    </div>
  );
}
