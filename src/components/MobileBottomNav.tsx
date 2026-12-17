'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDirectory } from './DirectoryProvider';
import {
  BookOpenIcon,
  BuildingIcon,
  GraduationCapIcon,
  HomeIcon,
  ScaleIcon,
} from './Icons';

const MOBILE_NAV_TABS = [
  {
    key: 'home',
    label: 'Home',
    href: '/',
    icon: HomeIcon,
    match: (p: string) => p === '/',
  },
  {
    key: 'colleges',
    label: 'Colleges',
    href: '/colleges/',
    icon: BuildingIcon,
    match: (p: string) =>
      p.startsWith('/colleges') ||
      p.includes('-colleges') ||
      p.startsWith('/btech') ||
      p.startsWith('/mba') ||
      p.startsWith('/engineering') ||
      p.startsWith('/medical') ||
      p.startsWith('/mca') ||
      p.startsWith('/bca') ||
      p.startsWith('/bsc') ||
      p.startsWith('/polytechnic'),
  },
  {
    key: 'exams',
    label: 'Exams',
    href: '/exams/',
    icon: GraduationCapIcon,
    match: (p: string) =>
      p.startsWith('/exams') ||
      p.includes('counselling') ||
      p.includes('cutoff') ||
      p.includes('admission') ||
      p.startsWith('/tools'),
  },
  {
    key: 'boards',
    label: 'Boards',
    href: '/boards/',
    icon: BookOpenIcon,
    match: (p: string) =>
      p.startsWith('/boards') ||
      p.startsWith('/cbse') ||
      p.startsWith('/chse') ||
      p.startsWith('/bse-') ||
      p.includes('scholarship'),
  },
  {
    key: 'compare',
    label: 'Compare',
    href: '/compare/',
    icon: ScaleIcon,
    match: (p: string) => p.startsWith('/compare'),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname() || '/';
  const { compareSlugs } = useDirectory();

  // Yield bottom space seamlessly to CompareBar whenever colleges are queued for comparison
  if (compareSlugs.length > 0) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e2e8f0] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(15,23,42,0.06)] backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid h-14 max-w-lg grid-cols-5 items-stretch">
        {MOBILE_NAV_TABS.map((tab) => {
          const active = tab.match(pathname);
          const Icon = tab.icon;
          return (
            <Link
              prefetch={false}
              key={tab.key}
              href={tab.href}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 px-1 text-[10.5px] font-semibold transition active:bg-[#fff3ee] ${
                active ? 'text-[#f35514]' : 'text-[#475569] hover:text-[#f35514]'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 top-0 h-0.5 rounded-b-full bg-[#f35514]"
                />
              )}
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
