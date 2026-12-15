'use client';

import React from 'react';
import Link from 'next/link';
import { useDirectory, type CompactCollegeInfo } from './DirectoryProvider';
import { CollegeLogo } from './CollegeLogo';

export function CollegeCard({ college }: { college: CompactCollegeInfo }) {
  const { shortlistedSlugs, compareSlugs, toggleShortlist, toggleCompare } = useDirectory();
  const isSaved = shortlistedSlugs.includes(college.slug);
  const isCompared = compareSlugs.includes(college.slug);
  const isGovt = college.ownership === 'Government' || college.ownership === 'Government-Aided';

  return (
    <article className="card-editorial-hover flex h-full flex-col justify-between p-3.5">
      <div>
        <div className="flex items-start gap-3">
          <CollegeLogo
            name={college.name}
            shortName={college.shortName}
            logoUrl={college.logoUrl}
            ownership={college.ownership}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <div className="chip-scroll mb-1">
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.2px] ${
                  isGovt ? 'border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f1f5f9] text-[#334155]'
                }`}
              >
                {college.ownership}
              </span>
              {college.naacGrade && (
                <span className="shrink-0 rounded bg-[#f0fdf4] px-1.5 py-0.5 text-[10px] font-semibold text-[#15803d]">
                  NAAC {college.naacGrade}
                </span>
              )}
              {college.nirfSummary && (
                <span className="num-mono shrink-0 rounded border border-[#ffcab8] bg-[#fff3ee] px-1.5 py-0.5 text-[10px] font-semibold text-[#ff5522]">
                  {college.nirfSummary}
                </span>
              )}
            </div>

            <h3 className="line-clamp-2 min-h-[38px] text-[14px] font-semibold leading-[1.35] text-[#0f172a]">
              <Link href={`/colleges/${college.slug}/`} className="hover:text-[#ff5522] hover:underline">
                {college.name}
              </Link>
            </h3>
            <p className="mt-0.5 truncate text-xs text-[#64748b]">
              {college.cityName} · {college.institutionType}
            </p>
          </div>
        </div>

        <div className="mt-2.5 divide-y divide-[#f1f5f9] rounded-lg border border-[#f1f5f9] bg-[#f8fafc] text-xs">
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
            <span className="shrink-0 text-[11px] font-medium text-[#64748b]">Courses</span>
            <span className="truncate text-right font-medium text-[#0f172a]">
              {college.courses.slice(0, 3).join(', ')}
              {college.courses.length > 3 ? ` +${college.courses.length - 3}` : ''}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
            <span className="shrink-0 text-[11px] font-medium text-[#64748b]">Exams</span>
            <span className="truncate text-right font-medium text-[#0f172a]">
              {college.exams.slice(0, 2).join(', ') || 'Merit / Official Portal'}
            </span>
          </div>
        </div>

        {college.isFlagship && (
          <div className="chip-scroll mt-2 text-[11px] font-semibold text-[#ff5522]">
            <Link href={`/colleges/${college.slug}/courses/`} className="shrink-0 hover:underline">
              Courses
            </Link>
            <span className="text-[#cbd5e1]">&bull;</span>
            <Link href={`/colleges/${college.slug}/fees/`} className="shrink-0 hover:underline">
              Fees
            </Link>
            <span className="text-[#cbd5e1]">&bull;</span>
            <Link href={`/colleges/${college.slug}/placements/`} className="shrink-0 hover:underline">
              Placements
            </Link>
            <span className="text-[#cbd5e1]">&bull;</span>
            <Link href={`/colleges/${college.slug}/cutoff/`} className="shrink-0 hover:underline">
              Cutoff
            </Link>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-[#e2e8f0] pt-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleShortlist(college.slug)}
            aria-pressed={isSaved}
            className={`h-7 rounded-lg px-2.5 text-[11px] font-semibold transition ${
              isSaved
                ? 'border border-[#ffcab8] bg-[#fff3ee] text-[#ff5522]'
                : 'border border-[#e2e8f0] bg-white text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(college.slug)}
            aria-pressed={isCompared}
            className={`h-7 rounded-lg px-2.5 text-[11px] font-semibold transition ${
              isCompared
                ? 'bg-[#ff5522] text-white'
                : 'border border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f1f5f9]'
            }`}
          >
            {isCompared ? 'Comparing' : '+ Compare'}
          </button>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-semibold">
          {college.officialWebsite && (
            <a
              href={college.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium text-[#64748b] hover:text-[#ff5522] hover:underline"
            >
              Site &nearr;
            </a>
          )}
          <Link
            href={`/colleges/${college.slug}/`}
            className="inline-flex h-7 items-center rounded-lg bg-[#ff5522] px-3 text-[11px] font-semibold text-white transition hover:bg-[#e04416]"
          >
            Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
