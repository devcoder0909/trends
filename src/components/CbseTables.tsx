import Link from 'next/link';
import { ExamLogo } from './ExamLogo';
import {
  CBSE_2026_27_SQP_CLASS10,
  CBSE_2026_27_SQP_CLASS12,
  CBSE_2027_CLASS10_DATESHEET,
  CBSE_2027_CLASS12_DATESHEET,
  CBSE_2027_HIGHLIGHTS,
  CBSE_2027_THEORY_PRACTICAL_SPLIT,
  CBSE_2027_TIMELINE,
  CBSE_2027_QUESTION_WEIGHTAGE,
  CBSE_AFTER_12TH_FUNNEL,
  type CbseDateSheetRow,
  type CbseSqpRow,
  type CbseTimelineRow,
} from '@/lib/seo/cbse-2027-data';

const STATUS_STYLE: Record<CbseTimelineRow['status'], string> = {
  Completed: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  Ongoing: 'border-[#ffcab8] bg-[#fff3ee] text-[#f35514]',
  Upcoming: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
  Expected: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
};

export function CbseHighlightsTable({ year }: { year: number }) {
  return (
    <div className="table-shell" data-hscroll="true">
      <table className="data-table">
        <caption className="sr-only">CBSE Board Exams {year} Highlights</caption>
        <thead>
          <tr>
            <th className="w-1/3">Parameter</th>
            <th>CBSE {year} Details</th>
          </tr>
        </thead>
        <tbody>
          {CBSE_2027_HIGHLIGHTS.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="text-left font-semibold text-[#0f172a]">
                {row.label}
              </th>
              <td className="text-[#475569]">
                {row.href ? (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#f35514] hover:underline"
                  >
                    {row.value} ↗
                  </a>
                ) : (
                  row.value
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CbseTimelineTable({ year }: { year: number }) {
  return (
    <div className="table-shell" data-hscroll="true">
      <table className="data-table">
        <caption className="sr-only">CBSE Board Exams {year} Important Dates Timeline</caption>
        <thead>
          <tr>
            <th>Event</th>
            <th className="whitespace-nowrap">Schedule</th>
            <th>Key Details</th>
            <th className="whitespace-nowrap">Status</th>
          </tr>
        </thead>
        <tbody>
          {CBSE_2027_TIMELINE.map((item) => (
            <tr key={item.event}>
              <td className="font-semibold text-[#0f172a]">{item.event}</td>
              <td className="num-mono whitespace-nowrap font-medium text-[#0f172a]">{item.date}</td>
              <td className="text-[#475569]">{item.details}</td>
              <td className="whitespace-nowrap">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_STYLE[item.status]}`}
                >
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DateSheetTableBlock({
  title,
  rows,
  footerHref,
  footerLabel,
}: {
  title: string;
  rows: CbseDateSheetRow[];
  footerHref?: string;
  footerLabel?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a]">{title}</h3>
        {footerHref && footerLabel && (
          <Link
            href={footerHref}
            className="text-xs font-semibold text-[#f35514] hover:underline"
          >
            {footerLabel} &rarr;
          </Link>
        )}
      </div>
      <div className="table-shell" data-hscroll="true">
        <table className="data-table">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              <th className="whitespace-nowrap">Exam Date</th>
              <th className="whitespace-nowrap">Subject Code</th>
              <th>Subject Name</th>
              <th className="whitespace-nowrap">Timing (IST)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${title}-${row.code}`}>
                <td className="num-mono whitespace-nowrap font-semibold text-[#0f172a]">
                  {row.date} <span className="font-normal text-[#475569]">({row.day})</span>
                </td>
                <td className="num-mono whitespace-nowrap font-medium text-[#f35514]">{row.code}</td>
                <td className="font-medium text-[#0f172a]">{row.subject}</td>
                <td className="num-mono whitespace-nowrap text-[#475569]">{row.timing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CbseDateSheetTables({
  year,
  showFullLink = true,
}: {
  year: number;
  showFullLink?: boolean;
}) {
  const linkHref = showFullLink ? '/cbse-board-date-sheet-class-10-12/' : undefined;
  return (
    <div className="space-y-5">
      <DateSheetTableBlock
        title={`CBSE Class 10 Date Sheet ${year} (Phase 1 Key Papers)`}
        rows={CBSE_2027_CLASS10_DATESHEET}
        footerHref={linkHref}
        footerLabel="View Full Date Sheet"
      />
      <DateSheetTableBlock
        title={`CBSE Class 12 Date Sheet ${year} (Core Stream Papers)`}
        rows={CBSE_2027_CLASS12_DATESHEET}
        footerHref={linkHref}
        footerLabel="View Full Date Sheet"
      />
      <p className="text-xs leading-relaxed text-[#475569]">
        Note: Core subject dates reflect the official schedule released on Nov 6, 2026. Cross-verify final subject codes, optional electives, and any amendments directly on{' '}
        <a
          href="https://www.cbse.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#f35514] hover:underline"
        >
          cbse.gov.in ↗
        </a>
        .
      </p>
    </div>
  );
}

function SqpTableBlock({ title, rows }: { title: string; rows: CbseSqpRow[] }) {
  return (
    <div className="space-y-2">
      <h3 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a]">{title}</h3>
      <div className="table-shell" data-hscroll="true">
        <table className="data-table">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              <th>Subject</th>
              <th className="whitespace-nowrap">Code</th>
              <th className="whitespace-nowrap">Marks Split</th>
              <th className="whitespace-nowrap">Official SQP &amp; Marking Scheme</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${title}-${row.code}`}>
                <td className="font-semibold text-[#0f172a]">{row.subject}</td>
                <td className="num-mono whitespace-nowrap text-[#475569]">{row.code}</td>
                <td className="num-mono whitespace-nowrap text-[#475569]">{row.split}</td>
                <td className="whitespace-nowrap">
                  <a
                    href={row.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-xs font-semibold text-[#f35514] transition hover:bg-[#ffe4d6]"
                  >
                    {row.portalLabel} ↗
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CbseSqpTables({ session }: { session: string }) {
  return (
    <div className="space-y-5">
      <SqpTableBlock
        title={`CBSE Class 10 Sample Papers & Marking Schemes (${session})`}
        rows={CBSE_2026_27_SQP_CLASS10}
      />
      <SqpTableBlock
        title={`CBSE Class 12 Sample Papers & Marking Schemes (${session})`}
        rows={CBSE_2026_27_SQP_CLASS12}
      />
    </div>
  );
}

export function CbseExamPatternTables({ year }: { year: number }) {
  return (
    <div className="space-y-5">
      <div className="table-shell" data-hscroll="true">
        <table className="data-table">
          <caption className="sr-only">CBSE {year} Theory Question Paper Weightage</caption>
          <thead>
            <tr>
              <th>Question Category</th>
              <th className="whitespace-nowrap">Weightage</th>
              <th>Question Formats Included</th>
              <th>Preparation Focus</th>
            </tr>
          </thead>
          <tbody>
            {CBSE_2027_QUESTION_WEIGHTAGE.map((row) => (
              <tr key={row.category}>
                <td className="font-semibold text-[#0f172a]">{row.category}</td>
                <td className="num-mono whitespace-nowrap font-semibold text-[#f35514]">{row.share}</td>
                <td className="text-[#475569]">{row.questionTypes}</td>
                <td className="text-[#475569]">{row.prepFocus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-shell" data-hscroll="true">
        <table className="data-table">
          <caption className="sr-only">CBSE {year} Theory vs Practical Marks Split</caption>
          <thead>
            <tr>
              <th>Subject Group</th>
              <th className="whitespace-nowrap">Marks Split</th>
              <th>Passing Rule</th>
              <th>Key Subjects</th>
            </tr>
          </thead>
          <tbody>
            {CBSE_2027_THEORY_PRACTICAL_SPLIT.map((row) => (
              <tr key={row.group}>
                <td className="font-semibold text-[#0f172a]">{row.group}</td>
                <td className="num-mono whitespace-nowrap font-medium text-[#0f172a]">{row.split}</td>
                <td className="text-[#475569]">{row.passNorm}</td>
                <td className="text-[#475569]">{row.examples}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CbseSummaryTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: [string, string, string];
  rows: Array<[string, string, string]>;
}) {
  return (
    <div className="table-shell" data-hscroll="true">
      <table className="data-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <td className="font-semibold text-[#0f172a]">{row[0]}</td>
              <td className="num-mono font-medium text-[#0f172a]">{row[1]}</td>
              <td className="text-[#475569]">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CbseAfter12thStrip({ year }: { year: number }) {
  return (
    <section
      aria-label="Upcoming entrance exams and top colleges after 12th in Odisha"
      className="card-editorial bg-[#f8fafc] p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.3px] text-[#0f172a] sm:text-xl">
            Upcoming Entrance Exams &amp; Top Colleges After 12th in Odisha (<span className="num-mono">{year}</span>)
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Connect your CBSE board scores directly to verified Odisha entrance cutoffs and college fee directories.
          </p>
        </div>
        <Link href="/colleges-odisha/" className="text-xs font-semibold text-[#c2410c] hover:underline">
          Explore All Odisha Colleges &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CBSE_AFTER_12TH_FUNNEL.map((item) => {
          const examSlugMatch = item.href.match(/^\/exams\/([^/]+)\//);
          const examSlug = examSlugMatch?.[1];
          return (
            <Link
              key={item.href}
              href={item.href}
              className="card-editorial-hover flex items-center justify-between gap-3 p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                {examSlug && <ExamLogo slug={examSlug} name={item.label} size="sm" />}
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-[#c2410c]">
                    {item.tag}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#0f172a]">{item.label}</div>
                  <div className="mt-0.5 truncate text-xs text-[#475569]">{item.detail}</div>
                </div>
              </div>
              <span aria-hidden="true" className="shrink-0 font-semibold text-[#c2410c]">
                &rarr;
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
