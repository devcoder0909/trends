'use client';

import React from 'react';
import { useDirectory } from './DirectoryProvider';

export function CollegeActions({ slug, name }: { slug: string; name: string }) {
  const { shortlistedSlugs, compareSlugs, toggleShortlist, toggleCompare, setCompareDrawerOpen } = useDirectory();
  const isSaved = shortlistedSlugs.includes(slug);
  const isCompared = compareSlugs.includes(slug);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => toggleShortlist(slug)}
        aria-pressed={isSaved}
        className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
          isSaved
            ? 'border border-[#ffcab8] bg-[#fff3ee] text-[#ff5522]'
            : 'border border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f1f5f9]'
        }`}
      >
        {isSaved ? `Saved ${name}` : `Save ${name}`}
      </button>

      <button
        type="button"
        onClick={() => toggleCompare(slug)}
        aria-pressed={isCompared}
        className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
          isCompared
            ? 'bg-[#ff5522] text-white'
            : 'border border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f1f5f9]'
        }`}
      >
        {isCompared ? 'Added to Compare' : '+ Add to Compare'}
      </button>

      {compareSlugs.length >= 2 && (
        <button
          type="button"
          onClick={() => setCompareDrawerOpen(true)}
          className="rounded-lg bg-[#ff5522] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#e04416]"
        >
          Open Compare ({compareSlugs.length})
        </button>
      )}
    </div>
  );
}
