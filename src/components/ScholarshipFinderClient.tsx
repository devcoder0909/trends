'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { OdishaScholarshipScheme } from '@/lib/seo/scholarships';

interface ScholarshipFinderClientProps {
  schemes: OdishaScholarshipScheme[];
}

const LEVELS = [
  'UG (+3 BA/BSc/BCom/BBA/BCA)',
  'Technical / Professional (BTech/MBBS/MBA/MCA/BPharm/Nursing)',
  'PG (MA/MSc/MCom)',
  'Class 11–12 (+2)',
  'Diploma / ITI',
] as const;

const CATEGORIES = [
  'General',
  'SC / ST',
  'OBC / SEBC / EBC',
  'Construction Worker Ward (OB&OCWW)',
  'Farmer Household Ward (CM-KISAN / KALIA)',
  'Orphan / Single-Mother / Vulnerable (GSSY / Green Passage)',
] as const;

const INCOME_BRACKETS = [
  { label: 'Up to Rs 2.5 Lakh / year', maxRupees: 250000 },
  { label: 'Rs 2.5 Lakh – Rs 8 Lakh / year', maxRupees: 800000 },
  { label: 'Above Rs 8 Lakh / year', maxRupees: 2500000 },
] as const;

export function ScholarshipFinderClient({ schemes }: ScholarshipFinderClientProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>(LEVELS[1]);
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0]);
  const [incomeBandRupees, setIncomeBandRupees] = useState<number>(800000);
  const [marksPercent, setMarksPercent] = useState<string>('65');

  const parsedMarks = Math.min(100, Math.max(0, Number(marksPercent) || 0));

  const matchingSchemes = useMemo(() => {
    return schemes.filter((s) => {
      if (!s.levels.includes(selectedLevel)) return false;
      if (!s.eligibleCategories.includes(selectedCategory)) return false;
      if (incomeBandRupees > s.incomeLimitRupees && s.incomeLimitRupees < 10000000) return false;
      if (s.minMarksPercent > 0 && parsedMarks < s.minMarksPercent) return false;
      return true;
    });
  }, [schemes, selectedLevel, selectedCategory, incomeBandRupees, parsedMarks]);

  return (
    <section
      id="eligibility-finder"
      aria-label="Interactive Odisha Scholarship Eligibility Finder"
      className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 shadow-xs scroll-mt-20"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            Interactive Odisha Scholarship Eligibility Checker
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select your course level, category, annual family income, and last exam percentage to shortlist matching{' '}
            <strong>scholarship.odisha.gov.in</strong> schemes.
          </p>
        </div>
        <Link
          href="/tools/odisha-college-fee-scholarship-roi-calculator/"
          className="rounded-lg border border-indigo-300 bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50"
        >
          Open Net Fee &amp; ROI Calculator &rarr;
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
          Course Level
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
          Social / Household Category
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
          Annual Family Income
          <select
            value={incomeBandRupees}
            onChange={(e) => setIncomeBandRupees(Number(e.target.value))}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            {INCOME_BRACKETS.map((b) => (
              <option key={b.label} value={b.maxRupees}>
                {b.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
          Qualifying Exam Marks (%)
          <input
            type="number"
            min={0}
            max={100}
            step={0.5}
            value={marksPercent}
            onChange={(e) => setMarksPercent(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          />
        </label>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Matching OSSP Schemes ({matchingSchemes.length} found)
        </div>

        {matchingSchemes.length === 0 ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            No direct state income/merit match under selected filters. Note: Students above Rs 8L income or below 60% may still check{' '}
            <strong>Kalinga Sikhya Sathi (1% loan subvention)</strong>, <strong>CHSE / university merit awards</strong>, or institutional scholarships on{' '}
            <a
              href="https://scholarship.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              scholarship.odisha.gov.in
            </a>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {matchingSchemes.map((s) => (
              <div key={s.id} className="rounded-xl border border-indigo-200 bg-white p-4 shadow-2xs">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-sm font-bold text-slate-900">{s.name}</div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    {s.benefitAmount}
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium text-indigo-700">{s.department}</div>
                <div className="mt-2 text-xs text-slate-600">
                  <strong>Requirement:</strong> {s.minMarksLabel} · {s.incomeLimitLabel}
                </div>
                <div className="mt-1.5 text-xs text-slate-500">
                  <strong>Note:</strong> {s.exclusions}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
