'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon, CalculatorIcon, CheckCircleIcon, ShieldCheckIcon } from './Icons';

interface NationalToolsClientProps {
  toolId: string;
}

const JEE_BANDS: Array<{ minMarks: number; pct: string; air: string; tier: string }> = [
  { minMarks: 250, pct: '99.90 – 99.99+', air: '1 – 1,500', tier: 'Top IITs (JEE Adv) / NIT Trichy, Surathkal, Warangal, NIT Rourkela CSE' },
  { minMarks: 210, pct: '99.50 – 99.89', air: '1,500 – 7,000', tier: 'NIT Rourkela Top Branches, IIIT Allahabad/Hyderabad, Top NITs' },
  { minMarks: 175, pct: '98.80 – 99.49', air: '7,000 – 17,000', tier: 'NIT Rourkela Core, IIIT Bhubaneswar CSE/IT, Mid NITs' },
  { minMarks: 140, pct: '97.20 – 98.79', air: '17,000 – 40,000', tier: 'NIT Home State Quota, IIITs, OUTR Bhubaneswar CSE/IT' },
  { minMarks: 105, pct: '93.50 – 97.19', air: '40,000 – 95,000', tier: 'OUTR Core, VSSUT Burla, IGIT Sarang, GFTIs' },
  { minMarks: 75, pct: '86.00 – 93.49', air: '95,000 – 2,00,000', tier: 'State Govt Engineering (PMEC/GCE), Top Private Autonomous' },
  { minMarks: 0, pct: 'Below 86.00', air: '2,00,000+', tier: 'OJEE State Counselling, Private B.Tech & University Entrance (KIITEE/SAAT)' },
];

const NEET_BANDS: Array<{ minScore: number; air: string; outlook: string }> = [
  { minScore: 685, air: '1 – 5,000', outlook: 'AIIMS Bhubaneswar / Top Central & State GMCs (15% AIQ & 85% State)' },
  { minScore: 645, air: '5,000 – 30,000', outlook: 'SCB Cuttack, MKCG Berhampur, VIMSAR Burla & State GMCs' },
  { minScore: 600, air: '30,000 – 80,000', outlook: 'Regional State GMCs (85% State Quota) / Category Borderline AIQ' },
  { minScore: 520, air: '80,000 – 1,80,000', outlook: 'State Govt Reserved Categories / Deemed MBBS (IMS & SUM, KIMS)' },
  { minScore: 400, air: '1,80,000 – 4,00,000', outlook: 'Deemed / Private MBBS, Govt BDS, BAMS & B.Sc Nursing' },
  { minScore: 0, air: '4,00,000+', outlook: 'Verify Category Qualifying Cutoff / Allied Health, B.Pharm & B.Sc Nursing' },
];

export function NationalToolsClient({ toolId }: NationalToolsClientProps) {
  if (toolId === 'tool-jee-marks-percentile') {
    return <JeeMarksPredictor />;
  }
  if (toolId === 'tool-neet-score-rank') {
    return <NeetScorePredictor />;
  }
  return <CgpaGpaConverter />;
}

function JeeMarksPredictor() {
  const [marks, setMarks] = useState(145);
  const [category, setCategory] = useState<'GEN' | 'EWS' | 'OBC-NCL' | 'SC' | 'ST'>('GEN');

  const result = useMemo(() => {
    const safeMarks = Math.max(0, Math.min(300, Number.isFinite(marks) ? marks : 0));
    const band = JEE_BANDS.find((b) => safeMarks >= b.minMarks) || JEE_BANDS[JEE_BANDS.length - 1];
    const advCutoff = category === 'GEN' ? 93 : category === 'EWS' || category === 'OBC-NCL' ? 80 : 60;
    const approxNumericPct = safeMarks >= 250 ? 99.9 : safeMarks >= 210 ? 99.5 : safeMarks >= 175 ? 98.8 : safeMarks >= 140 ? 97.2 : safeMarks >= 105 ? 93.5 : safeMarks >= 75 ? 86 : 70;
    const advLikely = approxNumericPct >= advCutoff;
    return { safeMarks, band, advLikely };
  }, [marks, category]);

  return (
    <section aria-label="JEE Main Marks vs Percentile Predictor" className="card-editorial space-y-5 p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="jee-marks" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#475569]">
            Expected JEE Main Marks (Out of 300)
          </label>
          <input
            id="jee-marks"
            type="number"
            min={0}
            max={300}
            value={marks}
            onChange={(e) => setMarks(Number(e.target.value))}
            className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 text-base font-semibold text-[#0f172a] focus:border-[#ff5522] focus:bg-white focus:outline-none sm:h-10 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="jee-cat" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#475569]">
            Reservation Category
          </label>
          <select
            id="jee-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as typeof category)}
            className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-base font-semibold text-[#0f172a] focus:border-[#ff5522] focus:outline-none sm:h-10 sm:text-sm"
          >
            <option value="GEN">General (UR)</option>
            <option value="EWS">GEN-EWS</option>
            <option value="OBC-NCL">OBC-NCL</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#ffcab8] bg-[#fff3ee] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#ff5522]">Expected NTA Percentile</div>
          <div className="num-mono mt-1 text-xl font-bold text-[#0f172a]">{result.band.pct}</div>
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">Estimated CRL Rank Band</div>
          <div className="num-mono mt-1 text-xl font-bold text-[#0f172a]">{result.band.air}</div>
        </div>
        <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">JEE Advanced Eligibility</div>
          <div className="mt-1 text-sm font-semibold text-[#0f172a]">
            {result.advLikely ? 'Likely Qualified (Check NTA Cutoff)' : 'Focus on JoSAA / State OJEE'}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 text-xs leading-relaxed text-[#475569]">
        <p className="font-semibold text-[#0f172a]">Matching Institute Tier:</p>
        <p className="mt-1">{result.band.tier}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/colleges/nit-rourkela/" className="rounded-full bg-[#f1f5f9] px-3 py-1 font-semibold text-[#ff5522] hover:bg-[#fff3ee]">
            NIT Rourkela →
          </Link>
          <Link href="/colleges/iiit-bhubaneswar/" className="rounded-full bg-[#f1f5f9] px-3 py-1 font-semibold text-[#ff5522] hover:bg-[#fff3ee]">
            IIIT Bhubaneswar →
          </Link>
          <Link href="/colleges/outr-bhubaneswar/" className="rounded-full bg-[#f1f5f9] px-3 py-1 font-semibold text-[#ff5522] hover:bg-[#fff3ee]">
            OUTR Bhubaneswar →
          </Link>
        </div>
      </div>
    </section>
  );
}

function NeetScorePredictor() {
  const [score, setScore] = useState(615);
  const [quota, setQuota] = useState<'85% State Quota' | '15% All India Quota'>('85% State Quota');

  const result = useMemo(() => {
    const safeScore = Math.max(0, Math.min(720, Number.isFinite(score) ? score : 0));
    const band = NEET_BANDS.find((b) => safeScore >= b.minScore) || NEET_BANDS[NEET_BANDS.length - 1];
    return { safeScore, band };
  }, [score]);

  return (
    <section aria-label="NEET-UG Score vs Rank Predictor" className="card-editorial space-y-5 p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="neet-score" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#475569]">
            Expected NEET-UG Score (Out of 720)
          </label>
          <input
            id="neet-score"
            type="number"
            min={0}
            max={720}
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 text-base font-semibold text-[#0f172a] focus:border-[#ff5522] focus:bg-white focus:outline-none sm:h-10 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="neet-quota" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#475569]">
            Counselling Quota
          </label>
          <select
            id="neet-quota"
            value={quota}
            onChange={(e) => setQuota(e.target.value as typeof quota)}
            className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-base font-semibold text-[#0f172a] focus:border-[#ff5522] focus:outline-none sm:h-10 sm:text-sm"
          >
            <option value="85% State Quota">85% State Quota (OJEE / DMET)</option>
            <option value="15% All India Quota">15% All India Quota &amp; AIIMS (MCC)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#ffcab8] bg-[#fff3ee] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#ff5522]">Estimated NEET AIR Band</div>
          <div className="num-mono mt-1 text-xl font-bold text-[#0f172a]">{result.band.air}</div>
        </div>
        <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">Counselling Outlook ({quota})</div>
          <div className="mt-1 text-sm font-semibold text-[#0f172a]">{result.band.outlook}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <Link href="/odisha-mbbs-seat-matrix/" className="inline-flex items-center gap-1 rounded-lg bg-[#ff5522] px-3.5 py-2 font-semibold text-white hover:bg-[#e04416]">
          <span>Check MBBS Seat Matrix</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
        <Link href="/colleges/aiims-bhubaneswar/" className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#ff5522]">
          <span>AIIMS Bhubaneswar</span>
        </Link>
        <Link href="/colleges/scb-medical-college-cuttack/" className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#ff5522]">
          <span>SCB Cuttack</span>
        </Link>
      </div>
    </section>
  );
}

function CgpaGpaConverter() {
  const [cgpa, setCgpa] = useState(8.5);
  const [scale, setScale] = useState<'cbse' | 'bput' | 'vtu' | 'direct10'>('cbse');

  const computed = useMemo(() => {
    const safe = Math.max(0, Math.min(10, Number.isFinite(cgpa) ? cgpa : 0));
    const pct =
      scale === 'cbse'
        ? safe * 9.5
        : scale === 'bput'
          ? Math.max(0, (safe - 0.5) * 10)
          : scale === 'vtu'
            ? Math.max(0, (safe - 0.75) * 10)
            : safe * 10;

    // Standard linear US 4.0 GPA approximation & German Bavarian Formula (Max=10, MinPass=4.0)
    const usGpa = Math.min(4.0, (safe / 10) * 4.0);
    const germanGrade = safe >= 4 ? Math.min(4.0, Math.max(1.0, 1 + 3 * ((10 - safe) / (10 - 4)))) : 5.0;

    return {
      pct: Math.min(100, pct).toFixed(2),
      usGpa: usGpa.toFixed(2),
      germanGrade: germanGrade.toFixed(2),
    };
  }, [cgpa, scale]);

  return (
    <section aria-label="CGPA to Percentage and Global GPA Converter" className="card-editorial space-y-5 p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cgpa-input" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#475569]">
            Enter 10-Point CGPA
          </label>
          <input
            id="cgpa-input"
            type="number"
            step="0.01"
            min={0}
            max={10}
            value={cgpa}
            onChange={(e) => setCgpa(Number(e.target.value))}
            className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 text-base font-semibold text-[#0f172a] focus:border-[#ff5522] focus:bg-white focus:outline-none sm:h-10 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="cgpa-formula" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#475569]">
            University / Board Formula
          </label>
          <select
            id="cgpa-formula"
            value={scale}
            onChange={(e) => setScale(e.target.value as typeof scale)}
            className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-base font-semibold text-[#0f172a] focus:border-[#ff5522] focus:outline-none sm:h-10 sm:text-sm"
          >
            <option value="cbse">CBSE / Standard (CGPA × 9.5)</option>
            <option value="bput">BPUT / AICTE ((CGPA − 0.5) × 10)</option>
            <option value="vtu">VTU ((CGPA − 0.75) × 10)</option>
            <option value="direct10">Direct 10× Scale (CGPA × 10)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#ffcab8] bg-[#fff3ee] p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#ff5522]">
            <CalculatorIcon className="h-3.5 w-3.5" />
            <span>Percentage (%)</span>
          </div>
          <div className="num-mono mt-1 text-2xl font-bold text-[#0f172a]">{computed.pct}%</div>
        </div>
        <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">
            <CheckCircleIcon className="h-3.5 w-3.5" />
            <span>US 4.0 GPA Scale</span>
          </div>
          <div className="num-mono mt-1 text-2xl font-bold text-[#0f172a]">{computed.usGpa} / 4.0</div>
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#0369a1]">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            <span>German Grade (Bavarian)</span>
          </div>
          <div className="num-mono mt-1 text-2xl font-bold text-[#0f172a]">{computed.germanGrade}</div>
        </div>
      </div>
    </section>
  );
}
