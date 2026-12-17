import Link from 'next/link';
import type { UnifiedCbsePage } from '@/lib/seo/cbse';
import type { UnifiedFlatPage } from '@/lib/seo/pillars';
import { buildCanonical, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSimpleItemListSchema,
} from '@/lib/schema/jsonld';
import { getBoardPillarRichContent } from '@/lib/seo/board-content';
import { CBSE_MICRO_FAQS } from '@/lib/seo/cbse-2027-data';
import { buildDeepPageFaqs } from '@/lib/seo/cbse-deep-guide';
import { CbseDeepGuideSections } from './CbseDeepGuideSections';
import { JsonLd } from './JsonLd';
import { Breadcrumbs } from './Breadcrumbs';
import { BoardLogo } from './BoardLogo';
import { BoardSeoSections } from './BoardSeoSections';
import { CbsePercentageCalculator } from './CbsePercentageCalculator';
import { CbseFaqAccordion } from './CbseFaqAccordion';
import {
  CbseAfter12thStrip,
  CbseDateSheetTables,
  CbseExamPatternTables,
  CbseSqpTables,
  CbseTimelineTable,
} from './CbseTables';

interface CbsePageViewProps {
  page: UnifiedCbsePage;
  allCbsePages: UnifiedCbsePage[];
  unifiedDirectoryPages: UnifiedFlatPage[];
}

export function CbsePageView({ page, allCbsePages, unifiedDirectoryPages }: CbsePageViewProps) {
  const { currentYear, academicSession, admissionYear, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(`/${page.slug}/`);
  const rich = getBoardPillarRichContent(page.slug, { currentYear, academicSession, admissionYear });

  const cbseByPath = new Map(allCbsePages.map((p) => [`/${p.slug}/`, p]));
  const dirByPath = new Map(unifiedDirectoryPages.map((p) => [`/${p.slug}/`, p]));

  const parentCrumb =
    page.slug === 'cbse-class-10' ||
    page.slug === 'cbse-class-12' ||
    page.slug === 'cbse-board-date-sheet-class-10-12' ||
    page.slug === 'cbse-practical-exam-admit-card' ||
    page.slug === 'cbse-sample-papers-class-10-12' ||
    page.slug === 'cbse-bhubaneswar-region-odisha' ||
    page.slug === 'cbse-10th-12th-percentage-calculator'
      ? null
      : page.classLevel === 'Class 10' || page.slug === 'courses-after-10th'
        ? { name: 'CBSE Class 10', url: buildCanonical('/cbse-class-10/') }
        : { name: 'CBSE Class 12', url: buildCanonical('/cbse-class-12/') };

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'CBSE Board', url: buildCanonical('/cbse-board/') },
    ...(parentCrumb ? [parentCrumb] : []),
    { name: page.label, url: canonical },
  ];

  const faqs = buildDeepPageFaqs(rich.faqs, page.slug, admissionYear, academicSession);

  const cbseByPathList = page.spokeLinks
    .map((p) => cbseByPath.get(p))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p) => p.slug !== page.slug);

  const funnelCards = page.internalCollegeFunnels.map((urlPath) => {
    const cbseTarget = cbseByPath.get(urlPath);
    if (cbseTarget) {
      return { href: urlPath, title: cbseTarget.label, meta: cbseTarget.badgeLabel };
    }
    const dirTarget = dirByPath.get(urlPath);
    if (dirTarget) {
      return { href: urlPath, title: dirTarget.label, meta: dirTarget.badgeLabel };
    }
    return {
      href: urlPath,
      title: urlPath.replace(/^\/|\/$/g, '').replace(/-/g, ' '),
      meta: 'Odisha Admission Hub',
    };
  });

  const listItems = [
    ...cbseByPathList.map((sp) => ({ name: sp.label, url: buildCanonical(`/${sp.slug}/`) })),
    ...funnelCards.map((fc) => ({ name: fc.title, url: buildCanonical(fc.href) })),
  ];

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(breadcrumbs),
    buildFaqSchema(faqs),
    buildArticleSchema({
      headline: page.h1,
      description: page.description,
      canonicalUrl: canonical,
      datePublished: '2026-12-14',
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [page.primaryKeyword, ...page.secondaryKeywords],
      aboutName: page.label,
    }),
  ];

  if (listItems.length > 0) {
    schemas.push(buildSimpleItemListSchema(`${page.label} Guides & Admission Pathways`, canonical, listItems));
  }

  const class10Subjects = allCbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 10');
  const class12Subjects = allCbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 12');
  const spokeCards = cbseByPathList;

  const isSciencePractical =
    page.slug.includes('physics') ||
    page.slug.includes('chemistry') ||
    page.slug.includes('biology') ||
    page.slug.includes('computer-science');

  const isDateSheetPage = page.slug === 'cbse-board-date-sheet-class-10-12';
  const isSqpPage = page.slug === 'cbse-sample-papers-class-10-12';
  const isTwoPhasePage = page.slug === 'cbse-class-10-two-phase-exam';
  const isPracticalPage = page.slug === 'cbse-practical-exam-admit-card';
  const showAfter12thStrip =
    page.classLevel !== 'Class 10' &&
    page.classLevel !== 'After Class 10';

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 font-semibold text-[#f35514]">
                {page.badgeLabel}
              </span>
              <span className="rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-1 font-semibold text-[#15803d]">
                {page.classLevel}
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
                Session {academicSession}
              </span>
            </div>

            <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
              {page.h1}
            </h1>
          </div>

          <BoardLogo id="cbse" name="CBSE" size="md" priority />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#f1f5f9] pt-3 text-xs text-[#475569]">
          <span>
            By{' '}
            <Link
              href="/editorial-policy-and-data-sources/"
              className="font-semibold text-[#0f172a] hover:text-[#f35514] hover:underline"
            >
              Editorial Desk
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Updated{' '}
            <time dateTime={lastUpdatedIso} className="num-mono font-semibold text-[#0f172a]">
              {lastUpdatedDisplay}
            </time>
          </span>
          <span aria-hidden="true">·</span>
          <Link href="/cbse-board/" className="font-semibold text-[#f35514] hover:underline">
            &larr; CBSE {admissionYear} Hub
          </Link>
        </div>

        <div className="mt-4 rounded-xl border border-[#ffcab8] bg-[#fff3ee]/70 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#f35514]">
            Direct Answer Summary
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#0f172a]">
            {page.description} For the {admissionYear} board cycle, CBSE released the official date sheet on November 6, 2026 at cbse.gov.in: regular practicals run January 1 – February 13, Class 10 Phase 1 runs February 16 – March 9 (optional Phase 2 in May), and Class 12 runs February 16 – April 9. Official {academicSession} syllabi and SQPs live on cbseacademic.nic.in.
          </p>
        </div>

        {page.subjectCodes.length > 0 && (
          <div className="chip-scroll mt-3.5 text-xs">
            <span className="shrink-0 font-medium text-[#475569]">Official CBSE Subject Codes:</span>
            {page.subjectCodes.map((code) => (
              <span
                key={code}
                className="num-mono shrink-0 rounded-full bg-[#f1f5f9] px-3 py-1 font-medium text-[#0f172a]"
              >
                Code {code}
              </span>
            ))}
          </div>
        )}
      </section>

      <BoardSeoSections
        rich={rich}
        topicKeywords={[page.primaryKeyword, ...page.secondaryKeywords]}
        childrenAfterOverview={
          <>
            {page.isCalculator && <CbsePercentageCalculator />}

            {isDateSheetPage && (
              <section aria-label={`CBSE Date Sheet ${admissionYear} Full Tables`} className="space-y-5">
                <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
                  Subject-Wise CBSE Date Sheet <span className="num-mono">{admissionYear}</span> (Class 10 &amp; Class 12)
                </h2>
                <CbseDateSheetTables year={admissionYear} showFullLink={false} />
                <div className="space-y-2.5 pt-2">
                  <h2 className="text-lg font-semibold tracking-[-0.3px] text-[#0f172a]">
                    Full Board Exam Timeline (<span className="num-mono">{admissionYear}</span>)
                  </h2>
                  <CbseTimelineTable year={admissionYear} />
                </div>
                <CbseFaqAccordion title="Date Sheet — Commonly Asked Questions" items={CBSE_MICRO_FAQS.dateSheet} />
              </section>
            )}

            {isSqpPage && (
              <section aria-label={`CBSE ${academicSession} SQP and Pattern Tables`} className="space-y-5">
                <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
                  Subject-Wise CBSE <span className="num-mono">{academicSession}</span> Sample Papers &amp; Marking Schemes
                </h2>
                <CbseSqpTables session={academicSession} />
                <div className="space-y-2.5 pt-2">
                  <h2 className="text-lg font-semibold tracking-[-0.3px] text-[#0f172a]">
                    <span className="num-mono">{admissionYear}</span> Question Paper Weightage (50/20/30 Split)
                  </h2>
                  <CbseExamPatternTables year={admissionYear} />
                </div>
                <CbseFaqAccordion title="Sample Papers (SQP) — Commonly Asked Questions" items={CBSE_MICRO_FAQS.samplePapers} />
              </section>
            )}

            {isTwoPhasePage && (
              <CbseFaqAccordion title="Two-Phase Exam — Quick Answers" items={CBSE_MICRO_FAQS.twoPhase} />
            )}

            {isPracticalPage && (
              <CbseFaqAccordion title="Practicals & Admit Card — Quick Answers" items={CBSE_MICRO_FAQS.admitCard} />
            )}

            {(page.keySubjects.length > 0 || page.keyStreams.length > 0) && (
              <section aria-label="Core CBSE subjects and streams" className="card-editorial p-6">
                <h2 className="mb-3 text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
                  {page.keySubjects.length > 0 ? 'Core CBSE Class 10 Subjects Covered' : 'CBSE Class 12 Academic Streams'}
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[...page.keySubjects, ...page.keyStreams].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-[#f1f5f9] bg-[#f8fafc] px-4 py-3 text-sm font-medium text-[#0f172a]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        }
      />

      <section aria-label="Official CBSE framework and sources" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="card-editorial p-6">
          <h2 className="text-base font-semibold tracking-[-0.01em] text-[#0f172a]">Official CBSE Academic &amp; Exam Portals</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {page.officialSources.map((src) => (
              <li key={src} className="flex items-center justify-between gap-2 border-b border-[#e2e8f0] pb-2 last:border-0">
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-[#f35514] hover:underline"
                >
                  {src} ↗
                </a>
                <span className="shrink-0 text-xs text-[#475569]">Official</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-editorial p-6">
          <h2 className="text-base font-semibold tracking-[-0.01em] text-[#0f172a]">Assessment Pattern &amp; Passing Norms</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#475569]">
            {page.kind === 'cbse-subject' ? (
              <>
                <li>
                  Standard Evaluation Split:{' '}
                  <strong className="font-semibold text-[#0f172a]">
                    {isSciencePractical ? '70 Marks Theory + 30 Marks Practical' : '80 Marks Theory + 20 Marks Internal Assessment'}
                  </strong>
                  .
                </li>
                <li>Passing Criteria: 33% aggregate/subject minimum as per CBSE Board norms (Class 12 requires separate pass in Theory &amp; Practical).</li>
                <li>Core Textbooks: Follow official NCERT textbooks alongside cbseacademic.nic.in Sample Question Papers (SQP).</li>
              </>
            ) : (
              <>
                <li>Board Exam Timings: 10:30 AM – 1:30 PM IST (15-min reading time from 10:15 AM).</li>
                <li>Passing Standard: Minimum 33% marks required across subjects under CBSE examination bye-laws.</li>
                <li>DigiLocker / Results Portal: Digital marksheets and migration certificates are issued via results.cbse.nic.in &amp; DigiLocker.</li>
              </>
            )}
          </ul>
        </div>
      </section>

      {funnelCards.length > 0 && (
        <section
          id="admission-pathways"
          aria-label="College admission and career pathways in Odisha"
          className="card-editorial scroll-mt-24 bg-[#f8fafc] p-6"
        >
          <h2 className="mb-1 text-lg font-semibold tracking-[-0.01em] text-[#0f172a]">
            Next Step: Admissions &amp; Top Colleges in Odisha (<span className="num-mono">{admissionYear}</span>)
          </h2>
          <p className="mb-4 text-sm text-[#475569]">
            Explore verified degree directories, SAMS +3 cutoffs, and entrance exam hubs matched to {page.label}.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {funnelCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="card-editorial-hover flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-[#0f172a] hover:text-[#f35514]"
              >
                <div>
                  <div>{card.title}</div>
                  <div className="text-xs font-normal text-[#475569]">{card.meta}</div>
                </div>
                <span aria-hidden="true" className="text-[#f35514]">&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {spokeCards.length > 0 && (
        <section aria-label="Related CBSE subject and preparation resources">
          <h2 className="mb-3 text-lg font-semibold tracking-[-0.01em] text-[#0f172a]">Related CBSE Guides &amp; Subject Pages</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {spokeCards.map((sp) => (
              <Link
                key={sp.slug}
                href={`/${sp.slug}/`}
                className="card-editorial-hover flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#f35514]"
              >
                <span>{sp.label}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(page.slug === 'cbse-class-10' || page.slug === 'cbse-class-10-syllabus') && (
        <section aria-label="Class 10 Subject Directories">
          <h2 className="mb-3 text-lg font-semibold tracking-[-0.01em] text-[#0f172a]">Class 10 Subject-Wise Syllabus &amp; SQP Pages</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
            {class10Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="card-editorial-hover p-4 text-sm font-semibold text-[#0f172a] hover:text-[#f35514]"
              >
                <div>{sub.label}</div>
                <div className="num-mono mt-1 text-xs font-normal text-[#475569]">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(page.slug === 'cbse-class-12' || page.slug === 'cbse-class-12-syllabus') && (
        <section aria-label="Class 12 Subject Directories">
          <h2 className="mb-3 text-lg font-semibold tracking-[-0.01em] text-[#0f172a]">Class 12 Subject-Wise Syllabus &amp; SQP Pages</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {class12Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="card-editorial-hover p-4 text-sm font-semibold text-[#0f172a] hover:text-[#f35514]"
              >
                <div>{sub.label}</div>
                <div className="num-mono mt-1 text-xs font-normal text-[#475569]">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Comprehensive CBSE Portals, NCERT/Reference Books, PYQs, DigiLocker & Schools Guide */}
      <CbseDeepGuideSections
        slug={page.slug}
        label={page.label}
        classLevel={page.classLevel}
        examYear={admissionYear}
        academicSession={academicSession}
      />

      <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Frequently Asked Questions (<span className="num-mono">{admissionYear}</span>)
        </h2>
        <CbseFaqAccordion items={faqs} compact={false} defaultOpenFirst />
      </section>

      {showAfter12thStrip && <CbseAfter12thStrip year={admissionYear} />}
    </div>
  );
}
