import React from 'react';
import Link from 'next/link';
import type { ComputedCourseNavItem } from '@/lib/data/course-nav';
import {
  BriefcaseIcon,
  CodeIcon,
  CompassIcon,
  CpuIcon,
  FlaskIcon,
  GraduationCapIcon,
  StethoscopeIcon,
} from './Icons';

interface CourseNavChipsProps {
  items: ComputedCourseNavItem[];
  ariaLabel?: string;
}

function getCourseIcon(key: string) {
  switch (key) {
    case 'all':
      return <CompassIcon className="h-3.5 w-3.5 shrink-0" />;
    case 'engineering':
    case 'btech':
    case 'mtech':
    case 'polytechnic':
      return <CpuIcon className="h-3.5 w-3.5 shrink-0" />;
    case 'management':
    case 'mba':
    case 'bba':
      return <BriefcaseIcon className="h-3.5 w-3.5 shrink-0" />;
    case 'bca':
    case 'mca':
      return <CodeIcon className="h-3.5 w-3.5 shrink-0" />;
    case 'mha':
    case 'medical':
      return <StethoscopeIcon className="h-3.5 w-3.5 shrink-0" />;
    case 'science':
    case 'bsc':
    case 'msc':
      return <FlaskIcon className="h-3.5 w-3.5 shrink-0" />;
    default:
      return <GraduationCapIcon className="h-3.5 w-3.5 shrink-0" />;
  }
}

export function CourseNavChips({
  items,
  ariaLabel = 'Browse by stream or course',
}: CourseNavChipsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label={ariaLabel} className="card-editorial p-3 sm:p-3.5">
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {items.map((item) => (
          <React.Fragment key={item.key}>
            <Link
              prefetch={false}
              href={item.href}
              aria-current={item.isActive ? 'page' : undefined}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${
                item.isActive
                  ? 'bg-[#f35514] text-white shadow-xs'
                  : 'border border-[#e2e8f0] bg-white text-[#1e293b] hover:border-[#ffcab8] hover:bg-[#fff9f7] hover:text-[#f35514]'
              }`}
            >
              <span className={item.isActive ? 'text-white' : 'text-[#475569]'}>
                {getCourseIcon(item.key)}
              </span>
              <span>{item.label}</span>
              {' '}
              <span
                className={`num-mono rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                  item.isActive ? 'bg-white/20 text-white' : 'bg-[#f1f5f9] text-[#475569]'
                }`}
              >
                {item.count}
              </span>
            </Link>
            {' '}
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
}
