'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

interface BoardCalcRule {
  id: string;
  label: string;
  defaultMax: number;
  countRule: string;
  bestOfCount: number | null; // null = all entered subjects
  passPercent: number;
  note: string;
}

const BOARD_RULES: BoardCalcRule[] = [
  {
    id: 'cbse',
    label: 'CBSE (Best-of-5)',
    defaultMax: 100,
    countRule: 'Top 5 subjects (1 Language + best 4 others)',
    bestOfCount: 5,
    passPercent: 33,
    note: 'Many universities & JoSAA compute PCM + Language + 5th subject specifically (75% rule / Top 20%ile).',
  },
  {
    id: 'cisce',
    label: 'CISCE (ICSE / ISC)',
    defaultMax: 100,
    countRule: 'English (mandatory) + best 4 (ICSE) or best 3 (ISC)',
    bestOfCount: 5,
    passPercent: 33,
    note: 'Pass marks: 33% (ICSE) / 35% (ISC). English is compulsory for official percentage calculations.',
  },
  {
    id: 'odisha',
    label: 'CHSE +2 / BSE Odisha (600 Marks)',
    defaultMax: 100,
    countRule: 'All 6 subjects (Total / 600 × 100)',
    bestOfCount: null,
    passPercent: 33,
    note: 'BSE HSC (10th) & CHSE +2 (12th) aggregate out of 600. 1st Division ≥60%, 2nd ≥45%, 3rd ≥33%.',
  },
  {
    id: 'upmsp',
    label: 'UP Board (UPMSP)',
    defaultMax: 100,
    countRule: 'All core subjects combined',
    bestOfCount: null,
    passPercent: 33,
    note: 'Pass criterion is 33% per subject in High School and Intermediate.',
  },
  {
    id: 'msbshse',
    label: 'Maharashtra (MSBSHSE)',
    defaultMax: 100,
    countRule: 'All entered subjects (or Best-of-5 for SSC)',
    bestOfCount: null,
    passPercent: 35,
    note: 'MSBSHSE requires 35% per subject. Distinction ≥75%, First Class ≥60%.',
  },
  {
    id: 'bseb',
    label: 'Bihar Board (BSEB)',
    defaultMax: 100,
    countRule: '5 compulsory subjects (Total / 500)',
    bestOfCount: 5,
    passPercent: 33,
    note: '1st Division ≥300/500 (60%), 2nd Division ≥225 (45%), 3rd Division ≥150–165.',
  },
  {
    id: 'kseab',
    label: 'Karnataka (KSEAB II PUC)',
    defaultMax: 100,
    countRule: 'All 6 subjects (Total / 600 × 100)',
    bestOfCount: null,
    passPercent: 35,
    note: 'Unified successor to KSEEB & DPUE. Pass mark is 35% aggregate per subject.',
  },
  {
    id: 'tndge',
    label: 'Tamil Nadu (TN DGE HSC)',
    defaultMax: 100,
    countRule: 'All 6 subjects (Total / 600 × 100)',
    bestOfCount: null,
    passPercent: 35,
    note: 'Pass mark is 35/100 per subject.',
  },
];

interface SubjectRow {
  id: number;
  name: string;
  marks: string;
  maxMarks: string;
}

const DEFAULT_SUBJECTS: SubjectRow[] = [
  { id: 1, name: 'English / Language', marks: '88', maxMarks: '100' },
  { id: 2, name: 'Physics', marks: '84', maxMarks: '100' },
  { id: 3, name: 'Chemistry', marks: '82', maxMarks: '100' },
  { id: 4, name: 'Mathematics / Biology', marks: '91', maxMarks: '100' },
  { id: 5, name: 'CS / 5th Subject', marks: '93', maxMarks: '100' },
  { id: 6, name: 'Optional / 6th Subject', marks: '78', maxMarks: '100' },
];

export function BoardPercentageCalculator() {
  const [boardId, setBoardId] = useState<string>('cbse');
  const [rows, setRows] = useState<SubjectRow[]>(DEFAULT_SUBJECTS);

  const rule = BOARD_RULES.find((r) => r.id === boardId) ?? BOARD_RULES[0];

  const stats = useMemo(() => {
    const valid = rows
      .map((r) => {
        const m = Number(r.marks);
        const mx = Number(r.maxMarks) || 100;
        if (!Number.isFinite(m) || r.marks.trim() === '' || mx <= 0) return null;
        const clamped = Math.max(0, Math.min(mx, m));
        return { ...r, obtained: clamped, max: mx, pct: (clamped / mx) * 100 };
      })
      .filter((x): x is SubjectRow & { obtained: number; max: number; pct: number } => Boolean(x));

    const sorted = [...valid].sort((a, b) => b.pct - a.pct);
    const counted = rule.bestOfCount ? sorted.slice(0, rule.bestOfCount) : valid;

    const totalObtained = counted.reduce((s, r) => s + r.obtained, 0);
    const totalMax = counted.reduce((s, r) => s + r.max, 0);
    const percentage = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;
    const approxCgpa = Math.min(10, percentage / 9.5);
    const passedAll = counted.every((r) => r.pct >= rule.passPercent);

    const division = !passedAll
      ? 'Needs Improvement / Compartment'
      : percentage >= 75
        ? 'Distinction (≥75%)'
        : percentage >= 60
          ? 'First Division (≥60%)'
          : percentage >= 45
            ? 'Second Division (≥45%)'
            : 'Third / Pass Division';

    const pcb = valid.filter((r) => /physics|chemistry|bio/i.test(r.name));
    const pcbPct =
      pcb.length >= 2
        ? (pcb.reduce((s, r) => s + r.obtained, 0) / pcb.reduce((s, r) => s + r.max, 0)) * 100
        : null;

    return {
      countedCount: counted.length,
      totalObtained,
      totalMax,
      percentage,
      approxCgpa,
      division,
      passedAll,
      josaaEligible: percentage >= 75,
      neetEligible: pcbPct !== null ? pcbPct >= 50 : percentage >= 50,
    };
  }, [rows, rule]);

  const updateRow = (id: number, field: 'name' | 'marks' | 'maxMarks', value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  return (
    <div className="space-y-5">
      <div className="card-editorial space-y-4 p-5 sm:p-6">
        <div>
          <label htmlFor="board-select" className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
            Select Education Board
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {BOARD_RULES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBoardId(b.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  b.id === boardId
                    ? 'border-[#f35514] bg-[#f35514] text-white'
                    : 'border-[#e2e8f0] bg-white text-[#334155] hover:border-[#ffcab8] hover:text-[#f35514]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#64748b]">
            <strong>Rule:</strong> {rule.countRule}. {rule.note}
          </p>
        </div>

        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th className="w-28">Marks Obtained</th>
                <th className="w-28">Max Marks</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      type="text"
                      value={row.name}
                      onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                      aria-label={`Subject name ${row.id}`}
                      className="w-full rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-sm text-[#0f172a] focus:border-[#f35514] focus:outline-none"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min={0}
                      max={Number(row.maxMarks) || 100}
                      value={row.marks}
                      onChange={(e) => updateRow(row.id, 'marks', e.target.value)}
                      aria-label={`Marks obtained for ${row.name}`}
                      className="num-mono w-full rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-sm text-[#0f172a] focus:border-[#f35514] focus:outline-none"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min={1}
                      max={200}
                      value={row.maxMarks}
                      onChange={(e) => updateRow(row.id, 'maxMarks', e.target.value)}
                      aria-label={`Maximum marks for ${row.name}`}
                      className="num-mono w-full rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-sm text-[#0f172a] focus:border-[#f35514] focus:outline-none"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <section aria-label="Calculated board percentage summary" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-editorial border-[#ffcab8] bg-[#fff3ee]/70 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#f35514]">Percentage ({stats.countedCount} Subj.)</div>
          <div className="num-mono mt-1 text-3xl font-bold text-[#0f172a]">{stats.percentage.toFixed(2)}%</div>
          <div className="num-mono mt-0.5 text-xs text-[#475569]">
            {stats.totalObtained} / {stats.totalMax}
          </div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Division / Status</div>
          <div className="mt-1 text-base font-bold text-[#0f172a]">{stats.division}</div>
          <div className="mt-0.5 text-xs text-[#64748b]">Min. {rule.passPercent}% per subject</div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Approx. 10-Pt CGPA</div>
          <div className="num-mono mt-1 text-2xl font-bold text-[#0f172a]">{stats.approxCgpa.toFixed(2)}</div>
          <div className="mt-0.5 text-xs text-[#64748b]">CBSE ÷9.5 reference</div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Exam Eligibility Check</div>
          <div className="mt-1.5 space-y-1 text-xs font-semibold">
            <div className={stats.josaaEligible ? 'text-[#15803d]' : 'text-[#b45309]'}>
              JoSAA 75% (Gen): {stats.josaaEligible ? 'Meets ≥75%' : 'Below 75% (check top 20%ile)'}
            </div>
            <div className={stats.neetEligible ? 'text-[#15803d]' : 'text-[#b45309]'}>
              NEET 50% (UR): {stats.neetEligible ? 'Meets ≥50%' : 'Below 50%'}
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-2 text-xs font-semibold">
        <Link prefetch={false} href="/tools/marks-percentile-estimator/" className="pill-cta-primary">
          Estimate JEE &amp; NEET Percentile &rarr;
        </Link>
        <Link prefetch={false} href="/boards/" className="pill-cta-secondary">
          Explore All 28 States &amp; 8 UT Boards
        </Link>
        <Link prefetch={false} href="/national-scholarship-portal/" className="pill-cta-secondary">
          Check NSP Scholarships
        </Link>
      </div>
    </div>
  );
}
