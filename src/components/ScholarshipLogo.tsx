'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getScholarshipLogoUrl } from '@/lib/seo/scholarship-logos';

interface ScholarshipLogoProps {
  id: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  priority?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ScholarshipLogoProps['size']>, string> = {
  xs: 'h-7 w-7 text-[10px]',
  sm: 'h-9 w-9 text-[11px]',
  md: 'h-11 w-11 text-xs',
  lg: 'h-14 w-14 sm:h-16 sm:w-16 text-sm',
};

const PIXEL_SIZES: Record<NonNullable<ScholarshipLogoProps['size']>, number> = {
  xs: 28,
  sm: 36,
  md: 44,
  lg: 64,
};

function getScholarshipMonogram(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w && !['of', 'and', 'the', 'for', 'in'].includes(w.toLowerCase()));
  if (words.length === 0) return 'SC';
  if (words[0].length <= 4 && words[0] === words[0].toUpperCase()) return words[0].slice(0, 4);
  return words
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

export function ScholarshipLogo({
  id,
  name,
  size = 'md',
  priority = false,
  className = '',
}: ScholarshipLogoProps) {
  const logoUrl = getScholarshipLogoUrl(id);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      setImgError(true);
    }
  }, [logoUrl]);

  const sizeClass = SIZE_CLASSES[size];
  const px = PIXEL_SIZES[size];
  const showImage = Boolean(logoUrl) && !imgError;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 ${
        showImage ? 'bg-white' : 'bg-gradient-to-br from-[#fff3ee] to-[#f8fafc]'
      } ${sizeClass} ${className}`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={logoUrl as string}
          alt={`${name} official emblem`}
          width={px}
          height={px}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth === 0) setImgError(true);
          }}
          onError={() => setImgError(true)}
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <span aria-hidden="true" className="num-mono font-bold tracking-tight text-[#0f172a]">
          {getScholarshipMonogram(name)}
        </span>
      )}
    </span>
  );
}
