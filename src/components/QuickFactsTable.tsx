import React from 'react';

export interface QuickFactRow {
  label: string;
  value: string;
  href?: string | null;
  isExternal?: boolean;
}

interface QuickFactsTableProps {
  title?: string;
  sessionLabel: string;
  rows: QuickFactRow[];
}

export function QuickFactsTable({
  title = 'Quick Facts at a Glance',
  sessionLabel,
  rows,
}: QuickFactsTableProps) {
  if (rows.length === 0) return null;

  return (
    <section aria-label={title} className="table-shell">
      <div className="flex items-center justify-between border-b border-[#f1f5f9] bg-[#f8fafc] px-4 py-2.5 sm:px-5">
        <h2 className="text-sm font-semibold tracking-[-0.1px] text-[#0f172a] sm:text-base">
          {title}
        </h2>
        <span className="num-mono rounded-full border border-[#e2e8f0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#475569]">
          {sessionLabel}
        </span>
      </div>
      <table className="data-table">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr>
            <th className="w-1/3">Parameter</th>
            <th>Verified Details</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="text-left font-semibold text-[#0f172a]">
                {row.label}
              </th>
              <td className="text-[#475569]">
                {row.href ? (
                  row.isExternal ? (
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#ff5522] hover:underline"
                    >
                      {row.value}
                    </a>
                  ) : (
                    <a href={row.href} className="font-semibold text-[#ff5522] hover:underline">
                      {row.value}
                    </a>
                  )
                ) : (
                  row.value
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
