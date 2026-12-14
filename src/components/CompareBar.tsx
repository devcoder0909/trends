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
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 shadow-lg backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {shortlistItems.length > 0 && (
              <button
                type="button"
                onClick={() => setShortlistOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 font-semibold text-amber-900 hover:bg-amber-100"
              >
                <span>Saved Shortlist ({shortlistItems.length})</span>
              </button>
            )}

            {compareItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-slate-700">Compare ({compareItems.length}/3):</span>
                {compareItems.map((c) => (
                  <span
                    key={c.slug}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800"
                  >
                    {c.shortName}
                    <button
                      type="button"
                      onClick={() => toggleCompare(c.slug)}
                      aria-label={`Remove ${c.shortName} from compare`}
                      className="text-blue-600 hover:text-blue-900"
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
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareDrawerOpen(true)}
                disabled={compareItems.length < 2}
                className="rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {compareItems.length < 2 ? 'Select 1 more to compare' : 'Compare Side-by-Side'}
              </button>
            </div>
          )}
        </div>

        {shortlistOpen && shortlistItems.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 px-4 py-3">
            <div className="mx-auto max-w-6xl">
              <div className="mb-2 flex items-center justify-between">
                <strong className="text-sm text-slate-800">Saved Colleges (Browser Shortlist)</strong>
                <button
                  type="button"
                  onClick={() => setShortlistOpen(false)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Close
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {shortlistItems.map((c) => (
                  <div
                    key={c.slug}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
                  >
                    <Link href={`/colleges/${c.slug}/`} className="font-semibold text-blue-700 hover:underline">
                      {c.shortName} ({c.cityName})
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleShortlist(c.slug)}
                      aria-label={`Remove ${c.shortName} from saved shortlist`}
                      className="text-slate-400 hover:text-red-600"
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
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-side college comparison"
        >
          <div className="max-h-[90vh] w-full max-w-5xl overflow-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Side-by-Side College Comparison</h2>
              <button
                type="button"
                onClick={() => setCompareDrawerOpen(false)}
                className="rounded-lg border border-slate-300 px-3 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 font-semibold text-slate-600">Attribute</th>
                    {compareItems.map((c) => (
                      <th key={c.slug} className="p-3 font-bold text-slate-900">
                        <Link
                          href={`/colleges/${c.slug}/`}
                          onClick={() => setCompareDrawerOpen(false)}
                          className="text-blue-700 hover:underline"
                        >
                          {c.shortName}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">City &amp; District</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">{c.cityName}, {c.district}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Ownership</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">{c.ownership} · {c.institutionType}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">NIRF Rank</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">{c.nirfSummary ?? 'Not listed'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">NAAC Accreditation</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">{c.naacGrade ?? '—'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Verified Fees / ROI Note</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">{c.feeSummary ?? 'Check official fee circular'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Verified Placements</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">{c.placementSummary ?? 'Not yet verified'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Entrance Exams</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">{c.exams.join(', ') || '—'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Courses Offered</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">{c.courses.join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Official Website</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3">
                        {c.officialWebsite ? (
                          <a
                            href={c.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 hover:underline"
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
