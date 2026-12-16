'use client';

import React from 'react';
import Link from 'next/link';
import { useDirectory, type CompactCollegeInfo } from './DirectoryProvider';
import { CollegeLogo } from './CollegeLogo';
import {
  formatConciseFee,
  formatConcisePlacement,
  formatCoursesSummaryList,
  pickPrimaryFeeForTokens,
} from '@/lib/data/formatters';
import { resolveExamHref } from '@/lib/exam-links';
import {
  ArrowRightIcon,
  AwardIcon,
  BookmarkIcon,
  GraduationCapIcon,
  MapPinIcon,
  ScaleIcon,
} from './Icons';

export function CollegeCard({
  college,
  priorityCourses,
  priorityExams,
}: {
  college: CompactCollegeInfo;
  priorityCourses?: string[];
  priorityExams?: string[];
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

  const coursesSummary = formatCoursesSummaryList(displayCourses, 3);
  const primaryFee =
    pickPrimaryFeeForTokens(college.courseFees || [], college.feeSummary, priorityCourses || []) ??
    formatConciseFee(college.feeSummary);
  const concisePlacement = formatConcisePlacement(college.placementSummary);
  const extraTag = priorityExams?.length && displayExams.length > 0 ? displayExams[0] : null;

  return (
    <article className="card-editorial-hover flex h-full flex-col p-3.5 sm:p-4">
      <div className="space-y-3 pb-3.5">
        <div className="flex items-start gap-3">
          <CollegeLogo
            name={college.name}
            shortName={college.shortName}
            logoUrl={college.logoUrl}
            ownership={college.ownership}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.2px] ${
                  isGovt ? 'border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f1f5f9] text-[#334155]'
                }`}
              >
                {college.ownership}
              </span>
              {college.naacGrade && (
                <span className="inline-flex items-center gap-1 rounded bg-[#f0fdf4] px-1.5 py-0.5 text-[10px] font-semibold text-[#15803d]">
                  <AwardIcon className="h-3 w-3" />
                  <span>NAAC {college.naacGrade}</span>
                </span>
              )}
              {college.nirfSummary && (
                <span className="num-mono rounded border border-[#ffcab8] bg-[#fff3ee] px-1.5 py-0.5 text-[10px] font-semibold text-[#f35514]">
                  {college.nirfSummary}
                </span>
              )}
            </div>

            <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-semibold leading-[1.35] text-[#0f172a]">
              <Link prefetch={false} href={`/colleges/${college.slug}/`} className="hover:text-[#f35514] hover:underline">
                {college.name}
              </Link>
            </h3>

            <p className="mt-1 flex items-center gap-1 truncate text-xs text-[#475569]">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
              <span className="truncate">{college.cityName}, {college.stateName || 'India'} · {college.institutionType}</span>
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#f1f5f9] rounded-lg border border-[#f1f5f9] bg-[#f8fafc] text-xs">
          {coursesSummary && (
            <div className="flex items-center justify-between gap-2.5 px-3 py-2 sm:gap-4">
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[#475569]">
                <GraduationCapIcon className="h-3.5 w-3.5 text-[#94a3b8]" />
                <span>Courses</span>
              </span>
              <span className="min-w-0 truncate text-right font-medium text-[#0f172a]">
                {coursesSummary}
              </span>
            </div>
          )}

          {extraTag && (() => {
            const examHref = resolveExamHref(extraTag);
            return (
              <div className="flex items-center justify-between gap-2.5 px-3 py-2 sm:gap-4">
                <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[#475569]">Entrance</span>
                {examHref ? (
                  <Link
                    prefetch={false}
                    href={examHref}
                    className="min-w-0 truncate text-right font-semibold text-[#f35514] hover:underline"
                  >
                    {extraTag}
                  </Link>
                ) : (
                  <span className="min-w-0 truncate text-right font-medium text-[#0f172a]">{extraTag}</span>
                )}
              </div>
            );
          })()}

          {primaryFee && (
            <div className="flex items-center justify-between gap-2.5 px-3 py-2 sm:gap-4">
              <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[#475569]">Fees</span>
              <span className="num-mono min-w-0 truncate text-right font-medium text-[#0f172a]">
                {primaryFee}
              </span>
            </div>
          )}

          {concisePlacement && (
            <div className="flex items-center justify-between gap-2.5 px-3 py-2 sm:gap-4">
              <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[#475569]">Placements</span>
              <span className="num-mono min-w-0 truncate text-right font-medium text-[#15803d]">
                {concisePlacement}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#f1f5f9] pt-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleShortlist(college.slug)}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Remove ${college.shortName} from shortlist` : `Save ${college.shortName}`}
            className={`inline-flex h-10 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition sm:h-8 ${
              isSaved
                ? 'border border-[#ffcab8] bg-[#fff3ee] text-[#f35514]'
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
            className={`inline-flex h-10 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition sm:h-8 ${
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
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#f35514] px-3.5 text-xs font-semibold text-white transition hover:bg-[#9a3412] sm:h-8"
        >
          <span>View College</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
