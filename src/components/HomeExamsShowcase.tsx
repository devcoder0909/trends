'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { ExamData, ExamStatus } from '@/lib/exams';
import { ExamLogo } from './ExamLogo';
import { ArrowRightIcon, FileCheckIcon } from './Icons';

export type HomeExamCardItem = Pick<
  ExamData,
  'slug' | 'shortName' | 'category' | 'conductingBody' | 'level' | 'status' | 'nextKeyDate'
>;

type ExamLevelFilter = 'All' | 'National' | 'State';

const STATUS_BADGE_CLASS: Record<ExamStatus, string> = {
  'Registration Open': 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  'Admit Card Out': 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
  'Exam Ongoing': 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
  'Result Awaited': 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
  Upcoming: 'border-[#e2e8f0] bg-[#f8fafc] text-[#475569]',
};

const LEVEL_TABS: ExamLevelFilter[] = ['All', 'National', 'State'];

export function HomeExamsShowcase({ exams }: { exams: HomeExamCardItem[] }) {
  const [filter, setFilter] = useState<ExamLevelFilter>('All');

  const counts = useMemo(() => {
    let national = 0;
    let state = 0;
    for (const exam of exams) {
      if (exam.level === 'National') national += 1;
      else state += 1;
    }
    return { All: exams.length, National: national, State: state };
  }, [exams]);

  const visibleExams = useMemo(() => {
    if (filter === 'All') return exams;
    return exams.filter((e) => e.level === filter);
  }, [exams, filter]);

  return (
    <section aria-labelledby="home-exams-heading" className="space-y-3.5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]">
              <FileCheckIcon className="h-4 w-4" />
            </span>
            <h2
              id="home-exams-heading"
              className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg"
            >
              All-India &amp; State Entrance Exams (2027 Cycle)
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#475569] sm:text-sm">
            Verified conducting bodies, live registration status, and next key dates across {exams.length} exams
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter entrance exams by level"
            className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-white p-1"
          >
            {LEVEL_TABS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#0f172a] text-white'
                      : 'text-[#475569] hover:bg-slate-100 hover:text-[#0f172a]'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`num-mono rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                      active ? 'bg-white/20 text-white' : 'bg-[#f1f5f9] text-[#475569]'
                    }`}
                  >
                    {counts[tab]}
                  </span>
                </button>
              );
            })}
          </div>

          <Link
            prefetch={false}
            href="/exams/"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#c2410c] hover:underline sm:text-[13px]"
          >
            <span>All {exams.length} Exams</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleExams.map((exam) => (
          <Link
            key={exam.slug}
            prefetch={false}
            href={`/exams/${exam.slug}/`}
            className="card-editorial-hover group flex h-full flex-col justify-between p-3.5"
          >
            <div>
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <ExamLogo slug={exam.slug} name={exam.shortName} size="sm" />
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[#0f172a] group-hover:text-[#c2410c]">
                      {exam.shortName}
                    </h3>
                    <div className="truncate text-[11px] font-medium text-[#64748b]">
                      {exam.category} · {exam.level}
                    </div>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-tight ${STATUS_BADGE_CLASS[exam.status]}`}
                >
                  {exam.status}
                </span>
              </div>

              <p className="mt-2.5 line-clamp-1 text-[11px] text-[#475569]" title={exam.conductingBody}>
                {exam.conductingBody}
              </p>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-dashed border-[#e2e8f0] pt-2 text-[11px]">
              <span className="num-mono min-w-0 truncate font-medium text-[#1e293b]">
                {exam.nextKeyDate}
              </span>
              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
            </div>
          </Link>
        ))}

        {filter === 'All' && (
          <Link
            prefetch={false}
            href="/exams/"
            className="card-editorial-hover flex h-full flex-col justify-between bg-[#f8fafc] p-4 sm:col-span-2 lg:col-span-1 xl:col-span-2"
          >
            <div>
              <span className="inline-flex rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#c2410c]">
                Full Exam Calendar
              </span>
              <div className="mt-2 text-sm font-semibold text-[#0f172a] sm:text-[15px]">
                Compare Dates, Syllabus, Cutoffs &amp; Accepting Colleges
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Every exam hub includes dedicated dates, syllabus, cutoff benchmarks, accepting colleges, and official portal links — free without login.
              </p>
            </div>
            <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#c2410c]">
              <span>Explore All {exams.length} Entrance Exams</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}
