'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { NspScheme } from '@/lib/seo/nsp';

interface NspFinderClientProps {
  schemes: NspScheme[];
}

const LEVELS = [
  'Technical Degree / Diploma (AICTE)',
  'General UG (+3)',
  'PG / Integrated',
  'Class 11–12 (+2)',
  'Class 9–10',
] as const;

const PROFILES = [
  'General Merit (>=80th %ile)',
  'Girl Student (Technical)',
  'PwD (>=40% Disability)',
  'SC / ST',
  'OBC / EBC / DNT',
  'Minority',
  'Orphan / Martyr Armed Forces / COVID Ward',
  'NER State Domicile (North East)',
] as const;

const INCOME_BANDS = [
  { label: 'Up to Rs 2.5 Lakh / year', maxRupees: 250000 },
  { label: 'Rs 2.5 Lakh – Rs 3.5 Lakh / year', maxRupees: 350000 },
  { label: 'Rs 3.5 Lakh – Rs 4.5 Lakh / year', maxRupees: 450000 },
  { label: 'Rs 4.5 Lakh – Rs 8 Lakh / year', maxRupees: 800000 },
  { label: 'Above Rs 8 Lakh / year', maxRupees: 2500000 },
] as const;

export function NspFinderClient({ schemes }: NspFinderClientProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>(LEVELS[0]);
  const [selectedProfile, setSelectedProfile] = useState<string>(PROFILES[0]);
  const [incomeBandRupees, setIncomeBandRupees] = useState<number>(450000);

  const matching = useMemo(() => {
    return schemes.filter((s) => {
      if (!s.levels.includes(selectedLevel)) return false;
      if (!s.profiles.includes(selectedProfile)) return false;
      if (incomeBandRupees > s.incomeLimitRupees) return false;
      return true;
    });
  }, [schemes, selectedLevel, selectedProfile, incomeBandRupees]);

  return (
    <section
      id="nsp-finder"
      aria-label="Interactive National Scholarship Portal Eligibility Finder"
      className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 shadow-xs scroll-mt-20"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            Interactive NSP Scheme Matcher (scholarships.gov.in)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select your study level, eligibility profile, and family income to shortlist matching Central, AICTE, UGC &amp; Ministry schemes on NSP.
          </p>
        </div>
        <Link
          href="/ossp-odisha-scholarship-portal/"
          className="rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
        >
          Compare with OSSP Odisha Schemes &rarr;
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700">
          Academic / Course Level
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
          Student Eligibility Profile
          <select
            value={selectedProfile}
            onChange={(e) => setSelectedProfile(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            {PROFILES.map((prof) => (
              <option key={prof} value={prof}>
                {prof}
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
            {INCOME_BANDS.map((b) => (
              <option key={b.label} value={b.maxRupees}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          Matching Central / NSP Schemes ({matching.length} found)
        </div>

        {matching.length === 0 ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            No central NSP scheme matched this exact combination. Remember: students domiciled in Odisha can also check{' '}
            <Link href="/ossp-odisha-scholarship-portal/" className="font-semibold underline">
              OSSP Odisha State Scholarships (e-Medhabruti up to Rs 8L / Nirman Shramik / Krishi Vidya Nidhi)
            </Link>{' '}
            or check institution-specific schemes on{' '}
            <a
              href="https://scholarships.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              scholarships.gov.in
            </a>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {matching.map((s) => (
              <div key={s.id} className="rounded-xl border border-blue-200 bg-white p-4 shadow-2xs">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-sm font-bold text-slate-900">{s.name}</div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    {s.amount}
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium text-blue-700">{s.agency}</div>
                <p className="mt-2 text-xs text-slate-600">{s.eligibility}</p>
                <div className="mt-1.5 text-xs font-medium text-slate-700">Income Limit: {s.incomeLimitLabel}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
