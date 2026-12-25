import Link from 'next/link';
import type { Metadata } from 'next';
import { getTrustPageBySlug } from '@/lib/seo/expansion';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export async function generateMetadata(): Promise<Metadata> {
  const trustPage = await getTrustPageBySlug('privacy-policy');
  return buildNextMetadata({
    titleCandidates: [
      trustPage?.titleTemplate ?? 'Privacy Policy - India College & Exam Hub',
      'Privacy Policy - Local Storage & Data Practices',
    ],
    description:
      trustPage?.metaDescriptionTemplate ??
      'Privacy policy detailing local storage preferences, analytics, and data protection practices.',
    descriptionExtension: 'Shortlist and compare lists stay in browser storage.',
    pathname: '/privacy-policy/',
    noindex: true,
    type: 'article',
  });
}

export default async function PrivacyPolicyPage() {
  const { lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/privacy-policy/');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Privacy Policy', url: canonical },
  ];

  return (
    <div className="space-y-6">
      <JsonLd schemas={[buildBreadcrumbSchema(breadcrumbs)]} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-editorial space-y-5 p-6 sm:p-8">
        <header className="space-y-2 border-b border-[#e2e8f0] pb-4">
          <div className="num-mono text-xs font-medium text-[#475569]">Last Updated: {lastUpdatedDisplay}</div>
          <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">
            Privacy Policy
          </h1>
          <p className="max-w-3xl text-sm text-[#475569] sm:text-base">
            India College &amp; Exam Hub is designed as a lightweight, privacy-respecting informational resource with no
            user login walls or personal data harvesting.
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#0f172a]">1. Local Browser Storage (Shortlist &amp; Compare)</h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            When you shortlist colleges or add up to 3 institutions to the side-by-side comparison tray, those college
            identifiers are saved locally in your browser&apos;s <code>localStorage</code> (keys{' '}
            <code>odisha_college_shortlist_v1</code> and <code>odisha_college_compare_v1</code>). This data never
            leaves your device and can be cleared anytime via your browser settings or the Compare tray&apos;s clear
            control.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#0f172a]">2. Interactive Calculators &amp; Predictors</h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Board percentage calculations (BSE 10th / CHSE +2 / CBSE), OJEE rank filters, NEET quota checks, and fee
            calculators execute directly in your browser. Marks, ranks, and category selections you enter are not
            transmitted to or stored on any backend database.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#0f172a]">3. External Official Links &amp; Server Logs</h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Directory pages link to official government, counselling, and university portals (such as{' '}
            <code>ojee.nic.in</code>, <code>samsodisha.gov.in</code>, and <code>chseodisha.nic.in</code>). Once you
            navigate to an external portal, that institution&apos;s own privacy policy applies. Standard hosting access
            logs (such as IP-based security rate-limiting) may be retained temporarily by our infrastructure provider.
          </p>
        </section>

        <footer className="flex flex-wrap gap-4 border-t border-[#e2e8f0] pt-4 text-xs font-medium">
          <Link href="/editorial-policy-and-data-sources/" className="text-[#ff5522] hover:underline">
            &larr; Editorial Policy &amp; Official Data Sources
          </Link>
          <Link href="/disclaimer/" className="text-[#ff5522] hover:underline">
            Admission Disclaimer &rarr;
          </Link>
          <Link href="/contact/" className="text-[#ff5522] hover:underline">
            Contact Us &rarr;
          </Link>
        </footer>
      </article>
    </div>
  );
}
