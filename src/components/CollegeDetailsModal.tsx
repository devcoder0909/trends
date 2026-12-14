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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4">
          <div>
            <div className="mb-1.5 flex flex-wrap gap-1.5 text-xs font-semibold">
              <span
                className={`rounded-full px-2.5 py-0.5 ${
                  isGovt ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {college.ownershipDisplay}
              </span>
              {college.naacGrade && (
                <span className="rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-green-800">
                  NAAC {college.naacGrade}
                </span>
              )}
              {college.nirfSummary && (
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-indigo-800">
                  {college.nirfSummary}
                </span>
              )}
            </div>
            <h2 id="college-modal-title" className="text-lg font-extrabold text-slate-900">
              {college.name}
            </h2>
            <p className="text-xs text-slate-500">
              {college.cityName}, {college.district} · Active Tab: {activeCourseTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick details modal"
            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            Close &times;
          </button>
        </div>

        <div className="space-y-5 p-5 text-sm">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-xs font-semibold uppercase text-slate-500">Admission Channel &amp; Exams</div>
              <div className="mt-1 font-medium text-slate-900">
                {college.admissionChannel || college.exams.join(', ') || 'Verify on official portal'}
              </div>
              {college.cutoffSnapshot && (
                <div className="mt-1.5 text-xs text-indigo-800">
                  <strong>Cutoff Snapshot:</strong> {college.cutoffSnapshot}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-xs font-semibold uppercase text-slate-500">Placements &amp; Seats</div>
              <div className="mt-1 font-medium text-slate-900">
                {college.placementSummary || 'Verify official NIRF / placement report'}
              </div>
              {college.seatIntakeSnapshot && (
                <div className="mt-1.5 text-xs text-slate-600">
                  <strong>Intake:</strong> {college.seatIntakeSnapshot}
                </div>
              )}
            </div>
          </div>

          {college.placementsSummary?.top_recruiters && college.placementsSummary.top_recruiters.length > 0 && (
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase text-slate-500">Verified Top Recruiters</div>
              <div className="flex flex-wrap gap-1.5">
                {college.placementsSummary.top_recruiters.map((rec) => (
                  <span
                    key={rec}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                  >
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">Offered Courses &amp; Verified Total Fees</h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr className="border-b border-slate-200">
                    <th className="p-2.5 font-semibold">Course</th>
                    <th className="p-2.5 font-semibold">Duration</th>
                    <th className="p-2.5 font-semibold">Verified Total Fees</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {college.offeredCourses.map((oc) => (
                    <tr key={oc.course}>
                      <td className="p-2.5 font-semibold text-slate-900">{oc.course}</td>
                      <td className="p-2.5 text-slate-700">{oc.duration}</td>
                      <td className="p-2.5 text-slate-700">{oc.totalFeesInr || 'Verify on official portal'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/colleges/${college.slug}/`}
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Open Full College Profile &rarr;
              </Link>
              <button
                type="button"
                onClick={() => onToggleCompare(college.slug)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                  isCompared
                    ? 'border-blue-600 bg-blue-50 text-blue-800'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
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
                className="text-xs font-semibold text-blue-700 underline hover:text-blue-900"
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
