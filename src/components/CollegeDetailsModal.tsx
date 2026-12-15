'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import type { EnrichedRankingCollege } from '@/lib/data/course-rankings';

interface CollegeDetailsModalProps {
  college: EnrichedRankingCollege | null;
  activeCourseTitle: string;
  onClose: () => void;
  onToggleCompare: (slug: string) => void;
  isCompared: boolean;
}

export function CollegeDetailsModal({
  college,
  activeCourseTitle,
  onClose,
  onToggleCompare,
  isCompared,
}: CollegeDetailsModalProps) {
  useEffect(() => {
    if (!college) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [college, onClose]);

  if (!college) return null;

  const isGovt = college.ownership === 'Government' || college.ownership === 'Government-Aided';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="college-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#dee1e6] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[#dee1e6] bg-white px-6 py-4">
          <div>
            <div className="mb-1.5 flex flex-wrap gap-1.5 text-xs font-medium">
              <span
                className={`rounded-full bg-[#eef0f3] px-2.5 py-0.5 ${
                  isGovt ? 'text-[#05b169]' : 'text-[#5b616e]'
                }`}
              >
                {college.ownershipDisplay}
              </span>
              {college.naacGrade && (
                <span className="num-mono rounded-full bg-[#eef0f3] px-2.5 py-0.5 text-[#05b169]">
                  NAAC {college.naacGrade}
                </span>
              )}
              {college.nirfSummary && (
                <span className="num-mono rounded-full bg-[#eef0f3] px-2.5 py-0.5 text-[#0a0b0d]">
                  {college.nirfSummary}
                </span>
              )}
            </div>
            <h2 id="college-modal-title" className="text-lg font-medium tracking-[-0.01em] text-[#0a0b0d]">
              {college.name}
            </h2>
            <p className="text-xs text-[#5b616e]">
              {college.cityName}, {college.district} · Active Tab: {activeCourseTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick details modal"
            className="rounded-full bg-[#eef0f3] px-3 py-1 text-xs font-medium text-[#0a0b0d] hover:bg-[#dee1e6]"
          >
            Close &times;
          </button>
        </div>

        <div className="space-y-5 p-6 text-sm">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#eef0f3] bg-[#f7f7f7] p-4">
              <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Admission Channel &amp; Exams</div>
              <div className="mt-1 font-medium text-[#0a0b0d]">
                {college.admissionChannel || college.exams.join(', ') || 'Verify on official portal'}
              </div>
              {college.cutoffSnapshot && (
                <div className="mt-1.5 text-xs text-[#0052ff]">
                  <strong className="font-semibold">Cutoff Snapshot:</strong> {college.cutoffSnapshot}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#eef0f3] bg-[#f7f7f7] p-4">
              <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Placements &amp; Seats</div>
              <div className="num-mono mt-1 font-medium text-[#0a0b0d]">
                {college.placementSummary || 'Verify official NIRF / placement report'}
              </div>
              {college.seatIntakeSnapshot && (
                <div className="mt-1.5 text-xs text-[#5b616e]">
                  <strong className="font-semibold text-[#0a0b0d]">Intake:</strong> {college.seatIntakeSnapshot}
                </div>
              )}
            </div>
          </div>

          {college.placementsSummary?.top_recruiters && college.placementsSummary.top_recruiters.length > 0 && (
            <div>
              <div className="mb-2 text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Verified Top Recruiters</div>
              <div className="flex flex-wrap gap-1.5">
                {college.placementsSummary.top_recruiters.map((rec) => (
                  <span
                    key={rec}
                    className="rounded-full bg-[#eef0f3] px-3 py-1 text-xs font-medium text-[#0a0b0d]"
                  >
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-2 text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Offered Courses &amp; Verified Total Fees</h3>
            <div className="overflow-x-auto rounded-2xl border border-[#dee1e6]">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-[#f7f7f7] text-[#5b616e]">
                  <tr className="border-b border-[#dee1e6]">
                    <th className="p-3 font-medium">Course</th>
                    <th className="p-3 font-medium">Duration</th>
                    <th className="p-3 font-medium">Verified Total Fees</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dee1e6]">
                  {college.offeredCourses.map((oc) => (
                    <tr key={oc.course}>
                      <td className="p-3 font-medium text-[#0a0b0d]">{oc.course}</td>
                      <td className="num-mono p-3 text-[#5b616e]">{oc.duration}</td>
                      <td className="num-mono p-3 text-[#0a0b0d]">{oc.totalFeesInr || 'Verify on official portal'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dee1e6] pt-4">
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/colleges/${college.slug}/`}
                className="rounded-full bg-[#0052ff] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#003ecc]"
              >
                Open Full College Profile &rarr;
              </Link>
              <button
                type="button"
                onClick={() => onToggleCompare(college.slug)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  isCompared
                    ? 'bg-[#0a0b0d] text-white'
                    : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
                }`}
              >
                {isCompared ? 'Added to Compare' : '+ Compare'}
              </button>
            </div>

            {college.officialWebsite && (
              <a
                href={college.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#0052ff] hover:underline"
              >
                Official Portal ({new URL(college.officialWebsite).hostname}) &nearr;
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
