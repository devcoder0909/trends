'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

interface SubjectInput {
  id: string;
  label: string;
  marks: string;
}

type BoardType = 'bse10' | 'chse12';

const DEFAULT_BSE_10: SubjectInput[] = [
  { id: 'flo', label: 'First Language (Odia / FLO)', marks: '88' },
  { id: 'sle', label: 'Second Language (English / SLE)', marks: '85' },
  { id: 'tl', label: 'Third Language (Hindi / Sanskrit)', marks: '91' },
  { id: 'mth', label: 'Mathematics (MTH)', marks: '89' },
  { id: 'gsc', label: 'General Science (GSC)', marks: '87' },
  { id: 'ssc', label: 'Social Science (SSC)', marks: '84' },
];

const DEFAULT_CHSE_12: SubjectInput[] = [
  { id: 'eng', label: 'English (Compulsory)', marks: '86' },
  { id: 'mil', label: 'MIL (Odia / Alt. English / Hindi)', marks: '84' },
  { id: 'el1', label: 'Elective 1 (Physics / Accountancy / History)', marks: '82' },
  { id: 'el2', label: 'Elective 2 (Chemistry / Business Studies / Pol. Sci)', marks: '85' },
  { id: 'el3', label: 'Elective 3 (Maths / Biology / Economics)', marks: '88' },
  { id: 'opt4', label: '4th Optional (IT / Biology / Maths / Statistics)', marks: '91' },
];

function getDivisionLabel(pct: number): { label: string; toneClass: string } {
  if (pct >= 60) {
    return {
      label: '1st Division (>= 60%)',
      toneClass: 'border-[#dee1e6] bg-[#eef0f3] text-[#05b169]',
    };
  }
  if (pct >= 45) {
    return {
      label: '2nd Division (45% - 59.99%)',
      toneClass: 'border-[#dee1e6] bg-[#eef0f3] text-[#0052ff]',
    };
  }
  if (pct >= 33) {
    return {
      label: '3rd Division (33% - 44.99%)',
      toneClass: 'border-[#dee1e6] bg-[#eef0f3] text-[#0a0b0d]',
    };
  }
  return {
    label: 'Below 33% Aggregate',
    toneClass: 'border-[#dee1e6] bg-[#eef0f3] text-[#5b616e]',
  };
}

function getBseGrade(pct: number): string {
  if (pct >= 90) return 'A1 (90% - 100%)';
  if (pct >= 80) return 'A2 (80% - 89.99%)';
  if (pct >= 70) return 'B1 (70% - 79.99%)';
  if (pct >= 60) return 'B2 (60% - 69.99%)';
  if (pct >= 50) return 'C (50% - 59.99%)';
  if (pct >= 40) return 'D (40% - 49.99%)';
  if (pct >= 33) return 'E (33% - 39.99%)';
  return 'F (Below 33%)';
}

export function OdishaBoardPercentageCalculator() {
  const [board, setBoard] = useState<BoardType>('chse12');
  const [subjects, setSubjects] = useState<SubjectInput[]>(DEFAULT_CHSE_12);

  const handleBoardChange = (next: BoardType) => {
    setBoard(next);
    setSubjects(next === 'bse10' ? DEFAULT_BSE_10 : DEFAULT_CHSE_12);
  };

  const handleMarkChange = (id: string, value: string) => {
    if (value !== '' && !/^\d{0,3}$/.test(value)) return;
    if (value !== '' && Number(value) > 100) return;
    setSubjects((prev) => prev.map((sub) => (sub.id === id ? { ...sub, marks: value } : sub)));
  };

  const handleClear = () => {
    setSubjects((prev) => prev.map((sub) => ({ ...sub, marks: '' })));
  };

  const handleLoadSample = () => {
    setSubjects(board === 'bse10' ? DEFAULT_BSE_10 : DEFAULT_CHSE_12);
  };

  const result = useMemo(() => {
    const parsed = subjects.map((s) => {
      const trimmed = s.marks.trim();
      const num = trimmed === '' ? null : Number(trimmed);
      return {
        ...s,
        num: num !== null && !Number.isNaN(num) && num >= 0 && num <= 100 ? num : null,
      };
    });

    const entered = parsed.filter((p): p is typeof p & { num: number } => p.num !== null);
    if (entered.length === 0) return null;

    const total600 = entered.reduce((acc, item) => acc + item.num, 0);
    const pct600 = Number(((total600 / 600) * 100).toFixed(2));
    const division = getDivisionLabel(pct600);
    const belowPassSubjects = entered.filter((item) => item.num < 33);

    // CHSE +2 4th Optional & Core 3 Elective check
    const el1 = parsed[2]?.num ?? null;
    const el2 = parsed[3]?.num ?? null;
    const el3 = parsed[4]?.num ?? null;
    const opt4 = parsed[5]?.num ?? null;

    const core3Pct =
      el1 !== null && el2 !== null && el3 !== null
        ? Number((((el1 + el2 + el3) / 300) * 100).toFixed(2))
        : null;

    let fourthOptionalNote = '';
    if (board === 'chse12') {
      const electives = [el1, el2, el3].filter((n): n is number => n !== null);
      const failedElectiveCount = electives.filter((n) => n < 33).length;
      if (opt4 === null) {
        fourthOptionalNote = 'Enter the 6th subject (4th Optional) mark out of 100 to evaluate CHSE +2 600-mark total.';
      } else if (failedElectiveCount === 1 && opt4 >= 33) {
        fourthOptionalNote =
          '4th Optional has >= 33 marks and can substitute the single failed elective under CHSE +2 rules (verify final mark sheet).';
      } else if (electives.length === 3 && opt4 > Math.min(...electives)) {
        const minElective = Math.min(...electives);
        const adjustedBest3 = el1! + el2! + el3! - minElective + opt4;
        const adjustedPct = Number(((adjustedBest3 / 300) * 100).toFixed(2));
        fourthOptionalNote = `4th Optional (${opt4}) exceeds your lowest elective (${minElective}); best 3 electives average ${adjustedPct}%.`;
      } else {
        fourthOptionalNote =
          opt4 >= 33
            ? '4th Optional meets the >= 33 passing threshold and adds to your 600-mark total.'
            : '4th Optional is below 33; check subject-wise passing rules on chseodisha.nic.in.';
      }
    }

    return {
      enteredCount: entered.length,
      allSixEntered: entered.length === 6,
      total600,
      pct600,
      division,
      bseGrade: getBseGrade(pct600),
      belowPassSubjects,
      core3Pct,
      fourthOptionalNote,
    };
  }, [board, subjects]);

  return (
    <section
      aria-label="Interactive BSE and CHSE Odisha 600-Mark Percentage Calculator"
      className="card-editorial p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dee1e6] pb-4">
        <div>
          <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0a0b0d]">
            BSE Odisha 10th &amp; CHSE +2 Percentage Calculator (<span className="num-mono">600</span> Marks)
          </h2>
          <p className="text-xs text-[#5b616e]">
            Enter marks out of 100 for all 6 subjects. Sample marks are prefilled and recalculate live in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleBoardChange('bse10')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              board === 'bse10'
                ? 'bg-[#0052ff] text-white'
                : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
            }`}
          >
            BSE 10th (HSC)
          </button>
          <button
            type="button"
            onClick={() => handleBoardChange('chse12')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              board === 'chse12'
                ? 'bg-[#0052ff] text-white'
                : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
            }`}
          >
            CHSE +2 (Class 12)
          </button>
          <button
            type="button"
            onClick={handleLoadSample}
            className="rounded-full bg-[#eef0f3] px-3.5 py-1.5 text-xs font-medium text-[#0a0b0d] hover:bg-[#dee1e6]"
          >
            Sample
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded-full bg-[#eef0f3] px-3.5 py-1.5 text-xs font-medium text-[#5b616e] hover:bg-[#dee1e6] hover:text-[#0a0b0d]"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {subjects.map((sub) => (
            <label key={sub.id} className="block rounded-2xl border border-[#dee1e6] bg-[#f7f7f7] p-3.5">
              <span className="block text-xs font-medium text-[#0a0b0d]">{sub.label}</span>
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={100}
                  inputMode="numeric"
                  value={sub.marks}
                  onChange={(e) => handleMarkChange(sub.id, e.target.value)}
                  placeholder="0-100"
                  className="num-mono w-full rounded-full border border-[#dee1e6] bg-white px-3.5 py-1.5 text-sm font-medium text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
                />
                <span className="num-mono shrink-0 text-xs font-medium text-[#5b616e]">/ 100</span>
              </div>
            </label>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#dee1e6] bg-[#f7f7f7] p-5 lg:col-span-5">
          {result ? (
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="card-editorial p-3.5">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Total (Out of 600)</div>
                  <div className="num-mono mt-1 text-2xl font-medium text-[#0a0b0d]">
                    {result.total600}
                    <span className="text-sm font-medium text-[#7c828a]"> / 600</span>
                  </div>
                  <div className="num-mono text-xs text-[#5b616e]">{result.enteredCount} / 6 subjects entered</div>
                </div>

                <div className="card-editorial p-3.5">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Overall Percentage</div>
                  <div className="num-mono mt-1 text-2xl font-medium text-[#0052ff]">{result.pct600}%</div>
                  <div className="text-xs text-[#5b616e]">
                    {result.allSixEntered ? 'Full 600-mark scale' : 'Partial (out of 600)'}
                  </div>
                </div>
              </div>

              <div className={`rounded-2xl border px-3.5 py-2.5 text-xs font-semibold ${result.division.toneClass}`}>
                Division Check: {result.division.label}
                {board === 'bse10' && <span className="block pt-0.5 font-normal">BSE HSC Grade Band: {result.bseGrade}</span>}
              </div>

              <div className="card-editorial space-y-2 p-3.5 text-xs text-[#5b616e]">
                <div className="flex items-center justify-between">
                  <span>1st Division (&ge;60%) / 2nd (&ge;45%) / 3rd (&ge;33%)</span>
                  <span className="font-semibold text-[#0a0b0d]">
                    {result.pct600 >= 60 ? '1st Div' : result.pct600 >= 45 ? '2nd Div' : result.pct600 >= 33 ? '3rd Div' : 'Below 33%'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Subject-wise Pass (&ge;33 each):</span>
                  <span className={`font-semibold ${result.belowPassSubjects.length === 0 ? 'text-[#05b169]' : 'text-[#0a0b0d]'}`}>
                    {result.belowPassSubjects.length === 0
                      ? 'All entered >= 33'
                      : `${result.belowPassSubjects.length} subject(s) < 33`}
                  </span>
                </div>

                {board === 'chse12' && result.core3Pct !== null && (
                  <div className="flex items-center justify-between">
                    <span>Core 3 Electives (out of 300):</span>
                    <span className="num-mono font-semibold text-[#0a0b0d]">{result.core3Pct}%</span>
                  </div>
                )}

                {board === 'chse12' && (
                  <p className="border-t border-[#dee1e6] pt-1.5 text-[#5b616e]">{result.fourthOptionalNote}</p>
                )}
              </div>

              <div className="card-editorial p-3.5 text-xs">
                <div className="font-semibold text-[#05b169]">Check SAMS Odisha Cutoff Eligibility</div>
                <div className="mt-1.5 flex flex-wrap gap-3">
                  <Link href="/sams-odisha-plus-2-admission/" className="font-medium text-[#0052ff] hover:underline">
                    SAMS +2 Cutoffs (After 10th) &rarr;
                  </Link>
                  <Link href="/sams-odisha-plus-3-admission/" className="font-medium text-[#0052ff] hover:underline">
                    SAMS +3 Cutoffs (After +2) &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center text-sm text-[#5b616e]">
              <p>Enter marks (0–100) across your 6 subjects to compute your 600-mark Odisha board total, percentage, and division.</p>
              <div className="flex flex-wrap justify-center gap-3 text-xs">
                <Link href="/sams-odisha-plus-2-admission/" className="font-medium text-[#0052ff] hover:underline">
                  SAMS +2 Admission &rarr;
                </Link>
                <Link href="/sams-odisha-plus-3-admission/" className="font-medium text-[#0052ff] hover:underline">
                  SAMS +3 Admission &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
