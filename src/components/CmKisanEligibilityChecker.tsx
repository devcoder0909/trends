'use client';

import { useState } from 'react';
import { CheckCircleIcon, ShieldCheckIcon } from '@/components/Icons';

type FarmerCategory = 'smf' | 'lah' | 'large';
type YesNo = 'yes' | 'no' | '';

export function CmKisanEligibilityChecker() {
  const [category, setCategory] = useState<FarmerCategory | ''>('');
  const [resident, setResident] = useState<YesNo>('');
  const [age18Plus, setAge18Plus] = useState<YesNo>('');
  const [farmerId, setFarmerId] = useState<YesNo>('');
  const [npciDbt, setNpciDbt] = useState<YesNo>('');
  const [excluded, setExcluded] = useState<YesNo>('');

  const allAnswered =
    category !== '' &&
    resident !== '' &&
    age18Plus !== '' &&
    farmerId !== '' &&
    npciDbt !== '' &&
    excluded !== '';

  const isHardExcluded =
    resident === 'no' || age18Plus === 'no' || category === 'large' || excluded === 'yes';

  const resetAll = () => {
    setCategory('');
    setResident('');
    setAge18Plus('');
    setFarmerId('');
    setNpciDbt('');
    setExcluded('');
  };

  return (
    <section
      id="eligibility-checker"
      aria-labelledby="cmkisan-checker-heading"
      className="scroll-mt-24 rounded-2xl border-2 border-[#86efac] bg-gradient-to-br from-[#f0fdf4] via-white to-[#fefce8] p-5 shadow-[0_6px_24px_rgba(20,83,45,0.08)] sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#15803d]">
            Instant Self-Check · No Login or OTP
          </p>
          <h2 id="cmkisan-checker-heading" className="mt-1 text-lg font-bold text-[#14532d] sm:text-xl">
            CM-KISAN Odisha Eligibility &amp; Payout Estimator
          </h2>
          <p className="mt-1 text-xs text-[#166534] sm:text-sm">
            Answer 6 quick questions to check whether your household qualifies for ₹4,000/yr (+ PM-KISAN ₹6,000) or the ₹12,500 landless livelihood grant.
          </p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-lg border border-[#86efac] bg-white px-3 py-1.5 text-xs font-semibold text-[#166534] transition hover:bg-[#dcfce7]"
        >
          Reset Check
        </button>
      </div>

      {/* Category Selector */}
      <div className="mt-4 rounded-xl border border-[#bbf7d0] bg-white p-4">
        <div className="text-sm font-semibold text-[#14532d]">
          1. Select your household agricultural category (କୃଷକ ଶ୍ରେଣୀ)
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { id: 'smf' as const, label: 'Small / Marginal Farmer', sub: 'Cultivable land up to 2 hectares' },
            { id: 'lah' as const, label: 'Landless Agricultural Household', sub: 'Farm labor / allied rural livelihood' },
            { id: 'large' as const, label: 'Medium / Large Farmer', sub: 'Own more than 2 hectares land' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCategory(opt.id)}
              aria-pressed={category === opt.id}
              className={`rounded-lg border p-3 text-left transition ${
                category === opt.id
                  ? 'border-[#15803d] bg-[#14532d] text-white'
                  : 'border-[#bbf7d0] bg-[#f7fcf5] text-[#14532d] hover:border-[#15803d]'
              }`}
            >
              <div className="text-xs font-bold sm:text-sm">{opt.label}</div>
              <div className={`mt-0.5 text-[11px] ${category === opt.id ? 'text-[#dcfce7]' : 'text-[#166534]'}`}>
                {opt.sub}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 5 Yes/No Questions */}
      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
        {[
          {
            label: '2. Permanent rural resident of Odisha?',
            sub: 'ଓଡ଼ିଶାର ସ୍ଥାୟୀ ଗ୍ରାମାଞ୍ଚଳ ବାସିନ୍ଦା କି?',
            value: resident,
            setter: setResident,
          },
          {
            label: '3. Applicant age 18 years or above?',
            sub: 'ଆବେଦନକାରୀଙ୍କ ବୟସ ୧୮ ବର୍ଷ କିମ୍ବା ଅଧିକ କି?',
            value: age18Plus,
            setter: setAge18Plus,
          },
          {
            label: '4. Valid Krushak ID / AgriStack Farmer ID & Ration Card?',
            sub: 'କୃଷକ ଟୋକେନ / Farmer ID ଓ ରାସନ କାର୍ଡ ଅଛି କି?',
            value: farmerId,
            setter: setFarmerId,
          },
          {
            label: '5. Aadhaar-seeded & NPCI DBT-enabled bank account?',
            sub: 'ବ୍ୟାଙ୍କ ଖାତାରେ Aadhaar ଓ NPCI DBT ଚାଲୁ ଅଛି କି?',
            value: npciDbt,
            setter: setNpciDbt,
          },
          {
            label: '6. Any govt/PSU job, pensioner, tax payer, or MP/MLA in family?',
            sub: 'ସରକାରୀ ଚାକିରି / ଆୟକର ଦାତା / ଜନପ୍ରତିନିଧି ଅଛନ୍ତି କି?',
            value: excluded,
            setter: setExcluded,
          },
        ].map((q) => (
          <div key={q.label} className="rounded-xl border border-[#bbf7d0] bg-white p-3.5">
            <div className="text-sm font-semibold text-[#14532d]">{q.label}</div>
            <div className="mt-0.5 text-xs text-[#166534]">{q.sub}</div>
            <div className="mt-2.5 flex gap-2">
              {(['yes', 'no'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => q.setter(opt)}
                  aria-pressed={q.value === opt}
                  className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    q.value === opt
                      ? 'bg-[#14532d] text-white'
                      : 'border border-[#bbf7d0] bg-[#f7fcf5] text-[#14532d] hover:border-[#15803d]'
                  }`}
                >
                  {opt === 'yes' ? 'Yes' : 'No'}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Live Accessible Verdict */}
      <div
        role="status"
        aria-live="polite"
        className={`mt-4 rounded-xl border p-4 ${
          !allAnswered
            ? 'border-[#bbf7d0] bg-white text-[#166534]'
            : isHardExcluded
              ? 'border-[#fca5a5] bg-[#fef2f2] text-[#7f1d1d]'
              : farmerId === 'no' || npciDbt === 'no'
                ? 'border-[#fcd34d] bg-[#fffbeb] text-[#78350f]'
                : 'border-[#86efac] bg-[#dcfce7] text-[#14532d]'
        }`}
      >
        {!allAnswered ? (
          <p className="text-sm font-medium">
            Select your category and answer all 5 questions above for an instant CM-KISAN eligibility check.
          </p>
        ) : isHardExcluded ? (
          <div className="flex items-start gap-2.5">
            <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#b91c1c]" />
            <div>
              <p className="text-sm font-bold">Likely Not Eligible Under Current CM-KISAN Rules</p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                Medium/large landholders (&gt;2 ha), non-Odisha residents, applicants under 18, and families with government/PSU employees, income-tax payers, registered professionals, or elected MP/MLA/mayor posts are excluded. Call <strong>155333</strong> to confirm edge cases.
              </p>
            </div>
          </div>
        ) : farmerId === 'no' || npciDbt === 'no' ? (
          <div className="flex items-start gap-2.5">
            <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
            <div>
              <p className="text-sm font-bold">Eligible — Action Needed Before Payment</p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                {farmerId === 'no'
                  ? 'Register for your AgriStack Farmer ID / Krushak Token ID with your local Krushak Sathi or Mo Seba Kendra (CSC). '
                  : ''}
                {npciDbt === 'no'
                  ? 'Visit your bank branch to submit the Aadhaar Seeding / DBT Consent Form and enable NPCI mapping before the next installment.'
                  : ''}
              </p>
            </div>
          </div>
        ) : category === 'smf' ? (
          <div className="flex items-start gap-2.5">
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
            <div>
              <p className="text-sm font-bold">Likely Eligible: ₹4,000/yr CM-KISAN (+ ₹6,000 PM-KISAN)</p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                Small &amp; marginal farmers receive <strong>₹4,000/year</strong> under CM-KISAN (₹2,000 at Akshaya Tritiya + ₹2,000 at Nuakhai). If also enrolled in PM-KISAN, combined annual support reaches <strong>₹10,000/year</strong>. Verify status on <strong>cmkisan.odisha.gov.in</strong>.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2.5">
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
            <div>
              <p className="text-sm font-bold">Likely Eligible: ₹12,500 Landless Livelihood Grant</p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                Landless agricultural households receive a <strong>one-time ₹12,500</strong> grant across three installments (₹5,000 + ₹5,000 + ₹2,500) for allied activities like goat rearing, poultry, mushroom cultivation, beekeeping, or fisheries.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
