'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from './Icons';

const JEE_BANDS = [
  { minMarks: 250, pct: '99.90 – 99.99+', air: '1 – 1,500', numPct: 99.9, tier: 'Top IITs (JEE Adv) / NIT Trichy, Surathkal, Warangal & NIT Rourkela CSE' },
  { minMarks: 210, pct: '99.50 – 99.89', air: '1,500 – 7,000', numPct: 99.5, tier: 'NIT Rourkela Top Branches, IIIT Allahabad/Hyderabad & Premier NITs' },
  { minMarks: 175, pct: '98.80 – 99.49', air: '7,000 – 17,000', numPct: 98.8, tier: 'NIT Rourkela Core, IIIT Bhubaneswar CSE/IT & Mid NITs' },
  { minMarks: 140, pct: '97.20 – 98.79', air: '17,000 – 40,000', numPct: 97.2, tier: 'NIT Home State Quota, IIITs & OUTR Bhubaneswar CSE/IT' },
  { minMarks: 105, pct: '93.50 – 97.19', air: '40,000 – 95,000', numPct: 93.5, tier: 'OUTR Core, VSSUT Burla, IGIT Sarang & GFTIs' },
  { minMarks: 75, pct: '86.00 – 93.49', air: '95,000 – 2,00,000', numPct: 86.0, tier: 'State Govt Engineering (PMEC / GCE) & Top Autonomous Campuses' },
  { minMarks: 0, pct: 'Below 86.00', air: '2,00,000+', numPct: 70.0, tier: 'OJEE State Counselling & Private B.Tech Entrance (KIITEE / SAAT)' },
];

const NEET_BANDS = [
  { minScore: 685, pct: '99.80 – 99.99+', air: '1 – 5,000', tier: 'AIIMS Bhubaneswar & Premier Central / State GMCs (15% AIQ & 85% State)' },
  { minScore: 645, pct: '98.70 – 99.79', air: '5,000 – 30,000', tier: 'SCB Cuttack, MKCG Berhampur, VIMSAR Burla & Top State GMCs' },
  { minScore: 600, pct: '96.50 – 98.69', air: '30,000 – 80,000', tier: 'Regional State GMCs (85% State Quota) & Borderline Reserved AIQ' },
  { minScore: 520, pct: '92.00 – 96.49', air: '80,000 – 1,80,000', tier: 'State Govt Reserved Categories & Deemed MBBS (IMS & SUM, KIMS)' },
  { minScore: 400, pct: '82.00 – 91.99', air: '1,80,000 – 4,00,000', tier: 'Deemed / Private MBBS, Govt BDS, BAMS & B.Sc Nursing' },
  { minScore: 0, pct: 'Below 82.00', air: '4,00,000+', tier: 'Verify Category Qualifying Cutoff · Allied Health, B.Pharm & Nursing' },
];

export function MarksPercentileEstimator() {
  const [exam, setExam] = useState<'jee' | 'neet'>('jee');
  const [jeeMarks, setJeeMarks] = useState(145);
  const [neetScore, setNeetScore] = useState(615);
  const [category, setCategory] = useState<'GEN' | 'EWS' | 'OBC-NCL' | 'SC' | 'ST'>('GEN');

  const jeeResult = useMemo(() => {
    const safe = Math.max(0, Math.min(300, Number.isFinite(jeeMarks) ? jeeMarks : 0));
    const band = JEE_BANDS.find((b) => safe >= b.minMarks) ?? JEE_BANDS[JEE_BANDS.length - 1];
    const cutoff = category === 'GEN' ? 93 : category === 'EWS' || category === 'OBC-NCL' ? 80 : 60;
    return { safe, band, advLikely: band.numPct >= cutoff };
  }, [jeeMarks, category]);

  const neetResult = useMemo(() => {
    const safe = Math.max(0, Math.min(720, Number.isFinite(neetScore) ? neetScore : 0));
    const band = NEET_BANDS.find((b) => safe >= b.minScore) ?? NEET_BANDS[NEET_BANDS.length - 1];
    return { safe, band };
  }, [neetScore]);

  const isJee = exam === 'jee';
  const activeScore = isJee ? jeeResult.safe : neetResult.safe;
  const maxScore = isJee ? 300 : 720;

  return (
    <section
      aria-label="JEE Main and NEET Marks to Percentile Estimator"
      className="card-editorial space-y-6 p-5 sm:p-6"
    >
      {/* Exam Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f1f5f9] pb-4">
        <div role="tablist" aria-label="Choose entrance exam" className="flex gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={isJee}
            onClick={() => setExam('jee')}
            className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              isJee
                ? 'border-[#c2410c] bg-[#c2410c] text-white'
                : 'border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]'
            }`}
          >
            JEE Main 2027 (0–300)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isJee}
            onClick={() => setExam('neet')}
            className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              !isJee
                ? 'border-[#c2410c] bg-[#c2410c] text-white'
                : 'border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]'
            }`}
          >
            NEET UG 2027 (0–720)
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold text-[#475569]">
          <span>Category:</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as typeof category)}
            className="h-9 rounded-lg border border-[#e2e8f0] bg-white px-2.5 text-xs font-semibold text-[#0f172a] focus:border-[#c2410c] focus:outline-none"
          >
            <option value="GEN">General (UR)</option>
            <option value="EWS">GEN-EWS</option>
            <option value="OBC-NCL">OBC-NCL</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>
        </label>
      </div>

      {/* Synced Slider + Numeric Input */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="estimator-score-input" className="text-sm font-semibold text-[#0f172a]">
            {isJee ? 'Expected JEE Main Score (Out of 300)' : 'Expected NEET UG Score (Out of 720)'}
          </label>
          <div className="flex items-center gap-2">
            <input
              id="estimator-score-input"
              type="number"
              min={0}
              max={maxScore}
              value={activeScore}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (isJee) setJeeMarks(v);
                else setNeetScore(v);
              }}
              className="num-mono h-10 w-24 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 text-center text-base font-semibold text-[#0f172a] focus:border-[#c2410c] focus:bg-white focus:outline-none"
            />
            <span className="num-mono text-xs font-medium text-[#475569]">/ {maxScore}</span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={maxScore}
          step={1}
          value={activeScore}
          aria-label={isJee ? 'JEE Main score slider' : 'NEET UG score slider'}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (isJee) setJeeMarks(v);
            else setNeetScore(v);
          }}
          className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-[#e2e8f0] accent-[#c2410c]"
        />
        <div className="num-mono flex justify-between text-[11px] font-medium text-[#475569]">
          <span>0</span>
          <span>{Math.round(maxScore * 0.25)}</span>
          <span>{Math.round(maxScore * 0.5)}</span>
          <span>{Math.round(maxScore * 0.75)}</span>
          <span>{maxScore}</span>
        </div>
      </div>

      {/* Results Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#ffcab8] bg-[#fff3ee] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#c2410c]">
            Estimated Percentile Band
          </div>
          <div className="num-mono mt-1 text-xl font-bold text-[#0f172a]">
            {isJee ? jeeResult.band.pct : neetResult.band.pct}
          </div>
        </div>

        <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
            Estimated AIR Rank Range
          </div>
          <div className="num-mono mt-1 text-xl font-bold text-[#0f172a]">
            {isJee ? jeeResult.band.air : neetResult.band.air}
          </div>
        </div>

        <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">
            {isJee ? 'JEE Advanced Outlook' : 'Counselling Outlook'}
          </div>
          <div className="mt-1 text-sm font-semibold text-[#0f172a]">
            {isJee
              ? jeeResult.advLikely
                ? `Likely Qualifies (${category})`
                : 'Focus on JoSAA / State Quota'
              : `15% AIQ & 85% State Quota (${category})`}
          </div>
        </div>
      </div>

      {/* Eligible Colleges CTA */}
      <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
        <div className="text-xs font-semibold text-[#0f172a]">Indicative Eligible Institute Tier:</div>
        <p className="mt-1 text-sm text-[#475569]">
          {isJee ? jeeResult.band.tier : neetResult.band.tier}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
          <Link
            href={isJee ? '/exams/jee-main-2027/accepting-colleges/' : '/exams/neet-ug-2027/accepting-colleges/'}
            className="pill-cta-primary gap-1.5"
          >
            <span>View Eligible {isJee ? 'JEE Main' : 'NEET UG'} Colleges</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={isJee ? '/btech-colleges-odisha/' : '/medical-colleges-odisha/'}
            className="pill-cta-secondary"
          >
            {isJee ? 'Odisha B.Tech Directory' : 'Odisha Medical Directory'}
          </Link>
          <Link
            href={isJee ? '/exams/jee-main-2027/' : '/exams/neet-ug-2027/'}
            className="pill-cta-secondary"
          >
            {isJee ? 'JEE Main 2027 Hub' : 'NEET UG 2027 Hub'}
          </Link>
        </div>
        <p className="mt-3 text-[11px] text-[#475569]">
          Estimates use historical normalization ranges for guidance only. Always verify final scores, percentiles, and round-wise closing ranks on official NTA / JoSAA / MCC portals.
        </p>
      </div>
    </section>
  );
}
