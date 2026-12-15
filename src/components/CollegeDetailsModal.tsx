'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import type { EnrichedRankingCollege } from '@/lib/data/course-rankings';
import { CollegeLogo } from './CollegeLogo';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_4px_12px_rgba(15,23,42,0.08)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[#e2e8f0] bg-white px-6 py-4">
          <div className="flex items-start gap-3">
            <CollegeLogo
              name={college.name}
              shortName={college.shortName}
              logoUrl={college.logoUrl}
              ownership={college.ownership}
              size="md"
              className="mt-0.5"
            />
            <div>
              <div className="mb-1.5 flex flex-wrap gap-1.5 text-xs font-semibold">
                <span
                  className={`rounded px-2 py-0.5 ${
                    isGovt ? 'bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f1f5f9] text-[#1e293b]'
                  }`}
                >
                  {college.ownershipDisplay}
                </span>
                {college.naacGrade && (
                  <span className="num-mono rounded bg-[#f0fdf4] px-2 py-0.5 text-[#15803d]">
                    NAAC {college.naacGrade}
                  </span>
                )}
                {college.nirfSummary && (
                  <span className="num-mono rounded bg-[#f0fdfa] px-2 py-0.5 text-[#0f766e]">
                    {college.nirfSummary}
                  </span>
                )}
              </div>
              <h2 id="college-modal-title" className="text-xl font-semibold tracking-[-0.2px] text-[#0f172a]">
                {college.name}
              </h2>
              <p className="text-xs text-[#475569]">
                {college.cityName}, {college.district} · Active Tab: {activeCourseTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick details modal"
            className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0f172a] hover:bg-[#f1f5f9]"
          >
            Close &times;
          </button>
        </div>

        <div className="space-y-5 p-6 text-sm">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Admission Channel &amp; Exams</div>
              <div className="mt-1 font-medium text-[#0f172a]">
                {college.admissionChannel || college.exams.join(', ') || 'Verify on official portal'}
              </div>
              {college.cutoffSnapshot && (
                <div className="mt-1.5 text-xs text-[#0f766e]">
                  <strong className="font-semibold">Cutoff Snapshot:</strong> {college.cutoffSnapshot}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Placements &amp; Seats</div>
              <div className="num-mono mt-1 font-medium text-[#0f172a]">
                {college.placementSummary || 'Verify official NIRF / placement report'}
              </div>
              {college.seatIntakeSnapshot && (
                <div className="mt-1.5 text-xs text-[#475569]">
                  <strong className="font-semibold text-[#0f172a]">Intake:</strong> {college.seatIntakeSnapshot}
                </div>
              )}
            </div>
          </div>

          {college.placementsSummary?.top_recruiters && college.placementsSummary.top_recruiters.length > 0 && (
            <div>
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Verified Top Recruiters</div>
              <div className="flex flex-wrap gap-1.5">
                {college.placementsSummary.top_recruiters.map((rec) => (
                  <span
                    key={rec}
                    className="rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-semibold text-[#1e293b]"
                  >
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Offered Courses &amp; Verified Total Fees</h3>
            <div className="overflow-x-auto rounded-xl border border-[#e2e8f0]">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-[#f1f5f9] text-[#1e293b]">
                  <tr className="border-b border-[#e2e8f0]">
                    <th className="p-3 font-semibold">Course</th>
                    <th className="p-3 font-semibold">Duration</th>
                    <th className="p-3 font-semibold">Verified Total Fees</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                  {college.offeredCourses.map((oc) => (
                    <tr key={oc.course}>
                      <td className="p-3 font-semibold text-[#0f172a]">{oc.course}</td>
                      <td className="num-mono p-3 text-[#475569]">{oc.duration}</td>
                      <td className="num-mono p-3 font-medium text-[#0f172a]">{oc.totalFeesInr || 'Verify on official portal'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f1f5f9] pt-4">
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/colleges/${college.slug}/`}
                className="rounded-lg bg-[#0f766e] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#115e59]"
              >
                Open Full College Profile &rarr;
              </Link>
              <button
                type="button"
                onClick={() => onToggleCompare(college.slug)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  isCompared
                    ? 'bg-[#0f766e] text-white'
                    : 'border border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f1f5f9]'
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
                className="text-xs font-semibold text-[#0f766e] hover:underline"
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
