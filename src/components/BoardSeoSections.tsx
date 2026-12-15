import Link from 'next/link';
import type { BoardPillarRichContent, BoardRichTable } from '@/lib/seo/board-content';

interface BoardSeoSectionsProps {
  rich: BoardPillarRichContent;
  topicKeywords: string[];
  childrenAfterOverview?: React.ReactNode;
}

function RichDataTable({ id, table }: { id: string; table: BoardRichTable }) {
  return (
    <section id={id} aria-label={table.heading} className="space-y-3 scroll-mt-24">
      <div>
        <h2 className="text-lg font-semibold tracking-[-0.4px] text-[#0f172a] sm:text-xl">{table.heading}</h2>
        <p className="mt-1 text-sm text-[#475569]">{table.intro}</p>
      </div>
      <div className="card-editorial overflow-x-auto overflow-hidden">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
            <tr className="border-b border-[#e2e8f0]">
              {table.columns.map((col) => (
                <th key={col} className="p-3.5">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2e8f0]">
            {table.rows.map((row) => (
              <tr key={row[0]} className="hover:bg-[#f8fafc]">
                {row.map((cell, idx) => (
                  <td
                    key={`${row[0]}-${idx}`}
                    className={idx === 0 ? 'p-3.5 font-semibold text-[#0f172a]' : 'p-3.5 text-[#475569]'}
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
            className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#0f172a] transition hover:bg-[#e2e8f0]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <section aria-label="Board quick highlights" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {rich.quickFacts.map((fact) => (
          <div key={fact.label} className="card-editorial p-4">
            <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">{fact.label}</div>
            <div className="num-mono mt-1.5 text-sm font-medium text-[#0f172a]">{fact.value}</div>
          </div>
        ))}
      </section>

      <section id="overview" aria-label={rich.overviewHeading} className="card-editorial scroll-mt-24 p-6">
        <h2 className="text-lg font-semibold tracking-[-0.4px] text-[#0f172a] sm:text-xl">{rich.overviewHeading}</h2>
        <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#475569]">
          {rich.overviewParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        {topicKeywords.length > 0 && (
          <div className="mt-4 border-t border-[#e2e8f0] pt-3.5">
            <div className="mb-2 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
              Key Search Topics Covered on This Page
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topicKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-medium text-[#0f172a]"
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
        <section aria-label={rich.crossHeading} className="space-y-3">
          <h2 className="text-lg font-semibold tracking-[-0.4px] text-[#0f172a]">{rich.crossHeading}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {rich.crossBoardLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="card-editorial-hover flex items-center justify-between bg-[#f8fafc] px-5 py-4 text-sm font-semibold text-[#0f172a] hover:text-[#0f766e]"
              >
                <div>
                  <div>{link.title}</div>
                  <div className="text-xs font-normal text-[#475569]">{link.subtitle}</div>
                </div>
                <span className="text-[#0f766e]">&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
