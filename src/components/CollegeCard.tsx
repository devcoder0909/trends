'use client';

import React from 'react';
import Link from 'next/link';
import { useDirectory, type CompactCollegeInfo } from './DirectoryProvider';
import { CollegeLogo } from './CollegeLogo';
import {
  formatCardExamLabel,
  formatCompactNaac,
  formatCompactNirf,
  formatConciseFee,
  formatCoursesSummaryList,
  formatFeeAmountOnly,
  formatSinglePackage,
  pickPrimaryFeeForTokens,
} from '@/lib/data/formatters';
import { resolveExamHref } from '@/lib/exam-links';
import {
  ArrowRightIcon,
  BookmarkIcon,
  MapPinIcon,
  ScaleIcon,
} from './Icons';

export type CollegeCardCollege = Pick<
  CompactCollegeInfo,
  | 'slug'
  | 'name'
  | 'shortName'
  | 'logoUrl'
  | 'ownership'
  | 'nirfSummary'
  | 'naacGrade'
  | 'courses'
  | 'exams'
  | 'courseFees'
  | 'feeSummary'
  | 'cardPackage'
  | 'cityName'
  | 'stateName'
> & { placementSummary?: string | null };

export function CollegeCard({
  college,
  priorityCourses,
  priorityExams,
  priorityLogo = false,
}: {
  college: CollegeCardCollege;
  priorityCourses?: string[];
  priorityExams?: string[];
  priorityLogo?: boolean;
}) {
  const { shortlistedSlugs, compareSlugs, toggleShortlist, toggleCompare } = useDirectory();
  const isSaved = shortlistedSlugs.includes(college.slug);
  const isCompared = compareSlugs.includes(college.slug);
  const isGovt = college.ownership === 'Government' || college.ownership === 'Government-Aided';

  const displayCourses = priorityCourses?.length
    ? [
        ...college.courses.filter((cr) =>
          priorityCourses.some((p) => cr.toLowerCase().includes(p.toLowerCase())),
        ),
        ...college.courses.filter(
          (cr) => !priorityCourses.some((p) => cr.toLowerCase().includes(p.toLowerCase())),
        ),
      ]
    : college.courses;

  const displayExams = priorityExams?.length
    ? [
        ...college.exams.filter((ex) =>
          priorityExams.some((p) => ex.toLowerCase().includes(p.toLowerCase())),
        ),
        ...college.exams.filter(
          (ex) => !priorityExams.some((p) => ex.toLowerCase().includes(p.toLowerCase())),
        ),
      ]
    : college.exams;

  const compactNirf = formatCompactNirf(college.nirfSummary);
  const compactNaac = formatCompactNaac(college.naacGrade);
  const coursesSummary = formatCoursesSummaryList(displayCourses, 3);
  const rawPrimaryFee =
    pickPrimaryFeeForTokens(college.courseFees || [], college.feeSummary, priorityCourses || []) ??
    formatConciseFee(college.feeSummary);
  const feeAmount = formatFeeAmountOnly(rawPrimaryFee);

  const cardPkg =
    college.cardPackage ?? formatSinglePackage(college.placementSummary ?? null);

  const seenExams = new Set<string>();
  const topExams: Array<{ raw: string; label: string; href: string | null }> = [];
  for (const ex of displayExams) {
    const label = formatCardExamLabel(ex);
    const key = label.toLowerCase();
    if (!label || seenExams.has(key)) continue;
    seenExams.add(key);
    topExams.push({ raw: ex, label, href: resolveExamHref(ex) ?? resolveExamHref(label) });
    if (topExams.length === 2) break;
  }

  return (
    <article className="card-editorial-hover flex h-full flex-col p-3.5 sm:p-4">
      {/* Row 1: Uniform Single-Line Badges Strip */}
      <div className="mb-2.5 flex min-h-[22px] flex-nowrap items-center justify-between gap-2 overflow-hidden">
        <span
          className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold tracking-[0.2px] ${
            isGovt ? 'border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]' : 'border border-[#e2e8f0] bg-[#f1f5f9] text-[#334155]'
          }`}
        >
          {isGovt ? 'Government' : college.ownership}
        </span>

        <div className="flex min-w-0 items-center gap-1.5 overflow-hidden">
          {compactNirf && (
            <span className="num-mono shrink-0 rounded border border-[#ffcab8] bg-[#fff3ee] px-1.5 py-0.5 text-[10px] font-semibold text-[#c2410c]">
              {compactNirf}
            </span>
          )}
          {!compactNirf && compactNaac && (
            <span className="shrink-0 rounded border border-[#bbf7d0] bg-[#f0fdf4] px-1.5 py-0.5 text-[10px] font-semibold text-[#15803d]">
              {compactNaac}
            </span>
          )}
          {compactNirf && compactNaac && (
            <span className="hidden shrink-0 truncate rounded border border-[#bbf7d0] bg-[#f0fdf4] px-1.5 py-0.5 text-[10px] font-semibold text-[#15803d] sm:inline-block">
              {compactNaac}
            </span>
          )}
        </div>
      </div>

      {/* Row 2: Logo + Name + City, State */}
      <div className="mb-3 flex items-start gap-3">
        <CollegeLogo
          name={college.name}
          shortName={college.shortName}
          logoUrl={college.logoUrl}
          ownership={college.ownership}
          size="md"
          priority={priorityLogo}
        />
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 min-h-[2.6rem] text-[14px] font-semibold leading-[1.3] text-[#0f172a] sm:text-[15px]">
            <Link prefetch={false} href={`/colleges/${college.slug}/`} className="hover:text-[#c2410c] hover:underline">
              {college.name}
            </Link>
          </h3>
          <p className="mt-1 flex items-center gap-1 truncate text-xs text-[#64748b]">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#64748b]" />
            <span className="truncate">{college.cityName}, {college.stateName || 'India'}</span>
          </p>
        </div>
      </div>

      {/* Row 3: Aligned Metrics Box */}
      <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-xs">
        <div className="grid grid-cols-2 divide-x divide-[#e2e8f0]">
          <div className="min-w-0 px-3 py-2">
            <div className="text-[10px] font-medium uppercase tracking-[0.3px] text-[#64748b]">Fees</div>
            <div className="num-mono mt-0.5 truncate text-[13px] font-semibold text-[#0f172a]">
              {feeAmount || '—'}
            </div>
          </div>
          <div className="min-w-0 px-3 py-2">
            <div className="text-[10px] font-medium uppercase tracking-[0.3px] text-[#64748b]">
              {cardPkg ? (cardPkg.label === 'Median' ? 'Median Pkg' : cardPkg.label === 'Avg' ? 'Avg Pkg' : 'Stipend') : 'Median Pkg'}
            </div>
            <div className={`num-mono mt-0.5 truncate text-[13px] font-semibold ${cardPkg ? 'text-[#15803d]' : 'text-[#64748b]'}`}>
              {cardPkg ? cardPkg.value : '—'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[58px_1fr] items-center gap-2 border-t border-[#e2e8f0] px-3 py-2">
          <span className="text-[11px] font-medium text-[#64748b]">Courses</span>
          <span className="min-w-0 truncate text-right font-medium text-[#0f172a]">
            {coursesSummary || '—'}
          </span>
        </div>

        <div className="grid grid-cols-[58px_1fr] items-center gap-2 border-t border-[#e2e8f0] px-3 py-2">
          <span className="text-[11px] font-medium text-[#64748b]">Entrance</span>
          <div className="flex min-w-0 items-center justify-end gap-1.5 overflow-hidden">
            {topExams.length > 0 ? (
              topExams.map((ex, idx) => (
                <React.Fragment key={ex.raw}>
                  {idx > 0 && <span className="shrink-0 text-[#cbd5e1]">·</span>}
                  {ex.href ? (
                    <Link
                      prefetch={false}
                      href={ex.href}
                      className="truncate font-semibold text-[#c2410c] hover:underline"
                    >
                      {ex.label}
                    </Link>
                  ) : (
                    <span className="truncate font-medium text-[#0f172a]">{ex.label}</span>
                  )}
                </React.Fragment>
              ))
            ) : (
              <span className="text-[#64748b]">—</span>
            )}
          </div>
        </div>
      </div>

      {/* Row 4: Aligned Footer Actions */}
      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleShortlist(college.slug)}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Remove ${college.shortName} from shortlist` : `Save ${college.shortName}`}
            className={`inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium transition sm:h-8 ${
              isSaved
                ? 'border border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]'
                : 'border border-[#e2e8f0] bg-white text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a]'
            }`}
          >
            <BookmarkIcon className="h-3.5 w-3.5" filled={isSaved} />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(college.slug)}
            aria-pressed={isCompared}
            aria-label={isCompared ? `Remove ${college.shortName} from compare` : `Compare ${college.shortName}`}
            className={`inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium transition sm:h-8 ${
              isCompared
                ? 'bg-[#0f172a] text-white'
                : 'border border-[#e2e8f0] bg-white text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a]'
            }`}
          >
            <ScaleIcon className="h-3.5 w-3.5" />
            <span>{isCompared ? 'Added' : 'Compare'}</span>
          </button>
        </div>

        <Link
          prefetch={false}
          href={`/colleges/${college.slug}/`}
          className="inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-lg bg-[#c2410c] px-3 text-xs font-semibold text-white transition hover:bg-[#9a3412] sm:h-8"
        >
          <span>View College</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
