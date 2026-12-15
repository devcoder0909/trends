import Link from 'next/link';
import type { BoardPillarRichContent, BoardRichTable } from '@/lib/seo/board-content';

interface BoardSeoSectionsProps {
  rich: BoardPillarRichContent;
  topicKeywords: string[];
  childrenAfterOverview?: React.ReactNode;
}

function RichDataTable({ id, table }: { id: string; table: BoardRichTable }) {
  return (
    <section id={id} aria-label={table.heading} className="space-y-3 scroll-mt-20">
      <div>
        <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{table.heading}</h2>
        <p className="mt-1 text-sm text-slate-600">{table.intro}</p>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
            <tr className="border-b border-slate-200">
              {table.columns.map((col) => (
                <th key={col} className="p-3.5">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {table.rows.map((row) => (
              <tr key={row[0]} className="hover:bg-slate-50">
                {row.map((cell, idx) => (
                  <td
                    key={`${row[0]}-${idx}`}
                    className={idx === 0 ? 'p-3.5 font-semibold text-slate-900' : 'p-3.5 text-slate-700'}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function BoardSeoSections({ rich, topicKeywords, childrenAfterOverview }: BoardSeoSectionsProps) {
  const tocLinks = [
    { href: '#overview', label: 'Overview & Topics' },
    { href: '#exam-pattern', label: 'Exam Pattern' },
    { href: '#grading-passing', label: 'Grading & Cutoffs' },
    { href: '#admission-pathways', label: 'College Pathways' },
    { href: '#faqs', label: 'FAQs' },
  ];

  return (
    <>
      <nav aria-label="On-page jump links" className="flex flex-wrap gap-2">
        {tocLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-blue-400 hover:text-blue-700"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <section aria-label="Board quick highlights" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {rich.quickFacts.map((fact) => (
          <div key={fact.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{fact.label}</div>
            <div className="mt-1 text-sm font-bold text-slate-900">{fact.value}</div>
          </div>
        ))}
      </section>

      <section id="overview" aria-label={rich.overviewHeading} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs scroll-mt-20">
        <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{rich.overviewHeading}</h2>
        <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-700">
          {rich.overviewParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        {topicKeywords.length > 0 && (
          <div className="mt-4 border-t border-slate-100 pt-3">
            <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Key Search Topics Covered on This Page
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topicKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {childrenAfterOverview}

      <RichDataTable id="exam-pattern" table={rich.patternTable} />

      <RichDataTable id="grading-passing" table={rich.secondaryTable} />

      {rich.crossBoardLinks.length > 0 && (
        <section aria-label="Cross-board comparison and guides" className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Compare CBSE, CHSE +2 &amp; BSE Odisha Boards</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {rich.crossBoardLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/40 px-4 py-3 text-sm font-semibold text-slate-900 shadow-2xs transition hover:border-indigo-400 hover:text-indigo-800"
              >
                <div>
                  <div>{link.title}</div>
                  <div className="text-xs font-normal text-slate-600">{link.subtitle}</div>
                </div>
                <span className="text-indigo-700">&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
