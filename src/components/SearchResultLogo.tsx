'use client';

import React, { useEffect, useRef, useState } from 'react';
import { resolveSearchItemLogo } from '@/lib/search/resolve-item-logo';
import type { SearchIndexItem } from '@/lib/search/smart-search';
import { getCollegeMonogram } from './CollegeLogo';

export function SearchResultLogo({
  item,
  size = 'sm',
}: {
  item: Pick<SearchIndexItem, 'k' | 'u' | 't' | 'sn' | 'lg' | 'ow'>;
  size?: 'xs' | 'sm';
}) {
  const resolved = resolveSearchItemLogo(item);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      setFailed(true);
    }
  }, [resolved?.src]);

  if (!resolved) return null;

  const label = item.sn || item.t;
  const monogram = getCollegeMonogram(label);
  const isGovt = item.ow === 'Government' || item.ow === 'Government-Aided';
  const dimClass = size === 'xs' ? 'h-6 w-6' : 'h-8 w-8';
  const px = size === 'xs' ? 24 : 32;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e5dfd5] shadow-[0_1px_2px_rgba(32,21,21,0.05)] ${
        !failed ? 'bg-white' : 'bg-[#f8f4f0]'
      } ${dimClass}`}
    >
      {!failed ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          ref={imgRef}
          src={resolved.src}
          alt={`${label} official logo`}
          width={px}
          height={px}
          loading="lazy"
          decoding="async"
          referrerPolicy={resolved.external ? 'no-referrer' : undefined}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth === 0) setFailed(true);
          }}
          onError={() => setFailed(true)}
          className="h-full w-full rounded-full object-contain p-1"
        />
      ) : (
        <span
          aria-hidden="true"
          className={`num-mono text-[10px] font-semibold tracking-tight ${isGovt ? 'text-[#c2410c]' : 'text-[#201515]'}`}
        >
          {monogram}
        </span>
      )}
    </span>
  );
}
