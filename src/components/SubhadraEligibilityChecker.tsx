'use client';

import { useMemo, useState } from 'react';
import { CheckCircleIcon, ShieldCheckIcon } from './Icons';

type YesNo = 'yes' | 'no';

interface CheckState {
  odishaResident: YesNo;
  age21To59: YesNo;
  rationOrLowIncome: YesNo;
  noGovtJobOrTax: YesNo;
  noOtherLargeScheme: YesNo;
  dbtBankReady: YesNo;
}

const QUESTIONS: Array<{
  key: keyof CheckState;
  label: string;
  odia: string;
  hint: string;
  yesMeansEligible: boolean;
}> = [
  {
    key: 'odishaResident',
    label: 'Are you a woman and permanent resident of Odisha?',
    odia: 'ଓଡ଼ିଶାର ସ୍ଥାୟୀ ବାସିନ୍ଦା ମହିଳା',
    hint: 'Scheme benefits are strictly for women residents of Odisha.',
    yesMeansEligible: true,
  },
  {
    key: 'age21To59',
    label: 'Is your age 21 years or older and strictly below 60 years (per Aadhaar)?',
    odia: 'ବୟସ ୨୧ ରୁ ୬୦ ବର୍ଷରୁ କମ୍',
    hint: 'Verified directly against the Date of Birth recorded on your Aadhaar card.',
    yesMeansEligible: true,
  },
  {
    key: 'rationOrLowIncome',
    label: 'Is your family covered under NFSA/SFSS ration card OR annual family income ≤ ₹2.50 Lakh?',
    odia: 'NFSA/SFSS ରାସନ କାର୍ଡ କିମ୍ବା ବାର୍ଷିକ ଆୟ ₹୨.୫ ଲକ୍ଷ ମଧ୍ୟରେ',
    hint: 'Families with a valid NFSA/SFSS card qualify automatically on economic criteria.',
    yesMeansEligible: true,
  },
  {
    key: 'noGovtJobOrTax',
    label: 'Confirm you & family are NOT regular Govt/PSU employees, pensioners, elected representatives, or income-tax payers.',
    odia: 'ସରକାରୀ ଚାକିରି / ଆୟକରଦାତା ନୁହଁନ୍ତି',
    hint: 'Regular Govt/PSU staff, income-tax payees, and MP/MLA/elected representatives are excluded.',
    yesMeansEligible: true,
  },
  {
    key: 'noOtherLargeScheme',
    label: 'Confirm you do NOT receive ₹1,500+/month (₹18,000+/yr) from another State or Central scheme.',
    odia: 'ଅନ୍ୟ ଯୋଜନାରୁ ₹୧,୫୦୦/ମାସ କିମ୍ବା ଅଧିକ ସହାୟତା ନେଉନାହାନ୍ତି',
    hint: 'Applies to pensions, scholarships, or cash assistance ≥ ₹18,000 per year.',
    yesMeansEligible: true,
  },
  {
    key: 'dbtBankReady',
    label: 'Do you have a single-holder, Aadhaar-seeded & NPCI DBT-enabled bank account?',
    odia: 'ସିଙ୍ଗଲ୍ ବ୍ୟାଙ୍କ ଆକାଉଣ୍ଟ ଓ NPCI DBT ସକ୍ରିୟ',
    hint: 'Required for payout credit (joint accounts or non-DBT accounts trigger rejection).',
    yesMeansEligible: true,
  },
];

export function SubhadraEligibilityChecker() {
  const [answers, setAnswers] = useState<CheckState>({
    odishaResident: 'yes',
    age21To59: 'yes',
    rationOrLowIncome: 'yes',
    noGovtJobOrTax: 'yes',
    noOtherLargeScheme: 'yes',
    dbtBankReady: 'yes',
  });

  const result = useMemo(() => {
    const coreFailures: string[] = [];
    if (answers.odishaResident === 'no') coreFailures.push('Permanent Odisha residency is mandatory.');
    if (answers.age21To59 === 'no') coreFailures.push('Applicant age must be between 21 and below 60 years as per Aadhaar DOB.');
    if (answers.rationOrLowIncome === 'no') coreFailures.push('Family must hold an NFSA/SFSS ration card or have annual income ≤ ₹2.50 Lakh.');
    if (answers.noGovtJobOrTax === 'no') coreFailures.push('Regular Govt/PSU employees, pensioners, elected representatives, and income-tax payers are excluded.');
    if (answers.noOtherLargeScheme === 'no') coreFailures.push('Receiving ₹1,500+/month (₹18,000+/yr) from another State/Central scheme causes exclusion.');

    if (coreFailures.length > 0) {
      return {
        tone: 'excluded' as const,
        title: 'Likely Not Eligible Based on Selected Criteria',
        summary: 'One or more statutory exclusion rules apply. Confirm final eligibility on subhadra.odisha.gov.in or helpline 14678.',
        issues: coreFailures,
      };
    }

    if (answers.dbtBankReady === 'no') {
      return {
        tone: 'action' as const,
        title: 'Eligible — Action Needed on Bank Account (DBT / NPCI)',
        summary: 'You meet core scheme rules, but your ₹5,000 installment will stay held until you link a single-holder, Aadhaar-seeded, NPCI DBT-enabled bank account at your branch.',
        issues: ['Visit your bank branch and submit the Aadhaar Seeding / NPCI DBT Consent Form.'],
      };
    }

    return {
      tone: 'eligible' as const,
      title: 'Likely Eligible for Subhadra Yojana (₹50,000 / 5 Years)',
      summary: 'You match every core residency, age, income, exclusion, and DBT bank requirement. Apply or verify your application status and e-KYC on subhadra.odisha.gov.in.',
      issues: [],
    };
  }, [answers]);

  return (
    <section
      id="eligibility-checker"
      aria-label="Subhadra Yojana interactive eligibility checker"
      className="scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#f59e0b]/45 bg-white shadow-[0_6px_24px_rgba(124,45,18,0.08)]"
    >
      <div className="bg-gradient-to-r from-[#7c2d12] via-[#9a3412] to-[#b45309] px-5 py-4 text-white sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#fde68a]">
              Interactive Tool · Runs Privately in Your Browser
            </p>
            <h2 className="mt-0.5 text-lg font-bold tracking-tight sm:text-xl">
              Subhadra Yojana Eligibility Checker (2026–27)
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#fef3c7] ring-1 ring-white/25">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            No Aadhaar / OTP Asked
          </span>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {QUESTIONS.map((q) => {
            const val = answers[q.key];
            return (
              <div
                key={q.key}
                className="flex flex-col justify-between gap-2.5 rounded-xl border border-[#fed7aa] bg-[#fffaf3] p-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-[#431407]">{q.label}</p>
                  <p className="mt-0.5 text-xs font-medium text-[#9a3412]">{q.odia}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#78350f]/85">{q.hint}</p>
                </div>
                <div className="flex gap-2">
                  {(['yes', 'no'] as const).map((choice) => {
                    const active = val === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.key]: choice }))}
                        aria-pressed={active}
                        className={`flex-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
                          active
                            ? choice === 'yes'
                              ? 'border-[#15803d] bg-[#15803d] text-white'
                              : 'border-[#9a3412] bg-[#9a3412] text-white'
                            : 'border-[#fdba74] bg-white text-[#7c2d12] hover:bg-[#ffedd5]'
                        }`}
                      >
                        {choice === 'yes' ? 'Yes' : 'No'}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border-2 p-4 sm:p-5 ${
            result.tone === 'eligible'
              ? 'border-[#86efac] bg-[#f0fdf4] text-[#14532d]'
              : result.tone === 'action'
                ? 'border-[#fcd34d] bg-[#fffbeb] text-[#78350f]'
                : 'border-[#fca5a5] bg-[#fef2f2] text-[#7f1d1d]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-sm font-bold sm:text-base">{result.title}</p>
              <p className="text-xs leading-relaxed sm:text-sm">{result.summary}</p>
              {result.issues.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs sm:text-[13px]">
                  {result.issues.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
