'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { OdishaScholarshipScheme } from '@/lib/seo/scholarships';
import { ScholarshipLogo } from './ScholarshipLogo';

interface ScholarshipFinderClientProps {
  schemes: OdishaScholarshipScheme[];
}

const LEVELS = [
  'UG (+3 BA/BSc/BCom/BBA/BCA)',
  'Technical / Professional (BTech/MBBS/MBA/MCA/BPharm/Nursing)',
  'PG (MA/MSc/MCom)',
  'Class 11–12 (+2)',
  'Class 9–10',
  'Diploma / ITI',
] as const;

const CATEGORIES = [
  'General',
  'SC / ST',
  'OBC / SEBC / EBC',
  'Construction Worker Ward (OB&OCWW)',
  'Farmer Household Ward (CM-KISAN / KALIA)',
  'Orphan / Single-Mother / Vulnerable (GSSY / Green Passage)',
  'Person with Benchmark Disability (>=40% UDID)',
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
      className="card-editorial scroll-mt-24 bg-[#f8fafc] p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
            Interactive Odisha Scholarship Eligibility Checker
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Select your course level, category, annual family income, and last exam percentage to shortlist matching{' '}
            <strong className="text-[#0f172a]">scholarship.odisha.gov.in</strong> schemes.
          </p>
        </div>
        <Link
          href="/tools/odisha-college-fee-scholarship-roi-calculator/"
          className="rounded-lg bg-[#c2410c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
        >
          Open Net Fee &amp; ROI Calculator &rarr;
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#475569]">
          Course Level
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm font-normal text-[#0f172a] focus:border-[#c2410c] focus:outline-none"
          >
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#475569]">
          Social / Household Category
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm font-normal text-[#0f172a] focus:border-[#c2410c] focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#475569]">
          Annual Family Income
          <select
            value={incomeBandRupees}
            onChange={(e) => setIncomeBandRupees(Number(e.target.value))}
            className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm font-normal text-[#0f172a] focus:border-[#c2410c] focus:outline-none"
          >
            {INCOME_BRACKETS.map((b) => (
              <option key={b.label} value={b.maxRupees}>
                {b.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#475569]">
          Qualifying Exam Marks (%)
          <input
            type="number"
            min={0}
            max={100}
            step={0.5}
            value={marksPercent}
            onChange={(e) => setMarksPercent(e.target.value)}
            className="num-mono rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm font-normal text-[#0f172a] focus:border-[#ff5522] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-5 space-y-3">
        <div className="num-mono text-xs font-medium uppercase tracking-wide text-[#475569]">
          Matching OSSP Schemes ({matchingSchemes.length} found)
        </div>

        {matchingSchemes.length === 0 ? (
          <div className="card-editorial p-4 text-sm text-[#475569]">
            No direct state income/merit match under selected filters. Note: Students above Rs 8L income or below 60% may still check{' '}
            <strong className="text-[#0f172a]">Kalinga Sikhya Sathi (1% loan subvention)</strong>, <strong className="text-[#0f172a]">CHSE / university merit awards</strong>, or institutional scholarships on{' '}
            <a
              href="https://scholarship.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#c2410c] hover:underline"
            >
              scholarship.odisha.gov.in
            </a>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {matchingSchemes.map((s) => (
              <div key={s.id} className="card-editorial p-5">
                <div className="flex items-start gap-3">
                  <ScholarshipLogo id={s.id} name={s.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="text-sm font-semibold text-[#0f172a]">{s.name}</div>
                      <span className="num-mono rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">
                        {s.benefitAmount}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#c2410c]">{s.department}</div>
                  </div>
                </div>
                <div className="mt-2 text-xs leading-relaxed text-[#475569]">
                  <strong className="text-[#0f172a]">Requirement:</strong> {s.minMarksLabel} · {s.incomeLimitLabel}
                </div>
                <div className="mt-1.5 text-xs text-[#64748b]">
                  <strong className="text-[#475569]">Note:</strong> {s.exclusions}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
