import React from 'react';
import Link from 'next/link';
import type { CategorySeoArticle as CategorySeoArticleType, InlineSegment } from '@/lib/seo/category-articles';

function renderSegments(segments: InlineSegment[]) {
  return segments.map((seg, idx) =>
    typeof seg === 'string' ? (
      <React.Fragment key={idx}>{seg}</React.Fragment>
    ) : seg.href ? (
      <Link
        key={`${seg.href}-${idx}`}
        href={seg.href}
        className="font-semibold text-[#c2410c] hover:underline"
      >
        {seg.text}
      </Link>
    ) : (
      <React.Fragment key={idx}>{seg.text}</React.Fragment>
    ),
  );
}

interface CategorySeoArticleProps {
  article: CategorySeoArticleType;
}

export function CategorySeoArticle({ article }: CategorySeoArticleProps) {
  return (
    <article
      aria-label={article.title}
      className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-xs leading-relaxed text-[#475569] sm:text-sm"
    >
      <h2 className="text-base font-semibold tracking-tight text-[#0f172a] sm:text-lg">
        {article.title}
      </h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {article.sections.map((section) => (
          <section
            key={section.heading}
            className={`space-y-2.5 ${section.table ? 'lg:col-span-2' : ''}`}
          >
            <h3 className="text-sm font-semibold tracking-tight text-[#0f172a] sm:text-[15px]">
              {section.heading}
            </h3>
            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="leading-relaxed text-[#475569]">
                {renderSegments(para)}
              </p>
            ))}
            {section.table && (
              <div className="table-shell bg-white" data-hscroll="true">
                <table className="data-table">
                  <thead>
                    <tr>
                      {section.table.headers.map((head) => (
                        <th key={head}>{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={cIdx === 0 ? 'font-semibold text-[#0f172a]' : 'text-[#475569]'}
                          >
                            {renderSegments(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc space-y-1.5 pl-4 text-[#475569]">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="leading-relaxed">
                    {renderSegments(bullet)}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
