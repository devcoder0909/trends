'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useDirectory } from './DirectoryProvider';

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
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#16181c] bg-[#0a0b0d]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {shortlistItems.length > 0 && (
              <button
                type="button"
                onClick={() => setShortlistOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#16181c] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#22252b]"
              >
                <span>Saved Shortlist (<span className="num-mono">{shortlistItems.length}</span>)</span>
              </button>
            )}

            {compareItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#b5bac3]">
                  Compare (<span className="num-mono">{compareItems.length}/3</span>):
                </span>
                {compareItems.map((c) => (
                  <span
                    key={c.slug}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#16181c] px-3 py-1 text-xs font-medium text-white"
                  >
                    {c.shortName}
                    <button
                      type="button"
                      onClick={() => toggleCompare(c.slug)}
                      aria-label={`Remove ${c.shortName} from compare`}
                      className="text-[#8a919e] hover:text-white"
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
                className="rounded-full bg-[#16181c] px-4 py-1.5 text-xs font-medium text-[#b5bac3] transition hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareDrawerOpen(true)}
                disabled={compareItems.length < 2}
                className="rounded-full bg-[#0052ff] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#003ecc] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {compareItems.length < 2 ? 'Select 1 more to compare' : 'Compare Side-by-Side'}
              </button>
            </div>
          )}
        </div>

        {shortlistOpen && shortlistItems.length > 0 && (
          <div className="border-t border-[#16181c] bg-[#16181c] px-4 py-3 text-white">
            <div className="mx-auto max-w-6xl">
              <div className="mb-2 flex items-center justify-between">
                <strong className="text-xs font-semibold uppercase tracking-wide text-[#b5bac3]">
                  Saved Colleges (Browser Shortlist)
                </strong>
                <button
                  type="button"
                  onClick={() => setShortlistOpen(false)}
                  className="text-xs font-medium text-[#b5bac3] hover:text-white"
                >
                  Close
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {shortlistItems.map((c) => (
                  <div
                    key={c.slug}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0a0b0d] px-3.5 py-1.5 text-xs"
                  >
                    <Link href={`/colleges/${c.slug}/`} className="font-medium text-white hover:underline">
                      {c.shortName} ({c.cityName})
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleShortlist(c.slug)}
                      aria-label={`Remove ${c.shortName} from saved shortlist`}
                      className="text-[#8a919e] hover:text-white"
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
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-side college comparison"
        >
          <div className="max-h-[90vh] w-full max-w-5xl overflow-auto rounded-t-3xl border border-[#dee1e6] bg-white p-6 shadow-2xl sm:rounded-3xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#dee1e6] pb-3.5">
              <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0a0b0d]">Side-by-Side College Comparison</h2>
              <button
                type="button"
                onClick={() => setCompareDrawerOpen(false)}
                className="rounded-full bg-[#eef0f3] px-3.5 py-1.5 text-xs font-medium text-[#0a0b0d] hover:bg-[#dee1e6]"
              >
                Close
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#dee1e6]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#dee1e6] bg-[#f7f7f7]">
                    <th className="p-3.5 text-xs font-medium uppercase tracking-wide text-[#5b616e]">Attribute</th>
                    {compareItems.map((c) => (
                      <th key={c.slug} className="p-3.5 font-semibold text-[#0a0b0d]">
                        <Link
                          href={`/colleges/${c.slug}/`}
                          onClick={() => setCompareDrawerOpen(false)}
                          className="text-[#0052ff] hover:underline"
                        >
                          {c.shortName}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dee1e6]">
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">City &amp; District</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0a0b0d]">{c.cityName}, {c.district}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">Ownership</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0a0b0d]">{c.ownership} · {c.institutionType}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">NIRF Rank</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="num-mono p-3.5 text-[#0a0b0d]">{c.nirfSummary ?? 'Not listed'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">NAAC Accreditation</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="num-mono p-3.5 text-[#05b169]">{c.naacGrade ?? '—'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">Verified Fees / ROI Note</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="num-mono p-3.5 text-[#0a0b0d]">{c.feeSummary ?? 'Check official fee circular'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">Verified Placements</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="num-mono p-3.5 text-[#05b169]">{c.placementSummary ?? 'Not yet verified'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">Entrance Exams</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0a0b0d]">{c.exams.join(', ') || '—'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">Courses Offered</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0a0b0d]">{c.courses.join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium text-[#5b616e]">Official Website</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5">
                        {c.officialWebsite ? (
                          <a
                            href={c.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0052ff] hover:underline"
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
