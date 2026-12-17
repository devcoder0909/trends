'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useDirectory } from './DirectoryProvider';
import { CollegeLogo } from './CollegeLogo';
import { ArrowRightIcon, BookmarkIcon, ScaleIcon, XIcon } from './Icons';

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
      {/* Desktop keeps optional shortlist drawer trigger; mobile yields cleanly to MobileBottomNav unless comparing */}
      <div
        aria-hidden="true"
        className={compareItems.length > 0 ? 'h-24 sm:h-20' : 'hidden md:block md:h-20'}
      />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#e2e8f0] bg-white pb-[env(safe-area-inset-bottom)] text-[#0f172a] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] ${
          compareItems.length === 0 ? 'hidden md:block' : ''
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-3 py-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {shortlistItems.length > 0 && (
              <button
                type="button"
                onClick={() => setShortlistOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
              >
                <BookmarkIcon className="h-3.5 w-3.5 text-[#f35514]" filled />
                <span>Saved Shortlist (<span className="num-mono">{shortlistItems.length}</span>)</span>
              </button>
            )}

            {compareItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569]">
                  <ScaleIcon className="h-3.5 w-3.5" />
                  <span>Compare (<span className="num-mono">{compareItems.length}/3</span>):</span>
                </span>
                {compareItems.map((c) => (
                  <span
                    key={c.slug}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#ffcab8] bg-[#fff3ee] py-0.5 pl-1 pr-2.5 text-xs font-semibold text-[#9a3412]"
                  >
                    <CollegeLogo name={c.name} shortName={c.shortName} logoUrl={c.logoUrl} ownership={c.ownership} size="xs" className="!h-5 !w-5 rounded-full border-slate-200/80" />
                    <span>{c.shortName}</span>
                    <button
                      type="button"
                      onClick={() => toggleCompare(c.slug)}
                      aria-label={`Remove ${c.shortName} from compare`}
                      className="text-[#c2410c] hover:text-[#0f172a]"
                    >
                      <XIcon className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {compareItems.length > 0 && (
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <button
                type="button"
                onClick={clearCompare}
                className="min-h-[40px] rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#475569] transition hover:bg-[#f1f5f9] hover:text-[#0f172a] sm:min-h-0"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareDrawerOpen(true)}
                disabled={compareItems.length < 2}
                className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#f35514] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9a3412] disabled:cursor-not-allowed disabled:bg-[#94a3b8] sm:min-h-0 sm:flex-initial"
              >
                <span>{compareItems.length < 2 ? 'Select 1 more to compare' : 'Compare Now'}</span>
                {compareItems.length >= 2 && <ArrowRightIcon className="h-3.5 w-3.5" />}
              </button>
              <Link
                prefetch={false}
                href="/compare/"
                className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#f35514] sm:min-h-0"
              >
                <span className="hidden sm:inline">Compare Hub</span>
                <span className="sm:hidden">Hub</span>
                <ArrowRightIcon className="h-3 w-3" />
              </Link>
            </div>
          )}
        </div>

        {shortlistOpen && shortlistItems.length > 0 && (
          <div className="border-t border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-[#0f172a]">
            <div className="mx-auto max-w-7xl px-0 sm:px-2 lg:px-4">
              <div className="mb-2 flex items-center justify-between">
                <strong className="text-xs font-semibold uppercase tracking-[0.3px] text-[#475569]">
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
                    <Link href={`/colleges/${c.slug}/`} className="font-semibold text-[#f35514] hover:underline">
                      {c.shortName} ({c.cityName})
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleShortlist(c.slug)}
                      aria-label={`Remove ${c.shortName} from saved shortlist`}
                      className="text-[#475569] hover:text-[#0f172a]"
                    >
                      <XIcon className="h-3 w-3" />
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
                className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] hover:bg-[#f1f5f9]"
              >
                <span>Close</span>
                <XIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="table-shell">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="w-44">Attribute</th>
                    {compareItems.map((c) => (
                      <th key={c.slug} className="min-w-[180px] text-[#0f172a]">
                        <Link
                          href={`/colleges/${c.slug}/`}
                          onClick={() => setCompareDrawerOpen(false)}
                          className="inline-flex items-center gap-2 font-semibold text-[#f35514] hover:underline"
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
                <tbody>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#475569]">City &amp; District</td>
                    {compareItems.map((c) => (
                      <td key={c.slug} className="p-3.5 text-[#0f172a]">
                        {c.district && c.district.toLowerCase() !== c.cityName.toLowerCase()
                          ? `${c.cityName}, ${c.district}`
                          : `${c.cityName}, Odisha`}
                      </td>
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
                      <td key={c.slug} className="num-mono p-3.5 text-[#f35514]">{c.nirfSummary ?? 'Not listed'}</td>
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
                      <td key={c.slug} className="num-mono p-3.5 text-[#15803d]">{c.placementSummary ?? '—'}</td>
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
                            className="text-[#f35514] hover:underline"
                          >
                            {(() => {
                              try {
                                return new URL(c.officialWebsite).hostname;
                              } catch {
                                return 'Visit Site';
                              }
                            })()}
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
