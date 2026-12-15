'use client';

import React from 'react';
import Link from 'next/link';
import { useDirectory, type CompactCollegeInfo } from './DirectoryProvider';

function getMonogram(shortName: string): string {
  const words = shortName
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'OC';
  if (words[0].length <= 4 && words[0] === words[0].toUpperCase()) return words[0].slice(0, 4);
  return words
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

export function CollegeCard({ college }: { college: CompactCollegeInfo }) {
  const { shortlistedSlugs, compareSlugs, toggleShortlist, toggleCompare } = useDirectory();
  const isSaved = shortlistedSlugs.includes(college.slug);
  const isCompared = compareSlugs.includes(college.slug);
  const isGovt = college.ownership === 'Government' || college.ownership === 'Government-Aided';
  const monogram = getMonogram(college.shortName || college.name);

  return (
    <article className="card-editorial-hover flex flex-col justify-between p-5">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-semibold tracking-[0.3px] ${
              isGovt ? 'bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f1f5f9] text-[#1e293b]'
            }`}
          >
            {college.ownership}
          </span>
          <span className="rounded bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-semibold tracking-[0.3px] text-[#475569]">
            {college.institutionType}
          </span>
          {college.naacGrade && (
            <span className="rounded bg-[#f0fdf4] px-2 py-0.5 text-[11px] font-semibold tracking-[0.3px] text-[#15803d]">
              NAAC {college.naacGrade}
            </span>
          )}
          {college.nirfSummary && (
            <span className="num-mono rounded bg-[#f0fdfa] px-2 py-0.5 text-[11px] font-semibold text-[#0f766e]">
              {college.nirfSummary}
            </span>
          )}
        </div>

        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="num-mono inline-grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-xs font-semibold text-[#0f766e]"
          >
            {monogram}
          </span>
          <div>
            <h3 className="text-base font-semibold leading-snug text-[#0f172a]">
              <Link href={`/colleges/${college.slug}/`} className="hover:text-[#0f766e] hover:underline">
                {college.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-[13px] text-[#475569]">
              {college.cityName}, {college.district} District, Odisha
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-[#f1f5f9] bg-[#f8fafc] p-3 text-xs text-[#475569]">
          <p>
            <strong className="font-semibold text-[#0f172a]">Courses:</strong> {college.courses.slice(0, 5).join(', ')}
            {college.courses.length > 5 ? ` (+${college.courses.length - 5} more)` : ''}
          </p>
          <p className="mt-1">
            <strong className="font-semibold text-[#0f172a]">Exams:</strong> {college.exams.join(', ') || 'Merit / Official Portal'}
          </p>
        </div>

        {college.isFlagship && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0f766e]">
            <Link href={`/colleges/${college.slug}/courses/`} className="hover:underline">
              Courses
            </Link>
            <span className="text-[#e2e8f0]">&bull;</span>
            <Link href={`/colleges/${college.slug}/fees/`} className="hover:underline">
              Fees
            </Link>
            <span className="text-[#e2e8f0]">&bull;</span>
            <Link href={`/colleges/${college.slug}/placements/`} className="hover:underline">
              Placements
            </Link>
            <span className="text-[#e2e8f0]">&bull;</span>
            <Link href={`/colleges/${college.slug}/cutoff/`} className="hover:underline">
              Cutoff
            </Link>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1f5f9] pt-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleShortlist(college.slug)}
            aria-pressed={isSaved}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isSaved
                ? 'border border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e]'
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
                ? 'bg-[#0f766e] text-white'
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
              className="text-[#475569] hover:text-[#0f766e] hover:underline"
            >
              Official Site
            </a>
          )}
          <Link
            href={`/colleges/${college.slug}/`}
            className="rounded-lg bg-[#0f766e] px-3.5 py-1.5 text-white transition hover:bg-[#115e59]"
          >
            Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
