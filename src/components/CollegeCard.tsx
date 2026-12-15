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
    <article className="card-editorial-hover flex flex-col justify-between p-3.5 sm:p-4">
      <div>
        <div className="chip-scroll mb-2">
          <span
            className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-semibold tracking-[0.2px] ${
              isGovt ? 'bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f1f5f9] text-[#1e293b]'
            }`}
          >
            {college.ownership}
          </span>
          <span className="shrink-0 rounded bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-semibold tracking-[0.2px] text-[#475569]">
            {college.institutionType}
          </span>
          {college.naacGrade && (
            <span className="shrink-0 rounded bg-[#f0fdf4] px-2 py-0.5 text-[11px] font-semibold tracking-[0.2px] text-[#15803d]">
              NAAC {college.naacGrade}
            </span>
          )}
          {college.nirfSummary && (
            <span className="num-mono shrink-0 rounded bg-[#fff3ee] px-2 py-0.5 text-[11px] font-semibold text-[#ff5522]">
              {college.nirfSummary}
            </span>
          )}
        </div>

        <div className="flex items-start gap-2.5">
          <CollegeLogo
            name={college.name}
            shortName={college.shortName}
            logoUrl={college.logoUrl}
            ownership={college.ownership}
            size="md"
          />
          <div className="min-w-0">
            <h3 className="text-[15px] font-semibold leading-snug text-[#0f172a]">
              <Link href={`/colleges/${college.slug}/`} className="hover:text-[#ff5522] hover:underline">
                {college.name}
              </Link>
            </h3>
            <p className="mt-0.5 truncate text-xs text-[#475569]">
              {college.cityName}, {college.district} · Odisha
            </p>
          </div>
        </div>

        <div className="mt-2.5 rounded-lg border border-[#f1f5f9] bg-[#f8fafc] px-3 py-2 text-xs text-[#475569]">
          <p className="truncate">
            <strong className="font-semibold text-[#0f172a]">Courses:</strong> {college.courses.slice(0, 4).join(', ')}
            {college.courses.length > 4 ? ` +${college.courses.length - 4}` : ''}
          </p>
          <p className="mt-0.5 truncate">
            <strong className="font-semibold text-[#0f172a]">Exams:</strong> {college.exams.slice(0, 3).join(', ') || 'Merit / Official Portal'}
          </p>
        </div>

        {college.isFlagship && (
          <div className="chip-scroll mt-2 text-xs font-semibold text-[#ff5522]">
            <Link href={`/colleges/${college.slug}/courses/`} className="shrink-0 hover:underline">
              Courses
            </Link>
            <span className="text-[#e2e8f0]">&bull;</span>
            <Link href={`/colleges/${college.slug}/fees/`} className="shrink-0 hover:underline">
              Fees
            </Link>
            <span className="text-[#e2e8f0]">&bull;</span>
            <Link href={`/colleges/${college.slug}/placements/`} className="shrink-0 hover:underline">
              Placements
            </Link>
            <span className="text-[#e2e8f0]">&bull;</span>
            <Link href={`/colleges/${college.slug}/cutoff/`} className="shrink-0 hover:underline">
              Cutoff
            </Link>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f1f5f9] pt-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleShortlist(college.slug)}
            aria-pressed={isSaved}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isSaved
                ? 'border border-[#ffcab8] bg-[#fff3ee] text-[#ff5522]'
                : 'border border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f1f5f9]'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(college.slug)}
            aria-pressed={isCompared}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isCompared
                ? 'bg-[#ff5522] text-white'
                : 'border border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f1f5f9]'
            }`}
          >
            {isCompared ? 'Comparing' : '+ Compare'}
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          {college.officialWebsite && (
            <a
              href={college.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#475569] hover:text-[#ff5522] hover:underline"
            >
              Official Site
            </a>
          )}
          <Link
            href={`/colleges/${college.slug}/`}
            className="rounded-lg bg-[#ff5522] px-3.5 py-1.5 text-white transition hover:bg-[#e04416]"
          >
            Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
