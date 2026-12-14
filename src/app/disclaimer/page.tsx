import Link from 'next/link';
import type { Metadata } from 'next';
import { getTrustPageBySlug } from '@/lib/seo/expansion';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export async function generateMetadata(): Promise<Metadata> {
  const trustPage = await getTrustPageBySlug('disclaimer');
  return buildNextMetadata({
    titleCandidates: [
      trustPage?.titleTemplate ?? 'Disclaimer - Admission & Cutoff Information',
      'Disclaimer - Official Odisha Admission Notices',
    ],
    description:
      trustPage?.metaDescriptionTemplate ??
      'Important notice on verifying official OJEE, SAMS, JoSAA, NEET & CBSE notifications before final admission decisions.',
    descriptionExtension: 'Confirm official notices first.',
    pathname: '/disclaimer/',
    type: 'article',
  });
}

export default async function DisclaimerPage() {
  const { academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/disclaimer/');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Disclaimer', url: canonical },
  ];

  return (
    <div className="space-y-6">
      <JsonLd schemas={[buildBreadcrumbSchema(breadcrumbs)]} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <header className="space-y-2 border-b border-slate-100 pb-4">
          <div className="text-xs font-semibold text-slate-500">
            Session {academicSession} · Last Updated: {lastUpdatedDisplay}
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Disclaimer &amp; Official Notification Notice
          </h1>
          <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
            Odisha College Directory is an independent informational portal and is not affiliated with OJEE, SAMS
            Odisha, JoSAA, MCC, CBSE, CHSE Odisha, or BSE Odisha.
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Verify Final Notifications on Official Portals</h2>
          <p className="text-sm text-slate-600">
            Counselling schedules, round-wise opening/closing ranks, reservation rules, tuition fees, and scholarship
            amounts are subject to revision by statutory authorities and individual universities. Applicants must verify
            the latest brochures and allotment notices on official portals before paying fees or locking choices.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Calculators &amp; Planning Tools</h2>
          <p className="text-sm text-slate-600">
            Interactive tools (percentage calculators, OJEE/NEET/SAMS +3 checkers, and fee/scholarship estimators) are
            provided strictly for academic planning. Official mark sheets, merit ranks, and sanction orders issued by the
            respective examination boards and counselling bodies remain final and binding.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. No Paid Rankings or Endorsements</h2>
          <p className="text-sm text-slate-600">
            We do not accept payment to alter college listings, rankings, or verified data attributes. If you notice an
            outdated fee notice or affiliation change, please share the official institutional circular through our{' '}
            <Link href="/contact/" className="font-semibold text-blue-700 hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>

        <footer className="flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs font-semibold">
          <Link href="/editorial-policy-and-data-sources/" className="text-blue-700 hover:underline">
            &larr; Editorial Policy &amp; 10 Official Portals
          </Link>
          <Link href="/privacy-policy/" className="text-blue-700 hover:underline">
            Privacy Policy &rarr;
          </Link>
          <Link href="/about/" className="text-blue-700 hover:underline">
            About Us &rarr;
          </Link>
        </footer>
      </article>
    </div>
  );
}
