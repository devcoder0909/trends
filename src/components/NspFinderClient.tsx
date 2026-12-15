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
      className="card-editorial scroll-mt-24 bg-[#f7f7f7] p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-normal tracking-[-0.01em] text-[#0a0b0d] sm:text-xl">
            Interactive NSP Scheme Matcher (scholarships.gov.in)
          </h2>
          <p className="mt-1 text-sm text-[#5b616e]">
            Select your study level, eligibility profile, and family income to shortlist matching Central, AICTE, UGC &amp; Ministry schemes on NSP.
          </p>
        </div>
        <Link
          href="/ossp-odisha-scholarship-portal/"
          className="rounded-full bg-[#eef0f3] px-4 py-2 text-xs font-medium text-[#05b169] transition hover:bg-[#dee1e6]"
        >
          Compare with OSSP Odisha Schemes &rarr;
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1.5 text-xs font-medium text-[#5b616e]">
          Academic / Course Level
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
          Student Eligibility Profile
          <select
            value={selectedProfile}
            onChange={(e) => setSelectedProfile(e.target.value)}
            className="rounded-full border border-[#dee1e6] bg-white px-3.5 py-2 text-sm font-normal text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
          >
            {PROFILES.map((prof) => (
              <option key={prof} value={prof}>
                {prof}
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
            {INCOME_BANDS.map((b) => (
              <option key={b.label} value={b.maxRupees}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 space-y-3">
        <div className="num-mono text-xs font-medium uppercase tracking-wide text-[#5b616e]">
          Matching Central / NSP Schemes ({matching.length} found)
        </div>

        {matching.length === 0 ? (
          <div className="card-editorial p-4 text-sm text-[#5b616e]">
            No central NSP scheme matched this exact combination. Remember: students domiciled in Odisha can also check{' '}
            <Link href="/ossp-odisha-scholarship-portal/" className="font-medium text-[#0052ff] hover:underline">
              OSSP Odisha State Scholarships (e-Medhabruti up to Rs 8L / Nirman Shramik / Krishi Vidya Nidhi)
            </Link>{' '}
            or check institution-specific schemes on{' '}
            <a
              href="https://scholarships.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0052ff] hover:underline"
            >
              scholarships.gov.in
            </a>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {matching.map((s) => (
              <div key={s.id} className="card-editorial p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-sm font-semibold text-[#0a0b0d]">{s.name}</div>
                  <span className="num-mono rounded-full bg-[#eef0f3] px-3 py-0.5 text-xs font-medium text-[#05b169]">
                    {s.amount}
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium text-[#0052ff]">{s.agency}</div>
                <p className="mt-2 text-xs leading-relaxed text-[#5b616e]">{s.eligibility}</p>
                <div className="num-mono mt-1.5 text-xs font-medium text-[#0a0b0d]">Income Limit: {s.incomeLimitLabel}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
