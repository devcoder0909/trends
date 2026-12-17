'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

export type IconTone = 'brand' | 'green' | 'sky' | 'slate';

const TONE_CLASSES: Record<IconTone, string> = {
  brand: 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
  green: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  sky: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
  slate: 'border-[#e2e8f0] bg-[#f8fafc] text-[#475569]',
};

interface HorizontalCarouselProps {
  title: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
  iconTone?: IconTone;
  ariaLabel: string;
  actionHref?: string;
  actionLabel?: string;
  scrollStep?: number;
  embedded?: boolean;
  children: React.ReactNode;
}

export function HorizontalCarousel({
  title,
  subtitle,
  icon,
  iconTone = 'brand',
  ariaLabel,
  actionHref,
  actionLabel,
  scrollStep = 320,
  embedded = false,
  children,
}: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [hasOverflow, setHasOverflow] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const overflows = el.scrollWidth > el.clientWidth + 4;
    setHasOverflow(overflows);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(overflows && el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateScrollState) : null;
    ro?.observe(el);
    window.addEventListener('resize', updateScrollState);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState, children]);

  const scrollByAmount = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section
      aria-label={ariaLabel}
      className={embedded ? 'space-y-2.5' : 'space-y-3'}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {icon && (
            <span
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${TONE_CLASSES[iconTone]}`}
            >
              {icon}
            </span>
          )}
          <div className="min-w-0">
            <h2
              className={
                embedded
                  ? 'truncate text-sm font-semibold text-[#0f172a] sm:text-base'
                  : 'truncate text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg'
              }
            >
              {title}
            </h2>
            {subtitle && (
              <p className="truncate text-xs text-[#475569]">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {actionHref && actionLabel && (
            <Link
              prefetch={false}
              href={actionHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#c2410c] hover:underline sm:text-[13px]"
            >
              <span>{actionLabel}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          )}
          {hasOverflow && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollByAmount(-scrollStep)}
                disabled={!canScrollLeft}
                aria-label={`Scroll ${ariaLabel} left`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#e2e8f0] bg-white text-[#475569] transition hover:border-[#ffcab8] hover:text-[#c2410c] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeftIcon className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(scrollStep)}
                disabled={!canScrollRight}
                aria-label={`Scroll ${ariaLabel} right`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#e2e8f0] bg-white text-[#475569] transition hover:border-[#ffcab8] hover:text-[#c2410c] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="relative">
        {canScrollLeft && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#f8fafc]/90 to-transparent"
          />
        )}
        {canScrollRight && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#f8fafc]/90 to-transparent"
          />
        )}
        <div
          ref={trackRef}
          data-hscroll="true"
          onScroll={updateScrollState}
          className="flex flex-nowrap items-stretch gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </div>
      </div>
    </section>
  );
}
