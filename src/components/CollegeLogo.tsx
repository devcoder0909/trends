'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CollegeLogoProps {
  name: string;
  shortName?: string | null;
  logoUrl?: string | null;
  ownership?: string;
  size?: 'xs' | 'sm' | 'table' | 'md' | 'lg';
  priority?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CollegeLogoProps['size']>, string> = {
  xs: 'h-7 w-7 text-[10px]',
  sm: 'h-9 w-9 text-[11px]',
  table: 'h-11 w-11 text-xs',
  md: 'h-12 w-12 text-xs',
  lg: 'h-14 w-14 sm:h-16 sm:w-16 text-sm',
};

const PIXEL_SIZES: Record<NonNullable<CollegeLogoProps['size']>, number> = {
  xs: 28,
  sm: 36,
  table: 44,
  md: 48,
  lg: 64,
};

const PAD_CLASSES: Record<NonNullable<CollegeLogoProps['size']>, string> = {
  xs: 'p-0.5',
  sm: 'p-1',
  table: 'p-1.5',
  md: 'p-1.5',
  lg: 'p-1.5',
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
  priority = false,
  className = '',
}: CollegeLogoProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      setImgError(true);
    }
  }, [logoUrl]);

  const displayName = shortName || name;
  const monogram = getCollegeMonogram(displayName);
  const isGovt = ownership === 'Government' || ownership === 'Government-Aided';
  const sizeClass = SIZE_CLASSES[size];
  const padClass = PAD_CLASSES[size];
  const px = PIXEL_SIZES[size];
  const showImage = Boolean(logoUrl) && !imgError;
  const isRasterImage = Boolean(logoUrl && /\.(png|jpe?g)$/i.test(logoUrl));

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e5dfd5] shadow-[0_1px_2px_rgba(32,21,21,0.06)] ${
        showImage ? 'bg-white' : 'bg-gradient-to-br from-[#fff5f0] to-[#f8f4f0]'
      } ${sizeClass} ${className}`}
    >
      {showImage ? (
        <picture className="flex h-full w-full items-center justify-center rounded-full">
          {isRasterImage && (
            <source
              srcSet={(logoUrl as string).replace(/\.(png|jpe?g)$/i, '.webp')}
              type="image/webp"
            />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={logoUrl as string}
            alt={`${displayName} official logo`}
            width={px}
            height={px}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            onLoad={(e) => {
              if (e.currentTarget.naturalWidth === 0) setImgError(true);
            }}
            onError={() => setImgError(true)}
            className={`h-full w-full rounded-full object-contain ${padClass}`}
          />
        </picture>
      ) : (
        <span
          aria-hidden="true"
          className={`num-mono font-semibold tracking-tight ${isGovt ? 'text-[#c2410c]' : 'text-[#334155]'}`}
        >
          {monogram}
        </span>
      )}
    </span>
  );
}
