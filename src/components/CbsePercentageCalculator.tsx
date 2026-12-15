'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

interface SubjectMark {
  id: string;
  label: string;
  marks: string;
}

const DEFAULT_CLASS_10: SubjectMark[] = [
  { id: 'eng', label: 'English (184 / 101)', marks: '91' },
  { id: 'math', label: 'Mathematics (041 / 241)', marks: '88' },
  { id: 'sci', label: 'Science (086)', marks: '92' },
  { id: 'sst', label: 'Social Science (087)', marks: '86' },
  { id: 'lang2', label: 'Hindi / Odia / Sanskrit', marks: '89' },
  { id: 'addl', label: '6th Subject (IT / AI / CA)', marks: '95' },
];

const DEFAULT_CLASS_12: SubjectMark[] = [
  { id: 'eng', label: 'English Core (301)', marks: '90' },
  { id: 'sub2', label: 'Physics / Accountancy / History', marks: '84' },
  { id: 'sub3', label: 'Chemistry / Business Studies / Pol. Sci', marks: '87' },
  { id: 'sub4', label: 'Mathematics / Biology / Economics', marks: '89' },
  { id: 'sub5', label: '5th Subject (CS / IP / PE / Bio)', marks: '93' },
  { id: 'sub6', label: 'Optional 6th Subject (leave blank if 5)', marks: '' },
];

export function CbsePercentageCalculator() {
  const [boardClass, setBoardClass] = useState<'10' | '12'>('12');
  const [subjects, setSubjects] = useState<SubjectMark[]>(DEFAULT_CLASS_12);

  const handleClassSwitch = (nextClass: '10' | '12') => {
    setBoardClass(nextClass);
    setSubjects(nextClass === '10' ? DEFAULT_CLASS_10 : DEFAULT_CLASS_12);
  };

  const handleMarkChange = (id: string, value: string) => {
    if (value !== '' && !/^\d{0,3}$/.test(value)) return;
    const num = Number(value);
    if (value !== '' && num > 100) return;
    setSubjects((prev) => prev.map((item) => (item.id === id ? { ...item, marks: value } : item)));
  };

  const handleClear = () => {
    setSubjects((prev) => prev.map((item) => ({ ...item, marks: '' })));
  };

  const stats = useMemo(() => {
    const validNums = subjects
      .map((s) => (s.marks.trim() === '' ? null : Number(s.marks)))
      .filter((n): n is number => n !== null && !Number.isNaN(n) && n >= 0 && n <= 100);

    if (validNums.length < 5) {
      return null;
    }

    const sortedDesc = [...validNums].sort((a, b) => b - a);
    const best5Sum = sortedDesc.slice(0, 5).reduce((acc, n) => acc + n, 0);
    const best5Pct = Number(((best5Sum / 500) * 100).toFixed(2));

    const allSum = validNums.reduce((acc, n) => acc + n, 0);
    const allPct = Number(((allSum / (validNums.length * 100)) * 100).toFixed(2));

    // English + Top 4 calculation (often required when English is mandatory)
    const englishMark = subjects[0].marks.trim() === '' ? null : Number(subjects[0].marks);
    const nonEnglishSorted = subjects
      .slice(1)
      .map((s) => (s.marks.trim() === '' ? null : Number(s.marks)))
      .filter((n): n is number => n !== null)
      .sort((a, b) => b - a);

    let engBest4Pct: number | null = null;
    if (englishMark !== null && nonEnglishSorted.length >= 4) {
      const sum = englishMark + nonEnglishSorted.slice(0, 4).reduce((a, b) => a + b, 0);
      engBest4Pct = Number(((sum / 500) * 100).toFixed(2));
    }

    // Core 3 subjects (e.g. PCM/PCB aggregate for Class 12 indices 1,2,3)
    const sub2 = subjects[1].marks.trim() === '' ? null : Number(subjects[1].marks);
    const sub3 = subjects[2].marks.trim() === '' ? null : Number(subjects[2].marks);
    const sub4 = subjects[3].marks.trim() === '' ? null : Number(subjects[3].marks);
    const core3Pct =
      sub2 !== null && sub3 !== null && sub4 !== null
        ? Number((((sub2 + sub3 + sub4) / 300) * 100).toFixed(2))
        : null;

    return {
      enteredCount: validNums.length,
      best5Sum,
      best5Pct,
      allSum,
      allMax: validNums.length * 100,
      allPct,
      engBest4Pct,
      core3Pct,
      cgpaRef: Math.min(10, Number((best5Pct / 9.5).toFixed(2))),
    };
  }, [subjects]);

  return (
    <section
      aria-label="Interactive CBSE Percentage Calculator"
      className="card-editorial p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dee1e6] pb-4">
        <div>
          <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0a0b0d]">
            CBSE Best-of-5 &amp; Eligibility Percentage Calculator
          </h2>
          <p className="text-xs text-[#5b616e]">
            Enter marks out of 100 per subject (includes sample marks by default; edits calculate live in your browser).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleClassSwitch('10')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              boardClass === '10'
                ? 'bg-[#0052ff] text-white'
                : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
            }`}
          >
            Class 10
          </button>
          <button
            type="button"
            onClick={() => handleClassSwitch('12')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              boardClass === '12'
                ? 'bg-[#0052ff] text-white'
                : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
            }`}
          >
            Class 12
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
                <span className="num-mono text-xs font-medium text-[#5b616e]">/ 100</span>
              </div>
            </label>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#dee1e6] bg-[#f7f7f7] p-5 lg:col-span-5">
          {stats ? (
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="card-editorial p-3.5">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Best-of-5 Score</div>
                  <div className="num-mono mt-1 text-2xl font-medium text-[#0052ff]">{stats.best5Pct}%</div>
                  <div className="num-mono text-xs text-[#5b616e]">{stats.best5Sum} / 500</div>
                </div>
                <div className="card-editorial p-3.5">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">
                    All {stats.enteredCount} Subjects
                  </div>
                  <div className="num-mono mt-1 text-2xl font-medium text-[#0a0b0d]">{stats.allPct}%</div>
                  <div className="num-mono text-xs text-[#5b616e]">
                    {stats.allSum} / {stats.allMax}
                  </div>
                </div>
              </div>

              <div className="card-editorial space-y-2 p-3.5 text-xs">
                {stats.engBest4Pct !== null && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#5b616e]">English + Best 4 Subjects:</span>
                    <span className="num-mono font-semibold text-[#0a0b0d]">{stats.engBest4Pct}%</span>
                  </div>
                )}
                {boardClass === '12' && stats.core3Pct !== null && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#5b616e]">Core 3 (PCM / PCB / Comm. Avg):</span>
                    <span className="num-mono font-semibold text-[#0a0b0d]">{stats.core3Pct}%</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-[#5b616e]">Reference CGPA (÷ 9.5 scale):</span>
                  <span className="num-mono font-semibold text-[#0a0b0d]">{stats.cgpaRef} / 10</span>
                </div>
              </div>

              {boardClass === '12' && (
                <div className="card-editorial space-y-1.5 p-3.5 text-xs">
                  <div className="font-semibold text-[#05b169]">Eligibility Snapshot (General Norms)</div>
                  <div className="text-[#5b616e]">
                    JEE / NIT-IIT 75% Board Criteria:{' '}
                    <span className="font-semibold text-[#0a0b0d]">
                      {stats.best5Pct >= 75 ? 'Meets 75% Best-of-5 mark' : 'Below 75% (check top-20 percentile / OJEE)'}
                    </span>
                  </div>
                  {stats.core3Pct !== null && (
                    <div className="text-[#5b616e]">
                      NEET-UG 50% PCB Aggregate:{' '}
                      <span className="font-semibold text-[#0a0b0d]">
                        {stats.core3Pct >= 50 ? 'Meets 50% Core-3 criteria' : 'Below 50% (check reserved category norm)'}
                      </span>
                    </div>
                  )}
                  <div className="pt-1">
                    <Link href="/sams-odisha-plus-3-admission/" className="font-medium text-[#0052ff] hover:underline">
                      Check SAMS Odisha +3 Cutoffs &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-[#5b616e]">
              Enter marks for at least 5 subjects (0–100) to calculate your CBSE Best-of-5 percentage and admission eligibility.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
