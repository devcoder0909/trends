'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { CollegeLogo } from './CollegeLogo';
import { ArrowRightIcon, ChevronRightIcon } from './Icons';

export interface Top10TableRow {
  rank: number;
  slug: string;
  name: string;
  shortName: string;
  cityName: string;
  ownership: string;
  logoUrl: string | null;
  nirfSummary: string | null;
  cutoffLabel: string;
  placementLabel: string;
  feeLabel: string;
}

export interface Top10CourseTab {
  key: string;
  label: string;
  href: string;
  totalCount: number;
  rows: Top10TableRow[];
}

interface Top10CollegesTableProps {
  tabs: Top10CourseTab[];
  academicSession: string;
  lastUpdatedDisplay?: string;
}

export function Top10CollegesTable({
  tabs,
  academicSession,
  lastUpdatedDisplay,
}: Top10CollegesTableProps) {
  const [activeKey, setActiveKey] = useState<string>(tabs[0]?.key || '');
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeTab = tabs.find((t) => t.key === activeKey) || tabs[0];
  if (!activeTab) return null;

  return (
    <section
      aria-labelledby="top-10-odisha-heading"
      className="card-editorial space-y-4 p-4 sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="top-10-odisha-heading"
            className="text-lg font-medium tracking-[-0.3px] text-[#201515] sm:text-2xl"
          >
            Top 10 Colleges in Odisha (<span className="num-mono">{academicSession}</span>)
          </h2>
          <p className="mt-0.5 text-xs text-[#605d52]">
            Filter by course using the same verified ranking, cutoff, placement &amp; fee data used across our directory
            {lastUpdatedDisplay ? (
              <span className="ml-2 inline-flex rounded-full bg-[#f8f4f0] px-2 py-0.5 text-[10px] font-semibold text-[#201515]">
                Verified {lastUpdatedDisplay}
              </span>
            ) : null}
          </p>
        </div>
        <Link
          prefetch={false}
          href={activeTab.href}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#c2410c] hover:text-[#ff4f00] hover:underline"
        >
          <span>View All {activeTab.label} ({activeTab.totalCount})</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Horizontal Universal Course Chips + Right Scroll Arrow */}
      <div className="relative flex items-center gap-2">
        <div
          ref={scrollRef}
          data-hscroll="true"
          role="tablist"
          aria-label="Filter Top 10 Colleges by course"
          className="chip-scroll flex-1 py-0.5 pr-2"
        >
          {tabs.map((tab) => {
            const isActive = tab.key === activeTab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveKey(tab.key)}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition ${
                  isActive
                    ? 'border-[#201515] bg-[#201515] text-[#f8f4f0]'
                    : 'border-[#e5dfd5] bg-[#fffefb] text-[#201515] hover:border-[#ff4f00] hover:text-[#c2410c]'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollRef.current?.scrollBy({ left: 220, behavior: 'smooth' })}
          aria-label="Scroll courses right"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e5dfd5] bg-[#fffefb] text-[#201515] shadow-xs transition hover:border-[#201515] hover:bg-[#f8f4f0] sm:inline-flex"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>

      {/* Mobile Native Rank Cards (< md) */}
      <div className="space-y-2.5 md:hidden">
        {activeTab.rows.map((row) => (
          <Link
            key={`m-${activeTab.key}-${row.slug}`}
            prefetch={false}
            href={`/colleges/${row.slug}/`}
            className="block rounded-xl border border-[#e5dfd5] bg-[#fffefb] p-3.5 transition active:bg-[#f8f4f0]"
          >
            <div className="flex items-start gap-3">
              <CollegeLogo
                name={row.name}
                shortName={row.shortName}
                logoUrl={row.logoUrl}
                ownership={row.ownership}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-1.5">
                  <span className="num-mono inline-flex items-center rounded-full bg-[#201515] px-2 py-0.5 text-[10px] font-semibold text-white">
                    #{row.rank}
                  </span>
                  {row.nirfSummary && (
                    <span className="inline-flex rounded-full border border-[#e5dfd5] bg-[#f8f4f0] px-2 py-0.5 text-[10px] font-semibold text-[#201515]">
                      {row.nirfSummary}
                    </span>
                  )}
                </div>
                <div className="text-[13px] font-semibold leading-snug text-[#201515]">
                  {row.name}
                </div>
                <div className="mt-0.5 text-[11px] text-[#605d52]">
                  {row.cityName}, Odisha · {row.ownership}
                </div>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-lg border border-[#efeae3] bg-[#f8f4f0]/60 px-2.5 py-2 text-[11px]">
              <div className="min-w-0">
                <div className="text-[10px] font-medium uppercase tracking-wide text-[#605d52]">Total Fees</div>
                <div className="num-mono truncate font-semibold text-[#201515]">{row.feeLabel}</div>
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-medium uppercase tracking-wide text-[#605d52]">Placements</div>
                <div className="num-mono truncate font-semibold text-[#15803d]">{row.placementLabel}</div>
              </div>
              <div className="min-w-0 text-right">
                <div className="text-[10px] font-medium uppercase tracking-wide text-[#605d52]">Exam / Cutoff</div>
                <div className="truncate font-medium text-[#2f2a26]">{row.cutoffLabel}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Desktop Comparison Table (>= md) */}
      <div className="table-shell hidden md:block">
        <table className="data-table">
          <thead>
            <tr>
              <th className="w-14 text-center">Rank</th>
              <th className="w-[34%]">College</th>
              <th className="w-[15%]">Ranking</th>
              <th className="w-[21%]">Cutoff / Exam</th>
              <th className="w-[15%]">Placements</th>
              <th className="w-[15%] text-right">Total Fees</th>
            </tr>
          </thead>
          <tbody>
            {activeTab.rows.map((row) => (
              <tr key={`${activeTab.key}-${row.slug}`}>
                <td className="num-mono text-center font-semibold text-[#c2410c]">#{row.rank}</td>
                <td>
                  <Link
                    prefetch={false}
                    href={`/colleges/${row.slug}/`}
                    className="group flex items-center gap-3"
                  >
                    <CollegeLogo
                      name={row.name}
                      shortName={row.shortName}
                      logoUrl={row.logoUrl}
                      ownership={row.ownership}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold leading-snug text-[#201515] group-hover:text-[#c2410c]">
                        {row.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#605d52]">
                        {row.cityName}, Odisha · {row.ownership}
                      </div>
                    </div>
                  </Link>
                </td>
                <td className="text-xs text-[#2f2a26]">
                  {row.nirfSummary ? (
                    <span className="inline-flex rounded-full border border-[#e5dfd5] bg-[#f8f4f0] px-2.5 py-0.5 text-[11px] font-semibold text-[#201515]">
                      {row.nirfSummary}
                    </span>
                  ) : (
                    <span className="text-[#939084]">—</span>
                  )}
                </td>
                <td className="text-xs text-[#2f2a26]">{row.cutoffLabel}</td>
                <td className="num-mono whitespace-nowrap text-xs font-medium text-[#15803d]">{row.placementLabel}</td>
                <td className="num-mono whitespace-nowrap text-right text-xs font-semibold text-[#201515]">{row.feeLabel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Direct Core Hub Links (Anti-Cannibalization & Discoverability) */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[#efeae3] pt-3 text-xs">
        <span className="font-semibold text-[#605d52]">Priority Hubs:</span>
        <Link prefetch={false} href="/engineering-colleges-odisha/" className="font-semibold text-[#c2410c] hover:underline">
          Engineering Colleges in Odisha
        </Link>
        <span className="text-[#c5c0b1]">·</span>
        <Link prefetch={false} href="/btech/bhubaneswar/" className="font-semibold text-[#c2410c] hover:underline">
          Top BTech Colleges in Bhubaneswar
        </Link>
        <span className="text-[#c5c0b1]">·</span>
        <Link prefetch={false} href="/top-diploma-colleges-in-bhubaneswar/" className="font-semibold text-[#c2410c] hover:underline">
          Diploma &amp; Polytechnic Colleges in Bhubaneswar
        </Link>
        <span className="text-[#c5c0b1]">·</span>
        <Link prefetch={false} href="/chse-board/" className="font-semibold text-[#c2410c] hover:underline">
          CHSE Odisha +2 Exam 2027
        </Link>
        <span className="text-[#c5c0b1]">·</span>
        <Link prefetch={false} href="/cbse-board/" className="font-semibold text-[#c2410c] hover:underline">
          CBSE Board Exam 2027
        </Link>
      </div>
    </section>
  );
}
