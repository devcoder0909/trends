'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useDirectory } from './DirectoryProvider';
import { CollegeLogo } from './CollegeLogo';

export function CompareBar() {
  const {
    allColleges,
    shortlistedSlugs,
    compareSlugs,
    compareDrawerOpen,
    setCompareDrawerOpen,
    toggleCompare,
    toggleShortlist,
    clearCompare,
  } = useDirectory();

  const [shortlistOpen, setShortlistOpen] = useState(false);

  const compareItems = compareSlugs
    .map((slug) => allColleges.find((c) => c.slug === slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const shortlistItems = shortlistedSlugs
    .map((slug) => allColleges.find((c) => c.slug === slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  if (compareItems.length === 0 && shortlistItems.length === 0) {
    return null;
  }

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e2e8f0] bg-white text-[#0f172a] shadow-[0_4px_12px_rgba(15,23,42,0.08)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {shortlistItems.length > 0 && (
              <button
                type="button"
                onClick={() => setShortlistOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                <span>Saved Shortlist (<span className="num-mono">{shortlistItems.length}</span>)</span>
              </button>
            )}

            {compareItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#475569]">
                  Compare (<span className="num-mono">{compareItems.length}/3</span>):
                </span>
                {compareItems.map((c) => (
                  <span
                    key={c.slug}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3 py-1 text-xs font-semibold text-[#ff5522]"
                  >
                    {c.shortName}
                    <button
                      type="button"
                      onClick={() => toggleCompare(c.slug)}
                      aria-label={`Remove ${c.shortName} from compare`}
                      className="text-[#ff5522] hover:text-[#0f172a]"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {compareItems.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearCompare}
                className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#475569] transition hover:bg-[#f1f5f9] hover:text-[#0f172a]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareDrawerOpen(true)}
                disabled={compareItems.length < 2}
                className="rounded-lg bg-[#ff5522] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#e04416] disabled:cursor-not-allowed disabled:bg-[#94a3b8]"
              >
                {compareItems.length < 2 ? 'Select 1 more to compare' : 'Compare Side-by-Side'}
              </button>
            </div>
          )}
        </div>

        {shortlistOpen && shortlistItems.length > 0 && (
          <div className="border-t border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-[#0f172a]">
            <div className="mx-auto max-w-7xl px-0 sm:px-2 lg:px-4">
              <div className="mb-2 flex items-center justify-between">
                <strong className="text-xs font-semibold uppercase tracking-[0.3px] text-[#64748b]">
                  Saved Colleges (Browser Shortlist)
                </strong>
                <button
                  type="button"
                  onClick={() => setShortlistOpen(false)}
                  className="text-xs font-semibold text-[#475569] hover:text-[#0f172a]"
                >
                  Close
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {shortlistItems.map((c) => (
                  <div
                    key={c.slug}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs"
                  >
                    <Link href={`/colleges/${c.slug}/`} className="font-semibold text-[#ff5522] hover:underline">
                      {c.shortName} ({c.cityName})
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleShortlist(c.slug)}
                      aria-label={`Remove ${c.shortName} from saved shortlist`}
                      className="text-[#64748b] hover:text-[#0f172a]"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {compareDrawerOpen && compareItems.length >= 2 && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-side college comparison"
        >
          <div className="max-h-[90vh] w-full max-w-5xl overflow-auto rounded-t-2xl border border-[#e2e8f0] bg-white p-6 shadow-[0_4px_12px_rgba(15,23,42,0.08)] sm:rounded-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#e2e8f0] pb-3.5">
              <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0f172a]">Side-by-Side College Comparison</h2>
              <button
                type="button"
                onClick={() => setCompareDrawerOpen(false)}
                className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] hover:bg-[#f1f5f9]"
              >
                Close
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#e2e8f0]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e2e8f0] bg-[#f1f5f9]">
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-[0.3px] text-[#1e293b]">Attribute</th>
                    {compareItems.map((c) => (
                      <th key={c.slug} className="p-3.5 font-semibold text-[#0f172a]">
                        <Link
                          href={`/colleges/${c.slug}/`}
                          onClick={() => setCompareDrawerOpen(false)}
                          className="inline-flex items-center gap-2 text-[#ff5522] hover:underline"
                        >
                          <CollegeLogo
                            name={c.name}
                            shortName={c.shortName}
                            logoUrl={c.logoUrl}
                            ownership={c.ownership}
                            size="xs"
                          />
                          <span>{c.shortName}</span>
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">City &amp; District</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0f172a]">{c.cityName}, {c.district}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">Ownership</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0f172a]">{c.ownership} · {c.institutionType}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">NIRF Rank</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="num-mono p-3.5 text-[#ff5522]">{c.nirfSummary ?? 'Not listed'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">NAAC Accreditation</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="num-mono p-3.5 text-[#15803d]">{c.naacGrade ?? '—'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">Verified Fees / ROI Note</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="num-mono p-3.5 text-[#0f172a]">{c.feeSummary ?? 'Check official fee circular'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">Verified Placements</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="num-mono p-3.5 text-[#15803d]">{c.placementSummary ?? 'Not yet verified'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">Entrance Exams</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0f172a]">{c.exams.join(', ') || '—'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">Courses Offered</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0f172a]">{c.courses.join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">Official Website</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5">
                        {c.officialWebsite ? (
                          <a
                            href={c.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#ff5522] hover:underline"
                          >
                            {new URL(c.officialWebsite).hostname}
                          </a>
                        ) : (
                          '—'
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
