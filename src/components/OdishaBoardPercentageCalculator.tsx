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
      toneClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    };
  }
  if (pct >= 45) {
    return {
      label: '2nd Division (45% - 59.99%)',
      toneClass: 'border-blue-200 bg-blue-50 text-blue-800',
    };
  }
  if (pct >= 33) {
    return {
      label: '3rd Division (33% - 44.99%)',
      toneClass: 'border-amber-200 bg-amber-50 text-amber-800',
    };
  }
  return {
    label: 'Below 33% Aggregate',
    toneClass: 'border-rose-200 bg-rose-50 text-rose-800',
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
      className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            BSE Odisha 10th &amp; CHSE +2 Percentage Calculator (600 Marks)
          </h2>
          <p className="text-xs text-slate-500">
            Enter marks out of 100 for all 6 subjects. Sample marks are prefilled and recalculate live in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleBoardChange('bse10')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              board === 'bse10'
                ? 'bg-indigo-700 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            BSE 10th (HSC)
          </button>
          <button
            type="button"
            onClick={() => handleBoardChange('chse12')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              board === 'chse12'
                ? 'bg-indigo-700 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            CHSE +2 (Class 12)
          </button>
          <button
            type="button"
            onClick={handleLoadSample}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Sample
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {subjects.map((sub) => (
            <label key={sub.id} className="block rounded-xl border border-slate-200 bg-slate-50/70 p-3">
              <span className="block text-xs font-semibold text-slate-700">{sub.label}</span>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={100}
                  inputMode="numeric"
                  value={sub.marks}
                  onChange={(e) => handleMarkChange(sub.id, e.target.value)}
                  placeholder="0-100"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
                <span className="shrink-0 text-xs font-medium text-slate-500">/ 100</span>
              </div>
            </label>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5">
          {result ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-indigo-200 bg-white p-3">
                  <div className="text-xs font-semibold text-slate-500">Total (Out of 600)</div>
                  <div className="mt-1 text-2xl font-extrabold text-slate-900">
                    {result.total600}
                    <span className="text-sm font-semibold text-slate-400"> / 600</span>
                  </div>
                  <div className="text-xs text-slate-500">{result.enteredCount} / 6 subjects entered</div>
                </div>

                <div className="rounded-xl border border-indigo-200 bg-white p-3">
                  <div className="text-xs font-semibold text-slate-500">Overall Percentage</div>
                  <div className="mt-1 text-2xl font-extrabold text-indigo-700">{result.pct600}%</div>
                  <div className="text-xs text-slate-500">
                    {result.allSixEntered ? 'Full 600-mark scale' : 'Partial (out of 600)'}
                  </div>
                </div>
              </div>

              <div className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${result.division.toneClass}`}>
                Division Check: {result.division.label}
                {board === 'bse10' && <span className="block pt-0.5 font-normal">BSE HSC Grade Band: {result.bseGrade}</span>}
              </div>

              <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-700">
                <div className="flex items-center justify-between">
                  <span>1st Division (&ge;60%) / 2nd (&ge;45%) / 3rd (&ge;33%)</span>
                  <span className="font-bold text-slate-900">
                    {result.pct600 >= 60 ? '1st Div' : result.pct600 >= 45 ? '2nd Div' : result.pct600 >= 33 ? '3rd Div' : 'Below 33%'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Subject-wise Pass (&ge;33 each):</span>
                  <span className={`font-bold ${result.belowPassSubjects.length === 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {result.belowPassSubjects.length === 0
                      ? 'All entered >= 33'
                      : `${result.belowPassSubjects.length} subject(s) < 33`}
                  </span>
                </div>

                {board === 'chse12' && result.core3Pct !== null && (
                  <div className="flex items-center justify-between">
                    <span>Core 3 Electives (out of 300):</span>
                    <span className="font-bold text-slate-900">{result.core3Pct}%</span>
                  </div>
                )}

                {board === 'chse12' && (
                  <p className="border-t border-slate-100 pt-1.5 text-slate-600">{result.fourthOptionalNote}</p>
                )}
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs">
                <div className="font-bold text-emerald-900">Check SAMS Odisha Cutoff Eligibility</div>
                <div className="mt-1.5 flex flex-wrap gap-3">
                  <Link href="/sams-odisha-plus-2-admission/" className="font-semibold text-blue-700 hover:underline">
                    SAMS +2 Cutoffs (After 10th) &rarr;
                  </Link>
                  <Link href="/sams-odisha-plus-3-admission/" className="font-semibold text-blue-700 hover:underline">
                    SAMS +3 Cutoffs (After +2) &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center text-sm text-slate-500">
              <p>Enter marks (0–100) across your 6 subjects to compute your 600-mark Odisha board total, percentage, and division.</p>
              <div className="flex flex-wrap justify-center gap-3 text-xs">
                <Link href="/sams-odisha-plus-2-admission/" className="font-semibold text-blue-700 hover:underline">
                  SAMS +2 Admission &rarr;
                </Link>
                <Link href="/sams-odisha-plus-3-admission/" className="font-semibold text-blue-700 hover:underline">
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
