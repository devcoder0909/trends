'use client';

import React, { useState } from 'react';
import { ChevronDownIcon } from './Icons';

interface CollapsibleSeoIntroProps {
  leadText: string;
  extendedText?: string | null;
  children?: React.ReactNode;
}

export function CollapsibleSeoIntro({ leadText, extendedText, children }: CollapsibleSeoIntroProps) {
  const [expanded, setExpanded] = useState(false);
  const extra =
    !children && extendedText && extendedText.trim() !== leadText.trim()
      ? extendedText.trim()
      : null;

  return (
    <div className="mt-2">
      <div
        className={
          expanded
            ? 'space-y-2 transition-all duration-200'
            : 'relative max-h-[4.65rem] space-y-2 overflow-hidden transition-all duration-200'
        }
      >
        <p className="max-w-4xl text-xs leading-relaxed text-[#475569] sm:text-sm">
          {leadText}
        </p>
        {children}
        {extra && (
          <p className="max-w-4xl text-xs leading-relaxed text-[#475569] sm:text-sm">
            {extra}
          </p>
        )}
        {!expanded && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t from-white via-white/95 to-transparent"
          />
        )}
      </div>

      <div className="mt-2.5 flex justify-center">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-white px-4 py-1 text-xs font-semibold text-[#ff5522] shadow-2xs transition hover:border-[#ffcab8] hover:bg-[#fff3ee]"
        >
          <span>{expanded ? 'Read Less' : 'Read More'}</span>
          <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );
}
