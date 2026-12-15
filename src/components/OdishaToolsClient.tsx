'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { type CompactCollegeInfo } from './DirectoryProvider';
import { CollegeCard } from './CollegeCard';

export type CompactCollege = CompactCollegeInfo;

interface OdishaToolsClientProps {
  toolId: string;
  colleges: CompactCollege[];
}

type OjeeTrack = 'JEE Main / OJEE' | 'OJEE Lateral Entry' | 'OJEE MBA' | 'OJEE MCA';
type OjeeCategory =
  | 'UR'
  | 'SC (16.25%)'
  | 'ST (22.5%)'
  | 'SEBC (11.25%)'
  | 'EWS (10%)'
  | 'TFW (5% Supernumerary)';
type OwnershipFilter = 'All' | 'Government' | 'Private';

type NeetQuota = '85% State Govt' | '15% AIQ / AIIMS' | 'Private / Deemed';
type NeetCategory = 'UR' | 'EWS' | 'SEBC' | 'SC' | 'ST';

type SamsStream = 'Science (B.Sc)' | 'Commerce (B.Com)' | 'Arts (BA)';
type SamsCategory = 'General' | 'SC' | 'ST' | 'SEBC';

type RoiCourse = 'BTech' | 'MBA' | 'MBBS' | '+3 Degree / BSc / BA / BCom';
type RoiOwnership = 'Government' | 'Private';
type ScholarshipTier =
  | 'None'
  | 'e-Medhabruti UG/Technical (~Rs 10,000-20,000/yr)'
  | 'Post-Matric / Nirman Shramik';

const OJEE_TRACKS: OjeeTrack[] = ['JEE Main / OJEE', 'OJEE Lateral Entry', 'OJEE MBA', 'OJEE MCA'];
const OJEE_CATEGORIES: OjeeCategory[] = [
  'UR',
  'SC (16.25%)',
  'ST (22.5%)',
  'SEBC (11.25%)',
  'EWS (10%)',
  'TFW (5% Supernumerary)',
];

const NEET_QUOTAS: NeetQuota[] = ['85% State Govt', '15% AIQ / AIIMS', 'Private / Deemed'];
const NEET_CATEGORIES: NeetCategory[] = ['UR', 'EWS', 'SEBC', 'SC', 'ST'];

const SAMS_STREAMS: SamsStream[] = ['Science (B.Sc)', 'Commerce (B.Com)', 'Arts (BA)'];
const SAMS_CATEGORIES: SamsCategory[] = ['General', 'SC', 'ST', 'SEBC'];

const ROI_COURSES: RoiCourse[] = ['BTech', 'MBA', 'MBBS', '+3 Degree / BSc / BA / BCom'];
const SCHOLARSHIP_TIERS: ScholarshipTier[] = [
  'None',
  'e-Medhabruti UG/Technical (~Rs 10,000-20,000/yr)',
  'Post-Matric / Nirman Shramik',
];

const COURSE_DURATION_YEARS: Record<RoiCourse, number> = {
  BTech: 4,
  MBA: 2,
  MBBS: 4.5,
  '+3 Degree / BSc / BA / BCom': 3,
};

function isGovt(ownership: string): boolean {
  return ownership === 'Government' || ownership === 'Government-Aided';
}

function matchesOwnership(ownership: string, filter: OwnershipFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Government') return isGovt(ownership);
  return ownership === 'Private';
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function OjeePredictorTool({ colleges }: { colleges: CompactCollege[] }) {
  const [track, setTrack] = useState<OjeeTrack>('JEE Main / OJEE');
  const [rankInput, setRankInput] = useState('');
  const [category, setCategory] = useState<OjeeCategory>('UR');
  const [ownership, setOwnership] = useState<OwnershipFilter>('All');
  const [city, setCity] = useState('All');

  const trackColleges = useMemo(() => {
    return colleges.filter((c) => {
      const examsUpper = c.exams.map((e) => e.toUpperCase());
      const hasOjee = examsUpper.some((e) => e.includes('OJEE'));
      const hasJeeOrOjee = examsUpper.some((e) => e.includes('OJEE') || e.includes('JEE'));

      if (track === 'JEE Main / OJEE') {
        return (c.streams.includes('btech') || c.streams.includes('engineering')) && hasJeeOrOjee;
      }
      if (track === 'OJEE Lateral Entry') {
        return (c.streams.includes('btech') || c.streams.includes('engineering')) && hasOjee;
      }
      if (track === 'OJEE MBA') {
        return c.streams.includes('mba') && hasOjee;
      }
      return c.streams.includes('mca') && hasOjee;
    });
  }, [colleges, track]);

  const cities = useMemo(() => {
    return Array.from(new Set(trackColleges.map((c) => c.cityName))).sort();
  }, [trackColleges]);

  const activeCity = city !== 'All' && cities.includes(city) ? city : 'All';

  const filtered = useMemo(() => {
    return trackColleges.filter((c) => {
      if (!matchesOwnership(c.ownership, ownership)) return false;
      if (activeCity !== 'All' && c.cityName !== activeCity) return false;
      return true;
    });
  }, [trackColleges, ownership, activeCity]);

  const parsedRank = rankInput.trim() ? Number(rankInput) : null;
  const govtCount = filtered.filter((c) => isGovt(c.ownership)).length;
  const pvtCount = filtered.filter((c) => c.ownership === 'Private').length;

  return (
    <div className="space-y-6">
      <section
        aria-label="OJEE Rank and College Shortlister"
        className="rounded-2xl border border-blue-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              OJEE &amp; JEE Main Odisha College Shortlister
            </h2>
            <p className="text-xs text-slate-500">
              Filter verified Odisha institutes by exam track, category reservation, ownership, and city.
            </p>
          </div>
          <a
            href="https://ojee.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100"
          >
            Official Portal: ojee.nic.in &rarr;
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="ojee-track" className="mb-1 block text-xs font-semibold text-slate-600">
              Exam Track
            </label>
            <select
              id="ojee-track"
              value={track}
              onChange={(e) => setTrack(e.target.value as OjeeTrack)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              {OJEE_TRACKS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ojee-rank" className="mb-1 block text-xs font-semibold text-slate-600">
              Rank (Optional)
            </label>
            <input
              id="ojee-rank"
              type="number"
              min={1}
              inputMode="numeric"
              value={rankInput}
              onChange={(e) => {
                const v = e.target.value;
                if (v === '' || /^\d+$/.test(v)) setRankInput(v);
              }}
              placeholder="e.g. 25000"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ojee-cat" className="mb-1 block text-xs font-semibold text-slate-600">
              Category / Quota
            </label>
            <select
              id="ojee-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as OjeeCategory)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              {OJEE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ojee-own" className="mb-1 block text-xs font-semibold text-slate-600">
              Ownership
            </label>
            <select
              id="ojee-own"
              value={ownership}
              onChange={(e) => setOwnership(e.target.value as OwnershipFilter)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              <option value="All">All (Govt &amp; Private)</option>
              <option value="Government">Government / Public</option>
              <option value="Private">Private / Deemed</option>
            </select>
          </div>

          <div>
            <label htmlFor="ojee-city" className="mb-1 block text-xs font-semibold text-slate-600">
              Preferred City
            </label>
            <select
              id="ojee-city"
              value={activeCity}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              <option value="All">All Cities ({cities.length})</option>
              {cities.map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
            <p className="font-bold text-slate-900">
              Selected Reservation &amp; TFW Context ({category})
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>
                Odisha state counselling reservation norms: <strong>SC 16.25%</strong>,{' '}
                <strong>ST 22.5%</strong>, <strong>SEBC 11.25%</strong>, <strong>EWS 10%</strong>, and{' '}
                <strong>PwBD 5% horizontal</strong>.
              </li>
              <li>
                <strong>TFW (Tuition Fee Waiver):</strong> 5% supernumerary seats in participating
                private/self-financing colleges provide a full tuition waiver (subject to family income
                and OJEE brochure norms).
              </li>
              {category === 'TFW (5% Supernumerary)' && (
                <li className="font-semibold text-emerald-800">
                  Tip: Keep TFW choices ordered ahead of non-TFW seats during OJEE choice filling if you
                  meet the income ceiling.
                </li>
              )}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
            <p className="font-bold">Official OR/CR Verification Notice</p>
            <p className="mt-1.5 leading-relaxed">
              {parsedRank
                ? `Entered Rank: ${parsedRank.toLocaleString('en-IN')} (${track}, ${category}). `
                : ''}
              We never invent or fabricate closing rank numbers. Live round Opening &amp; Closing Ranks
              (OR/CR) vary by branch, domicile quota, and counselling round, and must be confirmed directly on{' '}
              <a
                href="https://ojee.nic.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                ojee.nic.in
              </a>{' '}
              (for State Govt &amp; Private OJEE colleges) or{' '}
              <a
                href="https://josaa.admissions.nic.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                josaa.admissions.nic.in
              </a>{' '}
              (for IIT/NIT/IIIT).
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span>
            Showing <strong className="text-slate-900">{filtered.length}</strong> verified Odisha colleges
            for <strong>{track}</strong> ({govtCount} Govt/Public, {pvtCount} Private)
          </span>
          <div className="flex flex-wrap gap-3 font-semibold text-blue-700">
            <Link href="/ojee-counselling-odisha/" className="hover:underline">
              OJEE Counselling Guide &rarr;
            </Link>
            <Link href="/odisha-btech-cutoff-jee-main/" className="hover:underline">
              JEE Main Home State Cutoffs &rarr;
            </Link>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
          No verified colleges match that city/ownership filter for {track}. Try selecting All Cities or All
          Ownership.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((college) => (
            <CollegeCard key={college.slug} college={college} />
          ))}
        </div>
      )}
    </div>
  );
}

function NeetOdishaCheckerTool({ colleges }: { colleges: CompactCollege[] }) {
  const [quota, setQuota] = useState<NeetQuota>('85% State Govt');
  const [category, setCategory] = useState<NeetCategory>('UR');
  const [scoreInput, setScoreInput] = useState('580');

  const medicalColleges = useMemo(() => {
    return colleges.filter((c) => c.streams.includes('medical'));
  }, [colleges]);

  const filtered = useMemo(() => {
    return medicalColleges.filter((c) => {
      if (quota === '85% State Govt') {
        return isGovt(c.ownership) && c.slug !== 'aiims-bhubaneswar';
      }
      if (quota === '15% AIQ / AIIMS') {
        return isGovt(c.ownership);
      }
      return c.ownership === 'Private';
    });
  }, [medicalColleges, quota]);

  const parsedScore = scoreInput.trim() === '' ? null : Number(scoreInput);

  const scoreGuidance = useMemo(() => {
    if (parsedScore === null || Number.isNaN(parsedScore)) {
      return 'Enter a NEET-UG score (0-720) to view planning guidance for your selected Odisha quota.';
    }
    if (quota === '15% AIQ / AIIMS') {
      return `Score ${parsedScore}/720 (${category}): AIIMS Bhubaneswar (125 seats) and 15% All-India Quota seats across Odisha Govt Medical Colleges are allotted centrally via MCC (mcc.nic.in). Confirm live round ranks on mcc.nic.in.`;
    }
    if (quota === '85% State Govt') {
      return `Score ${parsedScore}/720 (${category}): 85% State Quota seats (1,800 State Govt MBBS seats) are allotted via OJEE Odisha NEET-UG counselling exclusively for Odisha domicile candidates. Verify official state merit rank & round cutoffs at ojee.nic.in.`;
    }
    return `Score ${parsedScore}/720 (${category}): Deemed Universities (KIMS, IMS & SUM) participate via MCC Deemed counselling, while state private colleges (Hi-Tech BBSR/RKL, DRIEMS) participate via OJEE state counselling (1,100 Private/Deemed seats total).`;
  }, [parsedScore, quota, category]);

  return (
    <div className="space-y-6">
      <section
        aria-label="Odisha NEET-UG Quota and Seat Checker"
        className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Odisha NEET-UG MBBS Quota &amp; College Checker
            </h2>
            <p className="text-xs text-slate-500">
              Compare 85% State Govt, 15% AIQ / AIIMS Bhubaneswar, and Private / Deemed medical seats in Odisha.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <Link
              href="/odisha-mbbs-seat-matrix/"
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800 hover:bg-emerald-100"
            >
              MBBS Seat Matrix &rarr;
            </Link>
            <Link
              href="/odisha-neet-ug-counselling/"
              className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-800 hover:bg-blue-100"
            >
              NEET UG Counselling &rarr;
            </Link>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-xs font-semibold text-slate-500">State Govt MBBS Intake</p>
            <p className="mt-1 text-xl font-extrabold text-slate-900">1,800 State Govt seats</p>
            <p className="mt-0.5 text-xs text-slate-600">SCB, MKCG, VIMSAR &amp; State GMCs (85% State / 15% AIQ)</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-xs font-semibold text-slate-500">Central Institute (100% AIQ)</p>
            <p className="mt-1 text-xl font-extrabold text-slate-900">125 AIIMS Bhubaneswar</p>
            <p className="mt-0.5 text-xs text-slate-600">MCC 100% AIQ · INR 5,856/yr · 0-yr service bond</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-xs font-semibold text-slate-500">Private &amp; Deemed Intake</p>
            <p className="mt-1 text-xl font-extrabold text-slate-900">1,100 Private/Deemed</p>
            <p className="mt-0.5 text-xs text-slate-600">IMS &amp; SUM, KIMS, Hi-Tech BBSR/RKL, DRIEMS</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="neet-quota" className="mb-1 block text-xs font-semibold text-slate-600">
              Counselling Quota
            </label>
            <select
              id="neet-quota"
              value={quota}
              onChange={(e) => setQuota(e.target.value as NeetQuota)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              {NEET_QUOTAS.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="neet-cat" className="mb-1 block text-xs font-semibold text-slate-600">
              Category
            </label>
            <select
              id="neet-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as NeetCategory)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              {NEET_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="neet-score" className="mb-1 block text-xs font-semibold text-slate-600">
              NEET-UG Score (0 - 720)
            </label>
            <input
              id="neet-score"
              type="number"
              min={0}
              max={720}
              inputMode="numeric"
              value={scoreInput}
              onChange={(e) => {
                const v = e.target.value;
                if (v === '') {
                  setScoreInput('');
                  return;
                }
                if (/^\d{1,3}$/.test(v) && Number(v) <= 720) {
                  setScoreInput(v);
                }
              }}
              placeholder="e.g. 580"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
          <p className="font-bold">Quota &amp; Official Cutoff Verification</p>
          <p className="mt-1 leading-relaxed">{scoreGuidance}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span>
            Showing <strong className="text-slate-900">{filtered.length}</strong> verified Odisha medical
            institutions for <strong>{quota}</strong>
          </span>
          <div className="flex flex-wrap gap-3 font-semibold text-blue-700">
            <a href="https://ojee.nic.in" target="_blank" rel="noopener noreferrer" className="hover:underline">
              OJEE Medical Counselling &rarr;
            </a>
            <a href="https://mcc.nic.in" target="_blank" rel="noopener noreferrer" className="hover:underline">
              MCC AIQ / Deemed &rarr;
            </a>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((college) => (
          <CollegeCard key={college.slug} college={college} />
        ))}
      </div>
    </div>
  );
}

function SamsPlus3CheckerTool({ colleges }: { colleges: CompactCollege[] }) {
  const [stream, setStream] = useState<SamsStream>('Science (B.Sc)');
  const [percentageInput, setPercentageInput] = useState('78');
  const [category, setCategory] = useState<SamsCategory>('General');
  const [city, setCity] = useState('All');

  const degreeColleges = useMemo(() => {
    const samsStreams = new Set(['bsc', 'general-degree', 'autonomous', 'bba', 'bca']);
    return colleges.filter((c) => c.streams.some((s) => samsStreams.has(s)));
  }, [colleges]);

  const streamMatched = useMemo(() => {
    return degreeColleges.filter((c) => {
      const coursesJoined = c.courses.join(' ').toUpperCase();
      if (stream === 'Science (B.Sc)') {
        return (
          c.streams.includes('bsc') ||
          c.streams.includes('general-degree') ||
          coursesJoined.includes('BSC') ||
          coursesJoined.includes('B.SC')
        );
      }
      if (stream === 'Commerce (B.Com)') {
        return (
          c.streams.includes('general-degree') ||
          c.streams.includes('autonomous') ||
          c.streams.includes('bba') ||
          coursesJoined.includes('BCOM') ||
          coursesJoined.includes('B.COM') ||
          coursesJoined.includes('BBA')
        );
      }
      return (
        c.streams.includes('general-degree') ||
        c.streams.includes('autonomous') ||
        coursesJoined.includes('BA')
      );
    });
  }, [degreeColleges, stream]);

  const cities = useMemo(() => {
    return Array.from(new Set(streamMatched.map((c) => c.cityName))).sort();
  }, [streamMatched]);

  const activeCity = city !== 'All' && cities.includes(city) ? city : 'All';

  const filtered = useMemo(() => {
    return streamMatched.filter((c) => {
      if (activeCity !== 'All' && c.cityName !== activeCity) return false;
      return true;
    });
  }, [streamMatched, activeCity]);

  const pct = percentageInput.trim() === '' ? null : Number(percentageInput);

  const tierGuidance = useMemo(() => {
    if (pct === null || Number.isNaN(pct)) {
      return {
        tier: 'Enter your +2 Percentage',
        tone: 'border-slate-200 bg-slate-50 text-slate-800',
        note: 'Provide your CHSE / CBSE / ISC Class 12 percentage (0-100) to review SAMS Odisha +3 competitiveness guidance.',
      };
    }
    if (pct >= 85) {
      return {
        tier: 'High Competitiveness Tier (>= 85%)',
        tone: 'border-emerald-200 bg-emerald-50 text-emerald-950',
        note: `With ${pct}% (${category}), you are generally in a competitive bracket for Round 1 Honours preferences at flagship autonomous & unitary hubs (such as Ravenshaw, BJB Autonomous, Rama Devi, and GM University), subject to honours seat intake and reservation weightage.`,
      };
    }
    if (pct >= 70) {
      return {
        tier: 'Strong Mid-to-Upper Tier (70% - 84.9%)',
        tone: 'border-blue-200 bg-blue-50 text-blue-950',
        note: `With ${pct}% (${category}), list a balanced CAF preference order across autonomous colleges and district government degree colleges, and actively use Slide / Float across Round 1 and Round 2 on SAMS Odisha.`,
      };
    }
    if (pct >= 50) {
      return {
        tier: 'Balanced & Spot-Round Tier (50% - 69.9%)',
        tone: 'border-amber-200 bg-amber-50 text-amber-950',
        note: `With ${pct}% (${category}), maximize CAF choices across Government, Government-Aided, and district degree colleges and monitor Round 2 and Spot selection lists on degree.samsodisha.gov.in.`,
      };
    }
    return {
      tier: 'Foundational Eligibility Check (< 50%)',
      tone: 'border-rose-200 bg-rose-50 text-rose-950',
      note: `With ${pct}% (${category}), verify stream-specific minimum pass and Honours eligibility criteria in the official SAMS +3 Common Prospectus before locking CAF preferences.`,
    };
  }, [pct, category]);

  return (
    <div className="space-y-6">
      <section
        aria-label="SAMS Odisha +3 Honours and College Checker"
        className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              SAMS Odisha +3 Degree &amp; Autonomous College Checker
            </h2>
            <p className="text-xs text-slate-500">
              Match your +2 stream, percentage, and preferred district with Odisha universities &amp; autonomous colleges.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <Link
              href="/sams-odisha-plus-3-admission/"
              className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-indigo-800 hover:bg-indigo-100"
            >
              SAMS +3 Admission Guide &rarr;
            </Link>
            <a
              href="https://degree.samsodisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-800 hover:bg-blue-100"
            >
              degree.samsodisha.gov.in &rarr;
            </a>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="sams-stream" className="mb-1 block text-xs font-semibold text-slate-600">
              +3 Stream
            </label>
            <select
              id="sams-stream"
              value={stream}
              onChange={(e) => setStream(e.target.value as SamsStream)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              {SAMS_STREAMS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sams-pct" className="mb-1 block text-xs font-semibold text-slate-600">
              +2 Percentage (0 - 100)
            </label>
            <input
              id="sams-pct"
              type="number"
              min={0}
              max={100}
              step="0.1"
              inputMode="decimal"
              value={percentageInput}
              onChange={(e) => {
                const v = e.target.value;
                if (v === '') {
                  setPercentageInput('');
                  return;
                }
                const num = Number(v);
                if (!Number.isNaN(num) && num >= 0 && num <= 100) {
                  setPercentageInput(v);
                }
              }}
              placeholder="e.g. 78"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="sams-cat" className="mb-1 block text-xs font-semibold text-slate-600">
              Category
            </label>
            <select
              id="sams-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as SamsCategory)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              {SAMS_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sams-city" className="mb-1 block text-xs font-semibold text-slate-600">
              Preferred District / City
            </label>
            <select
              id="sams-city"
              value={activeCity}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              <option value="All">All Cities ({cities.length})</option>
              {cities.map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={`mt-4 rounded-xl border p-4 text-xs ${tierGuidance.tone}`}>
          <p className="font-bold">{tierGuidance.tier}</p>
          <p className="mt-1 leading-relaxed">{tierGuidance.note}</p>
          <p className="mt-2 font-medium opacity-90">
            Official SAMS rules: Slide / Freeze / Float options apply during Round 1 &amp; Round 2 allotment;
            NEP 2020 Major + Minor subjects are finalized at college reporting. Confirm subject-wise merit
            cutoffs directly on{' '}
            <a
              href="https://degree.samsodisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              degree.samsodisha.gov.in
            </a>
            .
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span>
            Showing <strong className="text-slate-900">{filtered.length}</strong> verified SAMS Odisha
            universities &amp; degree colleges for <strong>{stream}</strong>
          </span>
          <Link href="/autonomous-colleges-odisha/" className="font-semibold text-blue-700 hover:underline">
            Explore Autonomous Colleges &rarr;
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((college) => (
          <CollegeCard key={college.slug} college={college} />
        ))}
      </div>
    </div>
  );
}

function FeeScholarshipRoiTool({ colleges }: { colleges: CompactCollege[] }) {
  const [course, setCourse] = useState<RoiCourse>('BTech');
  const [ownership, setOwnership] = useState<RoiOwnership>('Government');
  const [annualTuitionInput, setAnnualTuitionInput] = useState('60000');
  const [tfwEnabled, setTfwEnabled] = useState(false);
  const [scholarshipTier, setScholarshipTier] = useState<ScholarshipTier>(
    'e-Medhabruti UG/Technical (~Rs 10,000-20,000/yr)',
  );

  const handleOwnershipChange = (nextOwnership: RoiOwnership) => {
    setOwnership(nextOwnership);
    setAnnualTuitionInput(nextOwnership === 'Government' ? '60000' : '150000');
  };

  const durationYears = COURSE_DURATION_YEARS[course];
  const parsedAnnualTuition = Math.max(0, Number(annualTuitionInput) || 0);

  const calculations = useMemo(() => {
    const grossTotalFee = Math.round(parsedAnnualTuition * durationYears);
    const tfwDeduction = tfwEnabled ? grossTotalFee : 0;

    let annualScholarship = 0;
    let scholarshipNote = 'No scholarship deduction selected.';

    if (scholarshipTier === 'e-Medhabruti UG/Technical (~Rs 10,000-20,000/yr)') {
      if (course === '+3 Degree / BSc / BA / BCom') {
        annualScholarship = 10000;
        scholarshipNote =
          'e-Medhabruti UG provides Rs 10,000/year (eligibility: >=60% in +2 and family income <= Rs 8 lakh/year).';
      } else {
        annualScholarship = 20000;
        scholarshipNote =
          'e-Medhabruti Technical/Professional provides Rs 20,000/year for BTech, MBA, and MBBS (family income <= Rs 8 lakh/year).';
      }
    } else if (scholarshipTier === 'Post-Matric / Nirman Shramik') {
      annualScholarship = 15000;
      scholarshipNote =
        'Indicative Rs 15,000/year planning estimate (Post-Matric / Nirman Shramik / Gopabandhu Sikhya Sahayata Yojana up to Rs 20,000/yr). Verify exact slab on scholarship.odisha.gov.in.';
    }

    const rawScholarshipTotal = Math.round(annualScholarship * durationYears);
    const remainingAfterTfw = Math.max(0, grossTotalFee - tfwDeduction);
    const effectiveScholarship = Math.min(remainingAfterTfw, rawScholarshipTotal);
    const netEstimatedTuition = Math.max(0, remainingAfterTfw - effectiveScholarship);

    return {
      grossTotalFee,
      tfwDeduction,
      annualScholarship,
      rawScholarshipTotal,
      effectiveScholarship,
      netEstimatedTuition,
      scholarshipNote,
    };
  }, [parsedAnnualTuition, durationYears, tfwEnabled, scholarshipTier, course]);

  const matchingColleges = useMemo(() => {
    return colleges.filter((c) => {
      if (ownership === 'Government' && !isGovt(c.ownership)) return false;
      if (ownership === 'Private' && c.ownership !== 'Private') return false;

      if (course === 'BTech') {
        return c.streams.includes('btech') || c.streams.includes('engineering');
      }
      if (course === 'MBA') {
        return c.streams.includes('mba');
      }
      if (course === 'MBBS') {
        return c.streams.includes('medical');
      }
      return (
        c.streams.includes('bsc') ||
        c.streams.includes('general-degree') ||
        c.streams.includes('autonomous')
      );
    });
  }, [colleges, course, ownership]);

  return (
    <div className="space-y-6">
      <section
        aria-label="Odisha College Fee and Scholarship ROI Calculator"
        className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Odisha College Fee, TFW &amp; e-Medhabruti ROI Calculator
            </h2>
            <p className="text-xs text-slate-500">
              Estimate total tuition across course duration after Odisha TFW 5% waiver and OSSP scholarships.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <Link
              href="/ossp-odisha-scholarship-portal/"
              className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-900 hover:bg-amber-100"
            >
              Odisha Scholarships Guide &rarr;
            </Link>
            <a
              href="https://scholarship.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-800 hover:bg-blue-100"
            >
              scholarship.odisha.gov.in &rarr;
            </a>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="roi-course" className="mb-1 block text-xs font-semibold text-slate-600">
              Course ({durationYears} yrs)
            </label>
            <select
              id="roi-course"
              value={course}
              onChange={(e) => setCourse(e.target.value as RoiCourse)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              {ROI_COURSES.map((cr) => (
                <option key={cr} value={cr}>
                  {cr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="roi-own" className="mb-1 block text-xs font-semibold text-slate-600">
              Institution Ownership
            </label>
            <select
              id="roi-own"
              value={ownership}
              onChange={(e) => handleOwnershipChange(e.target.value as RoiOwnership)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              <option value="Government">Government</option>
              <option value="Private">Private</option>
            </select>
          </div>

          <div>
            <label htmlFor="roi-tuition" className="mb-1 block text-xs font-semibold text-slate-600">
              Annual Tuition (INR)
            </label>
            <input
              id="roi-tuition"
              type="number"
              min={0}
              step={1000}
              inputMode="numeric"
              value={annualTuitionInput}
              onChange={(e) => {
                const v = e.target.value;
                if (v === '' || /^\d+$/.test(v)) setAnnualTuitionInput(v);
              }}
              placeholder="e.g. 60000"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="roi-schol" className="mb-1 block text-xs font-semibold text-slate-600">
              e-Medhabruti / OSSP Tier
            </label>
            <select
              id="roi-schol"
              value={scholarshipTier}
              onChange={(e) => setScholarshipTier(e.target.value as ScholarshipTier)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              {SCHOLARSHIP_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={tfwEnabled}
              onChange={(e) => setTfwEnabled(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-emerald-700"
            />
            <span>Apply TFW 5% Supernumerary Seat (100% Tuition Waiver Scenario)</span>
          </label>
          <span className="text-xs text-slate-500">
            Hostel, mess, and exam fees remain separate from tuition waivers.
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">
              Gross Total Tuition ({durationYears} yrs)
            </p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">
              {formatInr(calculations.grossTotalFee)}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {formatInr(parsedAnnualTuition)} / year &times; {durationYears} years
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <p className="text-xs font-semibold text-emerald-800">
              Estimated Waiver &amp; Scholarship Support
            </p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-900">
              {formatInr(calculations.tfwDeduction + calculations.effectiveScholarship)}
            </p>
            <p className="mt-1 text-xs text-emerald-800">
              {tfwEnabled
                ? `Includes 100% TFW tuition waiver (${formatInr(calculations.tfwDeduction)})`
                : calculations.annualScholarship > 0
                  ? `${formatInr(calculations.annualScholarship)}/yr over ${durationYears} yrs`
                  : 'No waiver or scholarship applied'}
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4">
            <p className="text-xs font-semibold text-blue-800">Net Estimated Tuition Cost</p>
            <p className="mt-1 text-2xl font-extrabold text-blue-950">
              {formatInr(calculations.netEstimatedTuition)}
            </p>
            <p className="mt-1 text-xs text-blue-800">
              Approx. {formatInr(Math.round(calculations.netEstimatedTuition / durationYears))}/year net
              tuition
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
          <p className="font-bold text-slate-900">OSSP &amp; TFW Eligibility Notes</p>
          <p className="mt-1 leading-relaxed">{calculations.scholarshipNote}</p>
          <p className="mt-1.5 leading-relaxed">
            Student bank accounts must be <strong>Aadhaar NPCI-mapped / DBT-enabled</strong> for OSSP
            disbursement, and students should verify non-duplication rules if combining TFW with state
            scholarships on{' '}
            <a
              href="https://scholarship.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline"
            >
              scholarship.odisha.gov.in
            </a>
            .
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span>
            Showing <strong className="text-slate-900">{matchingColleges.length}</strong> verified{' '}
            {ownership} Odisha colleges offering <strong>{course}</strong>
          </span>
          <Link href="/btech-colleges-odisha-low-fees/" className="font-semibold text-blue-700 hover:underline">
            Low-Fee BTech Colleges in Odisha &rarr;
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {matchingColleges.map((college) => (
          <CollegeCard key={college.slug} college={college} />
        ))}
      </div>
    </div>
  );
}

export function OdishaToolsClient({ toolId, colleges }: OdishaToolsClientProps) {
  switch (toolId) {
    case 'tool-ojee-predictor':
      return <OjeePredictorTool colleges={colleges} />;
    case 'tool-neet-odisha-checker':
      return <NeetOdishaCheckerTool colleges={colleges} />;
    case 'tool-sams-plus3-checker':
      return <SamsPlus3CheckerTool colleges={colleges} />;
    case 'tool-fee-scholarship-roi':
      return <FeeScholarshipRoiTool colleges={colleges} />;
    default:
      return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Interactive tool configuration not found for ID: {toolId}.
        </div>
      );
  }
}
