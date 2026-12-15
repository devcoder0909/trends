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
    <article className="card-editorial-hover flex flex-col justify-between p-6">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full bg-[#eef0f3] px-3 py-1 text-xs font-semibold ${
              isGovt ? 'text-[#05b169]' : 'text-[#0a0b0d]'
            }`}
          >
            {college.ownership}
          </span>
          <span className="rounded-full bg-[#f7f7f7] px-3 py-1 text-xs font-medium text-[#5b616e]">
            {college.institutionType}
          </span>
          {college.naacGrade && (
            <span className="rounded-full bg-[#f7f7f7] px-3 py-1 text-xs font-semibold text-[#05b169]">
              NAAC {college.naacGrade}
            </span>
          )}
          {college.nirfSummary && (
            <span className="num-mono rounded-full bg-[#eef0f3] px-3 py-1 text-xs font-medium text-[#0052ff]">
              {college.nirfSummary}
            </span>
          )}
        </div>

        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="num-mono inline-grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eef0f3] text-[11px] font-semibold text-[#0a0b0d]"
          >
            {monogram}
          </span>
          <div>
            <h3 className="text-base font-semibold leading-snug text-[#0a0b0d]">
              <Link href={`/colleges/${college.slug}/`} className="hover:text-[#0052ff] hover:underline">
                {college.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-sm text-[#5b616e]">
              {college.cityName}, {college.district} District, Odisha
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-[#f7f7f7] p-3.5 text-xs text-[#5b616e]">
          <p>
            <strong className="font-semibold text-[#0a0b0d]">Courses:</strong> {college.courses.slice(0, 5).join(', ')}
            {college.courses.length > 5 ? ` (+${college.courses.length - 5} more)` : ''}
          </p>
          <p className="mt-1">
            <strong className="font-semibold text-[#0a0b0d]">Exams:</strong> {college.exams.join(', ') || 'Merit / Official Portal'}
          </p>
        </div>

        {college.isFlagship && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0052ff]">
            <Link href={`/colleges/${college.slug}/courses/`} className="hover:underline">
              Courses
            </Link>
            <span className="text-[#dee1e6]">&bull;</span>
            <Link href={`/colleges/${college.slug}/fees/`} className="hover:underline">
              Fees
            </Link>
            <span className="text-[#dee1e6]">&bull;</span>
            <Link href={`/colleges/${college.slug}/placements/`} className="hover:underline">
              Placements
            </Link>
            <span className="text-[#dee1e6]">&bull;</span>
            <Link href={`/colleges/${college.slug}/cutoff/`} className="hover:underline">
              Cutoff
            </Link>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#eef0f3] pt-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleShortlist(college.slug)}
            aria-pressed={isSaved}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              isSaved
                ? 'bg-[#0a0b0d] text-white'
                : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(college.slug)}
            aria-pressed={isCompared}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              isCompared
                ? 'bg-[#0052ff] text-white'
                : 'border border-[#dee1e6] bg-white text-[#0a0b0d] hover:bg-[#f7f7f7]'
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
              className="text-[#5b616e] hover:text-[#0052ff] hover:underline"
            >
              Official Site
            </a>
          )}
          <Link
            href={`/colleges/${college.slug}/`}
            className="rounded-full bg-[#0052ff] px-3.5 py-1.5 text-white transition hover:bg-[#003ecc]"
          >
            Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
