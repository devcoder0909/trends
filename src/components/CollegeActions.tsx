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
        className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
          isSaved
            ? 'bg-[#0a0b0d] text-white'
            : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
        }`}
      >
        {isSaved ? `Saved ${name}` : `Save ${name}`}
      </button>

      <button
        type="button"
        onClick={() => toggleCompare(slug)}
        aria-pressed={isCompared}
        className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
          isCompared
            ? 'bg-[#0052ff] text-white'
            : 'border border-[#dee1e6] bg-white text-[#0a0b0d] hover:bg-[#f7f7f7]'
        }`}
      >
        {isCompared ? 'Added to Compare' : '+ Add to Compare'}
      </button>

      {compareSlugs.length >= 2 && (
        <button
          type="button"
          onClick={() => setCompareDrawerOpen(true)}
          className="rounded-full bg-[#0052ff] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#003ecc]"
        >
          Open Compare ({compareSlugs.length})
        </button>
      )}
    </div>
  );
}
