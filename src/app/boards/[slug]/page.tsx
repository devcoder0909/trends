import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DEDICATED_BOARD_PROFILES,
  getDedicatedBoardBySlug,
} from '@/lib/seo/india-boards';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { shouldNoindexForRecovery } from '@/lib/seo/recovery-pruning';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { ArrowRightIcon, ExternalLinkIcon } from '@/components/Icons';
import { BoardLogo } from '@/components/BoardLogo';

export const dynamicParams = false;

export function generateStaticParams() {
  return DEDICATED_BOARD_PROFILES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const board = getDedicatedBoardBySlug(slug);
  if (!board) return {};
  const pathname = `/boards/${board.slug}/`;
  return buildNextMetadata({
    titleCandidates: board.metaTitleCandidates,
    description: board.metaDescription,
    pathname,
    noindex: shouldNoindexForRecovery(pathname),
    type: 'article',
  });
}

export default async function BoardProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const board = getDedicatedBoardBySlug(slug);
  if (!board) notFound();

  const { academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(`/boards/${board.slug}/`);
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Boards Hub', url: buildCanonical('/boards/') },
    { name: board.shortName, url: canonical },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildArticleSchema({
      headline: board.h1,
      description: board.metaDescription,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [board.shortName, board.fullName, board.jurisdiction, board.classesLabel],
      aboutName: board.fullName,
    }),
    buildFaqSchema(board.faqs),
  ];

  const otherBoards = DEDICATED_BOARD_PROFILES.filter((b) => b.slug !== board.slug).slice(0, 6);

  return (
    <div className="space-y-6">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial space-y-3 p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#c2410c]">
                {board.category} Board
              </span>
              <span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
                {board.classesLabel}
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[#475569]">
                Session {academicSession} · Updated {lastUpdatedDisplay}
              </span>
            </div>

            <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
              {board.h1}
            </h1>
          </div>

          <BoardLogo id={board.slug} name={board.shortName} size="lg" priority />
        </div>
        <p className="max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{board.overview}</p>

        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={board.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#c2410c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
          >
            <span>Official Portal ({board.officialDomain})</span>
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
          {board.secondaryUrl && board.secondaryDomain && (
            <a
              href={board.secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]"
            >
              <span>{board.secondaryLabel || board.secondaryDomain}</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </section>

      <section aria-label={`${board.shortName} Quick Facts`} className="space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          {board.shortName} Overview &amp; Examination Structure
        </h2>
        <div className="table-shell">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-56">Particulars</th>
                <th>Verified Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">Full Board Name</td>
                <td className="text-[#475569]">{board.fullName}</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Jurisdiction</td>
                <td className="text-[#475569]">{board.jurisdiction}</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Classes Covered</td>
                <td className="text-[#475569]">{board.classesLabel}</td>
              </tr>
              {board.examSystem.map((row) => (
                <tr key={row.label}>
                  <td className="font-semibold text-[#0f172a]">{row.label}</td>
                  <td className="text-[#475569]">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="card-editorial p-5">
          <h2 className="text-base font-semibold text-[#0f172a]">Passing Criteria</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{board.passingCriteria}</p>
        </section>
        <section className="card-editorial p-5">
          <h2 className="text-base font-semibold text-[#0f172a]">Grading &amp; Division System</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{board.gradingSystem}</p>
        </section>
      </div>

      {(board.class10Details || board.class12Details) && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {board.class10Details && (
            <section className="card-editorial p-5">
              <h2 className="text-base font-semibold text-[#0f172a]">Class 10 Examination Details</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{board.class10Details}</p>
            </section>
          )}
          {board.class12Details && (
            <section className="card-editorial p-5">
              <h2 className="text-base font-semibold text-[#0f172a]">Class 12 Examination Details</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{board.class12Details}</p>
            </section>
          )}
        </div>
      )}

      <section aria-label={`Official Verification and Next Steps for ${board.shortName}`} className="card-editorial space-y-3 p-5">
        <h2 className="text-base font-semibold text-[#0f172a]">
          {board.shortName} Documentation, Improvement &amp; College Equivalence ({academicSession})
        </h2>
        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-56">Student Action / Rule</th>
                <th>Verified Guidance for {board.shortName} ({board.jurisdiction})</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">Official Circulars &amp; Date Sheet</td>
                <td className="text-[#475569]">Verify final timetables, subject codes, and model papers strictly on {board.officialDomain}{board.secondaryDomain ? ` and ${board.secondaryDomain}` : ''}.</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Digital Marksheets &amp; Migration</td>
                <td className="text-[#475569]">Following annual {board.classesLabel} result declarations, students should fetch verified passing certificates and marksheets via DigiLocker or their affiliated school login.</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Compartment / Supplementary Window</td>
                <td className="text-[#475569]">Candidates placed in compartment or seeking mark improvement can apply within the statutory window notified after main results on {board.officialDomain}.</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">National Entrance Equivalence</td>
                <td className="text-[#475569]">{board.shortName} {board.classesLabel} certificates satisfy national higher-education eligibility across JEE Main, NEET UG, CUET UG, OJEE, and central/state university admissions.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed text-[#475569]">
          Students planning undergraduate admissions after {board.shortName} {board.classesLabel} can convert scores with our{' '}
          <Link prefetch={false} href="/tools/board-percentage-calculator/" className="font-semibold text-[#c2410c] hover:underline">
            Board Percentage Calculator
          </Link>
          , track admission dates in the{' '}
          <Link prefetch={false} href="/exams/" className="font-semibold text-[#c2410c] hover:underline">
            All-India Entrance Exams Directory
          </Link>
          , verify funding via the{' '}
          <Link prefetch={false} href="/national-scholarship-portal/" className="font-semibold text-[#c2410c] hover:underline">
            National Scholarship Portal (NSP)
          </Link>
          , or explore institutions in the{' '}
          <Link prefetch={false} href="/colleges/" className="font-semibold text-[#c2410c] hover:underline">
            Colleges Directory
          </Link>
          .
        </p>
      </section>

      <section aria-label="Verified Resources" className="card-editorial p-5">
        <h2 className="text-base font-semibold text-[#0f172a]">Verified {board.shortName} Resources</h2>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {board.keyResources.map((res) =>
            res.external ? (
              <a
                key={res.href}
                href={res.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]"
              >
                <span>{res.label}</span>
                <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
              </a>
            ) : (
              <Link
                prefetch={false}
                key={res.href}
                href={res.href}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]"
              >
                <span>{res.label}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
              </Link>
            ),
          )}
        </div>
      </section>

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          {board.shortName} Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {board.faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-4">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Explore Other Indian Education Boards" className="card-editorial p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-[#0f172a]">Explore Other Indian Education Boards</h2>
          <Link prefetch={false} href="/boards/" className="text-xs font-semibold text-[#c2410c] hover:underline">
            All 28 States &amp; 8 UTs &rarr;
          </Link>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {otherBoards.map((ob) => (
            <Link
              prefetch={false}
              key={ob.slug}
              href={`/boards/${ob.slug}/`}
              className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]"
            >
              {ob.shortName}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
