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
        className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
          isSaved
            ? 'border-amber-400 bg-amber-50 text-amber-900'
            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
        }`}
      >
        {isSaved ? `Saved ${name}` : `Save ${name}`}
      </button>

      <button
        type="button"
        onClick={() => toggleCompare(slug)}
        aria-pressed={isCompared}
        className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
          isCompared
            ? 'border-blue-600 bg-blue-50 text-blue-800'
            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
        }`}
      >
        {isCompared ? 'Added to Compare' : '+ Add to Compare'}
      </button>

      {compareSlugs.length >= 2 && (
        <button
          type="button"
          onClick={() => setCompareDrawerOpen(true)}
          className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          Open Compare ({compareSlugs.length})
        </button>
      )}
    </div>
  );
}
