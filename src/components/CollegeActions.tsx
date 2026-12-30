'use client';

import React from 'react';
import { useDirectory } from './DirectoryProvider';
import { ScaleIcon } from './Icons';

export function CollegeActions({ slug, name }: { slug: string; name: string }) {
  const { compareSlugs, toggleCompare, setCompareDrawerOpen } = useDirectory();
  const isCompared = compareSlugs.includes(slug);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => toggleCompare(slug)}
        aria-pressed={isCompared}
        aria-label={isCompared ? `Remove ${name} from compare` : `Compare ${name}`}
        className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:min-h-9 ${
          isCompared
            ? 'bg-[#201515] text-white'
            : 'border border-[#e5dfd5] bg-[#fffefb] text-[#201515] hover:border-[#201515] hover:bg-[#f8f4f0]'
        }`}
      >
        <ScaleIcon className="h-3.5 w-3.5" />
        <span>{isCompared ? 'Added to Compare' : 'Compare'}</span>
      </button>

      {compareSlugs.length >= 2 && (
        <button
          type="button"
          onClick={() => setCompareDrawerOpen(true)}
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#201515] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#36342e] sm:min-h-9"
        >
          <span>Compare ({compareSlugs.length})</span>
        </button>
      )}
    </div>
  );
}
