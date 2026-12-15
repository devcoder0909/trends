'use client';

import React from 'react';
import { useDirectory } from './DirectoryProvider';
import { BookmarkIcon, ScaleIcon } from './Icons';

export function CollegeActions({ slug, name }: { slug: string; name: string }) {
  const { shortlistedSlugs, compareSlugs, toggleShortlist, toggleCompare, setCompareDrawerOpen } = useDirectory();
  const isSaved = shortlistedSlugs.includes(slug);
  const isCompared = compareSlugs.includes(slug);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => toggleShortlist(slug)}
        aria-pressed={isSaved}
        className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:min-h-0 ${
          isSaved
            ? 'border border-[#ffcab8] bg-[#fff3ee] text-[#ff5522]'
            : 'border border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f8fafc]'
        }`}
      >
        <BookmarkIcon className="h-3.5 w-3.5" filled={isSaved} />
        <span>{isSaved ? 'Saved' : 'Save'}</span>
      </button>

      <button
        type="button"
        onClick={() => toggleCompare(slug)}
        aria-pressed={isCompared}
        className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:min-h-0 ${
          isCompared
            ? 'bg-[#0f172a] text-white'
            : 'border border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f8fafc]'
        }`}
      >
        <ScaleIcon className="h-3.5 w-3.5" />
        <span>{isCompared ? 'Added to Compare' : 'Compare'}</span>
      </button>

      {compareSlugs.length >= 2 && (
        <button
          type="button"
          onClick={() => setCompareDrawerOpen(true)}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0f172a] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1e293b] sm:min-h-0"
        >
          <span>Compare ({compareSlugs.length})</span>
        </button>
      )}
    </div>
  );
}
