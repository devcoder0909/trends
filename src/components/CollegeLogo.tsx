'use client';

import React from 'react';

interface CollegeLogoProps {
  name: string;
  shortName?: string | null;
  logoUrl?: string | null;
  ownership?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CollegeLogoProps['size']>, string> = {
  xs: 'h-7 w-7 text-[10px]',
  sm: 'h-9 w-9 text-[11px]',
  md: 'h-12 w-12 text-xs',
  lg: 'h-14 w-14 sm:h-16 sm:w-16 text-sm',
};

const STOP_WORDS = new Set(['of', 'and', 'for', 'the', 'in', 'at', 'to', 'deemed', 'be']);

export function getCollegeMonogram(label: string): string {
  const words = label
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w && !STOP_WORDS.has(w.toLowerCase()));
  if (words.length === 0) return 'OC';
  if (words[0].length <= 4 && words[0] === words[0].toUpperCase()) return words[0].slice(0, 4);
  return words
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

export function CollegeLogo({
  name,
  shortName,
  logoUrl,
  ownership,
  size = 'md',
  className = '',
}: CollegeLogoProps) {
  const displayName = shortName || name;
  const monogram = getCollegeMonogram(displayName);
  const isGovt = ownership === 'Government' || ownership === 'Government-Aided';
  const sizeClass = SIZE_CLASSES[size];

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#f8fafc] ${sizeClass} ${className}`}
    >
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoUrl}
          alt={`${displayName} logo`}
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <span
          aria-hidden="true"
          className={`num-mono font-semibold tracking-tight ${isGovt ? 'text-[#ff5522]' : 'text-[#334155]'}`}
        >
          {monogram}
        </span>
      )}
    </span>
  );
}
