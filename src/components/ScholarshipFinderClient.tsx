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
      className="card-editorial scroll-mt-24 bg-[#f7f7f7] p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-normal tracking-[-0.01em] text-[#0a0b0d] sm:text-xl">
            Interactive Odisha Scholarship Eligibility Checker
          </h2>
          <p className="mt-1 text-sm text-[#5b616e]">
            Select your course level, category, annual family income, and last exam percentage to shortlist matching{' '}
            <strong className="text-[#0a0b0d]">scholarship.odisha.gov.in</strong> schemes.
          </p>
        </div>
        <Link
          href="/tools/odisha-college-fee-scholarship-roi-calculator/"
          className="rounded-full bg-[#0052ff] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#003ecc]"
        >
          Open Net Fee &amp; ROI Calculator &rarr;
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#5b616e]">
          Course Level
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="rounded-full border border-[#dee1e6] bg-white px-3.5 py-2 text-sm font-normal text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
          >
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#5b616e]">
          Social / Household Category
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-full border border-[#dee1e6] bg-white px-3.5 py-2 text-sm font-normal text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#5b616e]">
          Annual Family Income
          <select
            value={incomeBandRupees}
            onChange={(e) => setIncomeBandRupees(Number(e.target.value))}
            className="rounded-full border border-[#dee1e6] bg-white px-3.5 py-2 text-sm font-normal text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
          >
            {INCOME_BRACKETS.map((b) => (
              <option key={b.label} value={b.maxRupees}>
                {b.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#5b616e]">
          Qualifying Exam Marks (%)
          <input
            type="number"
            min={0}
            max={100}
            step={0.5}
            value={marksPercent}
            onChange={(e) => setMarksPercent(e.target.value)}
            className="num-mono rounded-full border border-[#dee1e6] bg-white px-3.5 py-2 text-sm font-normal text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-5 space-y-3">
        <div className="num-mono text-xs font-medium uppercase tracking-wide text-[#5b616e]">
          Matching OSSP Schemes ({matchingSchemes.length} found)
        </div>

        {matchingSchemes.length === 0 ? (
          <div className="card-editorial p-4 text-sm text-[#5b616e]">
            No direct state income/merit match under selected filters. Note: Students above Rs 8L income or below 60% may still check{' '}
            <strong className="text-[#0a0b0d]">Kalinga Sikhya Sathi (1% loan subvention)</strong>, <strong className="text-[#0a0b0d]">CHSE / university merit awards</strong>, or institutional scholarships on{' '}
            <a
              href="https://scholarship.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0052ff] hover:underline"
            >
              scholarship.odisha.gov.in
            </a>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {matchingSchemes.map((s) => (
              <div key={s.id} className="card-editorial p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-sm font-semibold text-[#0a0b0d]">{s.name}</div>
                  <span className="num-mono rounded-full bg-[#eef0f3] px-3 py-0.5 text-xs font-medium text-[#05b169]">
                    {s.benefitAmount}
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium text-[#0052ff]">{s.department}</div>
                <div className="mt-2 text-xs leading-relaxed text-[#5b616e]">
                  <strong className="text-[#0a0b0d]">Requirement:</strong> {s.minMarksLabel} · {s.incomeLimitLabel}
                </div>
                <div className="mt-1.5 text-xs text-[#7c828a]">
                  <strong className="text-[#5b616e]">Note:</strong> {s.exclusions}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
