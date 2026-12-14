'use client';

import React from 'react';
import Link from 'next/link';
import { useDirectory, type CompactCollegeInfo } from './DirectoryProvider';

export function CollegeCard({ college }: { college: CompactCollegeInfo }) {
  const { shortlistedSlugs, compareSlugs, toggleShortlist, toggleCompare } = useDirectory();
  const isSaved = shortlistedSlugs.includes(college.slug);
  const isCompared = compareSlugs.includes(college.slug);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300">
      <div>
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              college.ownership === 'Government'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-blue-50 text-blue-800 border border-blue-200'
            }`}
          >
            {college.ownership}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
            {college.institutionType}
          </span>
          {college.naacGrade && (
            <span className="rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-800">
              NAAC {college.naacGrade}
            </span>
          )}
          {college.nirfSummary && (
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
              {college.nirfSummary}
            </span>
          )}
        </div>

        <h3 className="text-base font-bold leading-snug text-slate-900">
          <Link href={`/colleges/${college.slug}/`} className="hover:text-blue-700 hover:underline">
            {college.name}
          </Link>
        </h3>

        <p className="mt-1 text-sm text-slate-600">
          {college.cityName}, {college.district} District, Odisha
        </p>

        <p className="mt-2 text-xs text-slate-700">
          <strong className="font-semibold text-slate-900">Courses:</strong> {college.courses.slice(0, 5).join(', ')}
          {college.courses.length > 5 ? ` (+${college.courses.length - 5} more)` : ''}
        </p>

        <p className="mt-1 text-xs text-slate-600">
          <strong className="font-semibold text-slate-800">Exams:</strong> {college.exams.join(', ') || 'Merit / Official Portal'}
        </p>

        {college.isFlagship && (
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
            <Link href={`/colleges/${college.slug}/fees/`} className="text-blue-700 hover:underline">
              Fees
            </Link>
            <span className="text-slate-300">·</span>
            <Link href={`/colleges/${college.slug}/cutoff/`} className="text-blue-700 hover:underline">
              Cutoff
            </Link>
            <span className="text-slate-300">·</span>
            <Link href={`/colleges/${college.slug}/placements/`} className="text-blue-700 hover:underline">
              Placements
            </Link>
            <span className="text-slate-300">·</span>
            <Link href={`/colleges/${college.slug}/courses/`} className="text-blue-700 hover:underline">
              Courses
            </Link>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleShortlist(college.slug)}
            aria-pressed={isSaved}
            className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
              isSaved
                ? 'border-amber-400 bg-amber-50 text-amber-900'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(college.slug)}
            aria-pressed={isCompared}
            className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
              isCompared
                ? 'border-blue-600 bg-blue-50 text-blue-800'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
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
              className="text-slate-600 hover:text-blue-700 hover:underline"
            >
              Official Site
            </a>
          )}
          <Link href={`/colleges/${college.slug}/`} className="text-blue-700 hover:underline">
            Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
