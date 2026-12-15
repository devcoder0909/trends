import React from 'react';
import Link from 'next/link';
import type { ComputedCourseNavItem } from '@/lib/data/course-nav';

interface CourseNavChipsProps {
  items: ComputedCourseNavItem[];
  ariaLabel?: string;
}

export function CourseNavChips({
  items,
  ariaLabel = 'Browse by stream or course',
}: CourseNavChipsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label={ariaLabel} className="card-editorial px-3 py-2.5">
      <div className="chip-scroll">
        {items.map((item) => (
          <span key={item.key} className="inline-flex shrink-0">
            <Link
              href={item.href}
              aria-current={item.isActive ? 'page' : undefined}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition ${
                item.isActive
                  ? 'bg-[#ff5522] text-white shadow-xs'
                  : 'border border-[#e2e8f0] bg-white text-[#1e293b] hover:border-[#ffcab8] hover:bg-[#fff9f7] hover:text-[#ff5522]'
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`num-mono rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                  item.isActive ? 'bg-white/20 text-white' : 'bg-[#f1f5f9] text-[#64748b]'
                }`}
              >
                {item.count}
              </span>
            </Link>
            {' '}
          </span>
        ))}
      </div>
    </nav>
  );
}
