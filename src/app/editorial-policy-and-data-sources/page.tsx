import fs from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getTrustPageBySlug } from '@/lib/seo/expansion';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema } from '@/lib/schema/jsonld';
import { buildEditorialDeskSchemas } from '@/lib/seo/authors';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';

const FALLBACK_OFFICIAL_PORTALS = [
  'https://ojee.nic.in',
  'https://degree.samsodisha.gov.in',
  'https://samsodisha.gov.in',
  'https://scholarship.odisha.gov.in',
  'https://josaa.admissions.nic.in',
  'https://mcc.nic.in',
  'https://cbseacademic.nic.in',
  'https://www.cbse.gov.in',
  'https://chseodisha.nic.in',
  'https://www.bseodisha.ac.in',
];

const PORTAL_DETAILS: Record<string, { label: string; scope: string }> = {
  'https://ojee.nic.in': {
    label: 'Odisha Joint Entrance Examination (OJEE)',
    scope: 'Official BTech, Lateral Entry, MBA, MCA, MTech, B.Pharm & state counselling portal',
  },
  'https://degree.samsodisha.gov.in': {
    label: 'SAMS Odisha +3 Degree Admissions',
    scope: 'Centralized +3 Honours (BA, B.Sc, B.Com) merit lists, cutoffs & e-Admission',
  },
  'https://samsodisha.gov.in': {
    label: 'Student Academic Management System (SAMS Odisha)',
    scope: 'Official +2 Higher Secondary, ITI, Diploma & state student admission portal',
  },
  'https://scholarship.odisha.gov.in': {
    label: 'Odisha State Scholarship Portal (OSSP)',
    scope: 'e-Medhabruti, Post-Matric, and state scholarship schemes & eligibility circulars',
  },
  'https://josaa.admissions.nic.in': {
    label: 'JoSAA Counselling Portal',
    scope: 'NIT Rourkela, IIITs, IITs & GFTIs seat allocation and opening/closing ranks',
  },
  'https://mcc.nic.in': {
    label: 'Medical Counselling Committee (MCC)',
    scope: '15% All India Quota (AIQ), AIIMS Bhubaneswar & Deemed University MBBS/BDS seats',
  },
  'https://cbseacademic.nic.in': {
    label: 'CBSE Academic Portal',
    scope: 'Official Class 10 & 12 curricula, Sample Question Papers (SQP) & Marking Schemes',
  },
  'https://www.cbse.gov.in': {
    label: 'Central Board of Secondary Education (CBSE)',
    scope: 'Official board circulars, date sheets, examination bye-laws & results notices',
  },
  'https://chseodisha.nic.in': {
    label: 'Council of Higher Secondary Education (CHSE Odisha)',
    scope: 'Odisha +2 Science, Commerce & Arts syllabi, exam routines & results',
  },
  'https://www.bseodisha.ac.in': {
    label: 'Board of Secondary Education (BSE Odisha)',
    scope: 'Odisha Class 10 (HSC) syllabus, model papers, exam notifications & results',
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const trustPage = await getTrustPageBySlug('editorial-policy-and-data-sources');
  return buildNextMetadata({
    titleCandidates: [
      trustPage?.titleTemplate ?? 'Editorial Policy & Official Data Sources',
      'Editorial Policy & Verified Odisha Data Sources',
    ],
    description:
      trustPage?.metaDescriptionTemplate ??
      'Our verification standards and official sources: OJEE, SAMS Odisha, Odisha State Scholarship Portal, JoSAA, MCC, CBSE Academic, CHSE & BSE Odisha.',
    pathname: '/editorial-policy-and-data-sources/',
    type: 'article',
  });
}

interface FreshnessEntry {
  pageLabel: string;
  path: string;
  academicSession: string;
  lastVerified: string;
  officialSource: string;
  nextReviewDate: string;
}

export default async function EditorialPolicyPage() {
  const trustPage = await getTrustPageBySlug('editorial-policy-and-data-sources');
  let freshnessEntries: FreshnessEntry[] = [];
  let reviewCadencePolicy =
    'High-priority scholarships, boards, cutoffs, and institution pages follow a scheduled verification cadence against official portals.';
  try {
    const raw = await fs.readFile(path.resolve(process.cwd(), 'data/seo/freshness-registry.json'), 'utf8');
    const parsed = JSON.parse(raw) as { reviewCadencePolicy?: string; entries?: FreshnessEntry[] };
    freshnessEntries = parsed.entries || [];
    if (parsed.reviewCadencePolicy) reviewCadencePolicy = parsed.reviewCadencePolicy;
  } catch {
    // ignore missing registry fallback
  }
  const { academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/editorial-policy-and-data-sources/');

  const portals =
    trustPage && trustPage.verifiedOfficialSources.length > 0
      ? trustPage.verifiedOfficialSources
      : FALLBACK_OFFICIAL_PORTALS;

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Editorial Policy & Official Data Sources', url: canonical },
  ];

  return (
    <div className="space-y-6">
      <JsonLd schemas={[buildBreadcrumbSchema(breadcrumbs), ...buildEditorialDeskSchemas(SITE_URL, SITE_NAME)]} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-editorial space-y-6 p-6 sm:p-8">
        <header className="space-y-2 border-b border-[#e2e8f0] pb-5">
          <div className="num-mono inline-flex rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-medium text-[#15803d]">
            Zero-Fabrication Standard · Session {academicSession} · Updated {lastUpdatedDisplay}
          </div>
          <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">
            Editorial Policy &amp; Verified Official Data Sources
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
            India College &amp; Exam Hub publishes institution, entrance exam, board, scholarship, and counselling
            information sourced exclusively from public statutory bodies, government admission portals, and official
            university domains across India.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-5">
            <h2 className="text-base font-semibold text-[#0f172a]">1. Zero-Fabrication &amp; Primary Source Rule</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              We never invent cutoff ranks, placement packages, student reviews, or star ratings. When an annual fee
              notice or round cutoff has not been confirmed from an official <code>.gov.in</code>, <code>.nic.in</code>,{' '}
              <code>.ac.in</code>, or <code>.edu.in</code> publication, it is left blank or marked unverified rather than
              estimated.
            </p>
          </div>

          <div className="rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-5">
            <h2 className="text-base font-semibold text-[#0f172a]">2. Verification &amp; Correction Workflow</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              Institution records cross-check NIRF rankings, NAAC accreditation grades, AISHE identifiers, UGC/AICTE/NMC
              approvals, and state counselling participation before publication. Corrections backed by official circulars
              can be submitted via our{' '}
              <Link href="/contact/" className="font-medium text-[#c2410c] hover:underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </section>

        <section aria-label="Verified official government and board portals" className="space-y-3">
          <h2 className="text-lg font-semibold tracking-[-0.4px] text-[#0f172a]">
            <span className="num-mono">10</span> Verified Official Government, Counselling &amp; Board Portals
          </h2>
          <p className="text-sm text-[#475569]">
            Candidates should always confirm final admission schedules, seat allotments, scholarship eligibility, and
            board exam notices directly on these official portals:
          </p>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {portals.map((url, idx) => {
              const info = PORTAL_DETAILS[url];
              return (
                <div
                  key={url}
                  className="flex flex-col justify-between rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4"
                >
                  <div>
                    <div className="num-mono text-xs font-medium text-[#475569]">Official Source #{idx + 1}</div>
                    <h3 className="mt-1 text-sm font-semibold text-[#0f172a]">{info?.label ?? url}</h3>
                    {info?.scope && <p className="mt-1 text-xs leading-relaxed text-[#475569]">{info.scope}</p>}
                  </div>
                  <div className="mt-3">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-xs font-medium text-[#c2410c] hover:underline"
                    >
                      {url} &rarr;
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {freshnessEntries.length > 0 && (
          <section aria-label="Academic session freshness verification tracker" className="space-y-3">
            <div>
              <h2 className="text-lg font-semibold tracking-[-0.4px] text-[#0f172a]">
                Academic-Session Freshness &amp; Verification Registry (<span className="num-mono">{academicSession}</span>)
              </h2>
              <p className="mt-1 text-sm text-[#475569]">{reviewCadencePolicy}</p>
            </div>

            <div className="table-shell" data-hscroll="true">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Academic Session</th>
                    <th>Last Verified</th>
                    <th>Official Source</th>
                    <th>Next Review Date</th>
                  </tr>
                </thead>
                <tbody>
                  {freshnessEntries.map((item) => (
                    <tr key={item.path}>
                      <td className="font-semibold text-[#c2410c]">
                        <Link href={item.path} className="hover:underline">
                          {item.pageLabel}
                        </Link>
                      </td>
                      <td className="num-mono text-[#0f172a]">{item.academicSession}</td>
                      <td className="num-mono text-[#15803d]">{item.lastVerified}</td>
                      <td className="text-[#475569]">{item.officialSource}</td>
                      <td className="num-mono text-[#475569]">{item.nextReviewDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <footer className="flex flex-wrap gap-4 border-t border-[#e2e8f0] pt-4 text-xs font-medium">
          <Link href="/disclaimer/" className="text-[#c2410c] hover:underline">
            Admission &amp; Cutoff Disclaimer &rarr;
          </Link>
          <Link href="/privacy-policy/" className="text-[#c2410c] hover:underline">
            Privacy Policy &rarr;
          </Link>
          <Link href="/about/" className="text-[#c2410c] hover:underline">
            About Us &rarr;
          </Link>
          <Link href="/colleges-odisha/" className="text-[#c2410c] hover:underline">
            Browse Verified Odisha Colleges &rarr;
          </Link>
        </footer>
      </article>
    </div>
  );
}
