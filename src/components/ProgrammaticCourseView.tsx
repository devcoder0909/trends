import React from 'react';
import Link from 'next/link';
import type { ComputedCourseNavItem } from '@/lib/data/course-nav';
import type { CourseTabDefinition, EnrichedRankingCollege } from '@/lib/data/course-rankings';
import type { ProgrammaticCourseRouteData } from '@/lib/seo/programmatic-taxonomy';
import { getPresetForSlug } from '@/lib/data/stream-taxonomy';
import { slimRankingPayloadForPage } from '@/lib/data/course-rankings';
import { buildCanonical, SITE_NAME } from '@/lib/seo/meta';
import {
  CATEGORY_SEO_ARTICLES,
  type CategorySeoArticle as CategorySeoArticleType,
  type InlineSegment,
} from '@/lib/seo/category-articles';
import { buildCategoryQuickFactsRows } from '@/lib/data/quick-facts';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  buildSimpleItemListSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { getCircularUpdatesForPath } from '@/lib/seo/circular-updates';
import { CategorySeoArticle } from './CategorySeoArticle';
import { CollegeDirectory } from './CollegeDirectory';
import { OfficialCircularLog } from './OfficialCircularLog';
import { QuickFactsTable } from './QuickFactsTable';
import { JsonLd } from './JsonLd';
import { ArrowRightIcon, BookOpenIcon, GraduationCapIcon, MapPinIcon } from './Icons';

interface ProgrammaticCourseViewProps {
  data: ProgrammaticCourseRouteData;
  navItems: ComputedCourseNavItem[];
  allColleges: EnrichedRankingCollege[];
  courseRankings: Record<string, CourseTabDefinition>;
}

const DIRECTORY_HUB_BY_COURSE: Record<string, { href: string; label: string }> = {
  engineering: { href: '/engineering-colleges-odisha/', label: 'Ranked Engineering Directory' },
  btech: { href: '/btech-colleges-odisha/', label: 'B.Tech Rankings & OJEE Cutoff Hub' },
  mtech: { href: '/top-mtech-colleges-in-odisha/', label: 'Top M.Tech Campuses & GATE Guide' },
  polytechnic: { href: '/polytechnic-colleges-in-odisha/', label: 'Odisha Diploma & Polytechnic Directory' },
  mba: { href: '/mba-colleges-odisha/', label: 'Ranked MBA Directory & ROI' },
  bba: { href: '/top-bba-colleges-in-odisha/', label: 'Top BBA Campuses in Odisha' },
  mca: { href: '/mca-colleges-odisha/', label: 'MCA Colleges & OJEE MCA Guide' },
  bca: { href: '/bca-colleges-odisha/', label: 'BCA Admissions & Fee Comparison' },
  bsc: { href: '/bsc-colleges-odisha/', label: 'SAMS +3 B.Sc Admissions & Honours Guide' },
  msc: { href: '/science/', label: 'Science Universities & Research Hubs' },
  science: { href: '/bsc-colleges-odisha/', label: 'Undergraduate Science Honours Directory' },
};

function buildProgrammaticCourseArticle(
  data: ProgrammaticCourseRouteData,
  opts: { govtCount: number; pvtCount: number; academicSession: string; observedExams: string[] },
): CategorySeoArticleType {
  const cleanCourse = data.def.titleLabel;
  const scopeLabel = data.cityName ? `${data.cityName}, Odisha` : 'Odisha';
  const topInstitutes = data.matchingColleges.slice(0, 4);
  const topGovt = data.matchingColleges.filter(
    (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
  );
  const topPvt = data.matchingColleges.filter((c) => c.ownership === 'Private');
  const examsList =
    (data.courseMeta?.commonEntranceExams?.length
      ? data.courseMeta.commonEntranceExams
      : opts.observedExams
    ).slice(0, 4).join(', ') || 'centralized entrance & merit counselling';
  const directoryTwin = DIRECTORY_HUB_BY_COURSE[data.def.key];

  const instituteSegments: InlineSegment[] = [];
  topInstitutes.forEach((col, i) => {
    if (i > 0) instituteSegments.push(i === topInstitutes.length - 1 ? ', and ' : ', ');
    instituteSegments.push({ text: col.shortName || col.name, href: `/colleges/${col.slug}/` });
  });

  const cityHubSegments: InlineSegment[] = [];
  data.availableCities.slice(0, 4).forEach((ct, i) => {
    if (i > 0) cityHubSegments.push(', ');
    cityHubSegments.push({ text: `${ct.cityName} (${ct.count})`, href: ct.href });
  });

  const durationText = data.courseMeta?.typicalDurationYears
    ? `${data.courseMeta.typicalDurationYears}-year ${data.courseMeta.level.toLowerCase()}`
    : data.def.titleLabel;

  const eligibilityText =
    data.courseMeta?.typicalEligibility ||
    `Candidates applying for ${cleanCourse} must satisfy Class 12 / graduation minimum percentage thresholds set by AICTE, UGC, and statutory admission authorities.`;

  const pathwaysText =
    data.courseMeta?.careerPathways?.length
      ? data.courseMeta.careerPathways.join(', ')
      : `${cleanCourse} graduates pursue corporate roles, public-sector exams, and postgraduate specialization.`;

  if (data.cityName) {
    return {
      key: `${data.def.key}-${data.citySlug}`,
      title: `${cleanCourse} in ${scopeLabel} (${opts.academicSession}): Local Campuses, Fees & Admissions`,
      sections: [
        {
          heading: `Which verified ${cleanCourse} campuses operate in ${data.cityName}?`,
          paragraphs: [
            [
              `${data.cityName} hosts `,
              `${data.matchingColleges.length} verified ${cleanCourse} institution${data.matchingColleges.length === 1 ? '' : 's'} `,
              `(${opts.govtCount} Government/Government-Aided and ${opts.pvtCount} Private/Deemed). Leading campuses serving ${data.cityName} aspirants include `,
              ...instituteSegments,
              '.',
            ],
          ],
          bullets: [
            [
              `Public Sector Seats (${topGovt.length}): `,
              topGovt.length > 0
                ? topGovt
                    .slice(0, 3)
                    .map((g) => g.shortName)
                    .join(', ')
                : `Check neighbouring statewide government quota seats in the `,
              ...(topGovt.length === 0
                ? [
                    {
                      text: `All Odisha ${cleanCourse} list`,
                      href: `/${data.def.key}/`,
                    },
                    '.',
                  ]
                : ['.']),
            ],
            [
              `Private / Self-Financed Campuses (${topPvt.length}): `,
              topPvt.length > 0
                ? `${topPvt.slice(0, 3).map((p) => p.shortName).join(', ')} publish multi-year fee schedules, intake counts, and placement disclosures directly in the cards below.`
                : `No private ${cleanCourse} campus is verified separately inside ${data.cityName}; all verified seats operate under public/state governance.`,
            ],
          ],
        },
        {
          heading: `What exams & eligibility apply for ${cleanCourse} in ${data.cityName}?`,
          paragraphs: [
            [
              `Prospective students targeting ${cleanCourse} seats in ${data.cityName} apply through ${examsList}. ${eligibilityText}`,
            ],
          ],
          bullets: [
            [
              'Counselling & Merit Tracking: Monitor official portals such as ',
              { text: 'OJEE Counselling', href: '/ojee-counselling-odisha/' },
              ', ',
              { text: 'SAMS Odisha +3', href: '/sams-odisha-plus-3-admission/' },
              ', and ',
              { text: 'OSSP Odisha Scholarships', href: '/ossp-odisha-scholarship-portal/' },
              '.',
            ],
            [
              'Broader Geographic Comparison: Compare fee-to-package ROI against all Odisha cities in the ',
              { text: `${cleanCourse} Statewide Program Guide`, href: `/${data.def.key}/` },
              directoryTwin ? ' or ' : '.',
              ...(directoryTwin ? [{ text: directoryTwin.label, href: directoryTwin.href }, '.'] : []),
            ],
          ],
        },
        {
          heading: `What career roles and recruiters hire ${cleanCourse} graduates?`,
          paragraphs: [
            [
              `${cleanCourse} (${durationText}) graduates from ${data.cityName} campuses commonly progress into ${pathwaysText}. Verify NIRF median packages and internship stipends on individual college profiles before locking choice preferences.`,
            ],
          ],
        },
        {
          heading: `How does ${data.cityName} compare with other Odisha ${cleanCourse} hubs?`,
          paragraphs: [
            [
              `Alongside ${data.cityName}, verified ${cleanCourse} seats span multiple education hubs across the state, including `,
              ...(cityHubSegments.length > 0
                ? cityHubSegments
                : [{ text: `All Odisha ${cleanCourse} Colleges`, href: `/${data.def.key}/` }]),
              '. Evaluating tuition, hostel cost, and median salary across cities helps avoid overpaying for comparable placements.',
            ],
          ],
        },
      ],
    };
  }

  return {
    key: `programmatic-${data.def.key}`,
    title: `${cleanCourse} Program Curriculum, Eligibility & City Distribution (${opts.academicSession})`,
    sections: [
      {
        heading: `What is the course structure and eligibility for ${cleanCourse}?`,
        paragraphs: [
          [
            `${data.courseMeta?.overview || data.introParagraph} Across Odisha, `,
            `${data.matchingColleges.length} verified campuses (${opts.govtCount} Government/Government-Aided and ${opts.pvtCount} Private/Deemed) deliver structured ${durationText} instruction regulated by AICTE, UGC, or statutory technical/academic councils for the ${opts.academicSession} cycle.`,
          ],
          [
            `Rather than choosing purely by brand publicity, ${cleanCourse} applicants should examine total multi-year tuition fees alongside NAAC grades, NIRF placement participation, faculty ratios, and hostel affordability across both autonomous and affiliated university campuses.`,
          ],
        ],
        bullets: [
          [`Statutory Eligibility: ${eligibilityText}`],
          [
            `Accepted Entrance & Merit Channels: Prospective students qualify through ${examsList}, with final seat allotment governed by statutory reservation quotas, category certificates, and centralized merit counselling rounds.`,
          ],
        ],
      },
      {
        heading: `Which Odisha cities offer the largest ${cleanCourse} seat clusters?`,
        paragraphs: [
          [
            `Aspirants can compare campus concentration, industry exposure, and monthly living expenses across key regional hubs including `,
            ...(cityHubSegments.length > 0
              ? cityHubSegments
              : [{ text: 'Bhubaneswar', href: `/${data.def.key}/` }]),
            `. Leading verified institutes represented in this directory include `,
            ...instituteSegments,
            `. Using the city filter pills below lets you isolate government and private campuses inside any single district within seconds.`,
          ],
        ],
        bullets: [
          [
            `Public vs Private Tuition Balance: Government and state-aided ${cleanCourse} seats significantly reduce four-year capital outflow, while accredited autonomous private universities offer flexible electives and centralized placement drives.`,
          ],
          [
            'Scholarship & Tuition Waivers: Eligible students can reduce net academic fees via ',
            { text: 'OSSP Odisha Scholarships', href: '/ossp-odisha-scholarship-portal/' },
            ' and ',
            { text: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
            ', including Tuition Fee Waiver (TFW) and merit-cum-means grants where applicable.',
          ],
        ],
      },
      {
        heading: `What career pathways and salary progression follow ${cleanCourse}?`,
        paragraphs: [
          [
            `Graduates completing a ${durationText} specialization regularly target careers across ${pathwaysText}. Alongside entry-level campus recruitment, strong academic foundations open pathways to GATE, CAT, UPSC/OPSC examinations, and funded postgraduate research degrees.`,
          ],
          [
            `Use the Sort dropdown below to rank participating ${cleanCourse} institutes by Lowest Fees (High ROI), Highest Average Package, NIRF Standing, or Popularity & Merit Rank without signup walls.`,
          ],
        ],
      },
      {
        heading: `Where can I explore ranked ${cleanCourse} cutoffs and entrance calendars?`,
        paragraphs: [
          [
            `Pair this curriculum & campus finder with `,
            directoryTwin
              ? { text: directoryTwin.label, href: directoryTwin.href }
              : { text: 'All Odisha Colleges', href: '/colleges-odisha/' },
            `, check verified state application schedules on `,
            { text: 'OJEE Counselling', href: '/ojee-counselling-odisha/' },
            `, track national exam windows in the `,
            { text: 'All-India Entrance Exams Directory', href: '/exams/' },
            `, and test admission probabilities with `,
            { text: 'Counselling & Calculator Tools', href: '/tools/ojee-rank-college-predictor/' },
            '.',
          ],
        ],
      },
    ],
  };
}

export function ProgrammaticCourseView({
  data,
  navItems,
  allColleges,
  courseRankings,
}: ProgrammaticCourseViewProps) {
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical(data.pathname);
  const govtCount = data.matchingColleges.filter(
    (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
  ).length;
  const pvtCount = data.matchingColleges.length - govtCount;

  const scopeLabel = data.cityName ? `${data.cityName}, Odisha` : 'Odisha';
  const cleanCourse = data.def.titleLabel;

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges', url: buildCanonical('/colleges/') },
    ...(data.cityName
      ? [
          { name: `${cleanCourse} in Odisha`, url: buildCanonical(`/${data.def.key}/`) },
          { name: data.cityName, url: canonical },
        ]
      : [{ name: `${cleanCourse} in Odisha`, url: canonical }]),
  ];

  const observedExams = Array.from(new Set(data.matchingColleges.flatMap((c) => c.exams))).slice(0, 5);
  const dedicatedCityArticle = data.citySlug
    ? CATEGORY_SEO_ARTICLES[`${data.def.key}-colleges-in-${data.citySlug}`]
    : undefined;

  const faqs: FaqItem[] = dedicatedCityArticle?.faqs?.length
    ? dedicatedCityArticle.faqs
    : [
    {
      question: `How many verified ${cleanCourse} colleges are in ${scopeLabel}?`,
      answer: `This directory lists ${data.matchingColleges.length} verified ${cleanCourse} institutions in ${scopeLabel} (${govtCount} Government/Government-Aided and ${pvtCount} Private/Deemed).`,
    },
    ...(data.courseMeta?.typicalEligibility
      ? [
          {
            question: `What is the typical eligibility for ${cleanCourse} admissions (${academicSession})?`,
            answer: data.courseMeta.typicalEligibility,
          },
        ]
      : [
          {
            question: `What is the admission process for ${cleanCourse} in ${scopeLabel} (${academicSession})?`,
            answer: `Admissions across ${scopeLabel} ${cleanCourse} colleges follow statutory entrance exams and centralized state/institutional merit counselling (${observedExams.join(', ') || 'OJEE / SAMS Odisha'}).`,
          },
        ]),
    {
      question: `Which entrance exams are accepted for ${cleanCourse} in ${scopeLabel}?`,
      answer: `Accepted pathways include ${(data.courseMeta?.commonEntranceExams?.length ? data.courseMeta.commonEntranceExams : observedExams).join(', ') || 'institutional and state counselling'} depending on institutional category.`,
    },
  ];

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      data.h1,
      canonical,
      data.matchingColleges.slice(0, 30).map((c) => ({
        name: c.name,
        url: buildCanonical(`/colleges/${c.slug}/`),
      })),
    ),
    ...(data.courseMeta
      ? [
          buildCourseSchema(
            {
              slug: data.def.key,
              name: data.courseMeta.name,
              shortName: data.courseMeta.shortName,
              level: data.courseMeta.level === 'Postgraduate' ? 'Postgraduate' : 'Undergraduate',
              stream: data.courseMeta.stream,
              categorySlug: data.def.key,
              typicalDurationYears: data.courseMeta.typicalDurationYears ?? 3,
              overview: data.courseMeta.overview,
              typicalEligibility: data.courseMeta.typicalEligibility,
              commonEntranceExams: data.courseMeta.commonEntranceExams,
              careerPathways: data.courseMeta.careerPathways,
              published: true,
              lastUpdated: lastUpdatedDisplay,
            },
            canonical,
          ),
        ]
      : []),
    ...(faqs.length >= 2 ? [buildFaqSchema(faqs)] : []),
  ];

  const preset = getPresetForSlug(data.def.key, data.cityName ?? undefined);
  const scopedPayload = slimRankingPayloadForPage(allColleges, courseRankings, preset);
  const quickFactRows = buildCategoryQuickFactsRows(data.matchingColleges, courseRankings, {
    slugOrKey: data.def.key,
    defaultExams: data.courseMeta?.commonEntranceExams ?? observedExams,
  });

  return (
    <div className="space-y-5">
      <JsonLd schemas={schemas} />

      <CollegeDirectory
        colleges={scopedPayload.colleges}
        courseRankings={scopedPayload.courseRankings}
        totalDirectoryCount={scopedPayload.totalDirectoryCount}
        initialFilters={preset}
        initialH1={data.h1}
        initialSubtitle={data.introParagraph}
        initialExtendedSeoText={data.courseMeta?.overview}
        articleSlot={
          <CategorySeoArticle
            article={
              dedicatedCityArticle ??
              buildProgrammaticCourseArticle(data, {
                govtCount,
                pvtCount,
                academicSession,
                observedExams,
              })
            }
          />
        }
        quickFactsSlot={<QuickFactsTable sessionLabel={academicSession} rows={quickFactRows} />}
        breadcrumbs={breadcrumbs.map((b) => ({ name: b.name, href: new URL(b.url).pathname }))}
        lockCity={data.cityName ?? undefined}
        currentYear={currentYear}
        academicSession={academicSession}
        lastUpdatedDisplay={lastUpdatedDisplay}
      />

      <OfficialCircularLog
        heading="Official Counseling & Exam Circular Log"
        entries={getCircularUpdatesForPath(data.pathname)}
      />

      {data.courseMeta && (
        <section aria-label={`${cleanCourse} program overview`} className="card-editorial p-5">
          <h2 className="mb-3 text-base font-semibold text-[#0f172a]">
            {cleanCourse} Eligibility, Exams &amp; Career Pathways ({academicSession})
          </h2>
          <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-lg bg-[#f8fafc] p-3.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#64748b]">
                <GraduationCapIcon className="h-3.5 w-3.5 text-[#c2410c]" />
                <span>Degree Level &amp; Duration</span>
              </div>
              <div className="num-mono mt-1 font-semibold text-[#0f172a]">
                {data.courseMeta.level}
                {data.courseMeta.typicalDurationYears ? ` · ${data.courseMeta.typicalDurationYears} Years` : ''}
              </div>
            </div>
            <div className="rounded-lg bg-[#f8fafc] p-3.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#64748b]">
                <BookOpenIcon className="h-3.5 w-3.5 text-[#c2410c]" />
                <span>Accepted Entrance Exams</span>
              </div>
              <div className="mt-1 font-semibold text-[#0f172a]">
                {data.courseMeta.commonEntranceExams.join(', ')}
              </div>
            </div>
            <div className="rounded-lg bg-[#f8fafc] p-3.5">
              <div className="font-semibold text-[#64748b]">Career Pathways</div>
              <div className="mt-1 font-medium text-[#0f172a]">
                {data.courseMeta.careerPathways.slice(0, 3).join(', ')}
              </div>
            </div>
          </div>
        </section>
      )}

      {data.availableCities.length > 0 && (
        <section aria-label={`Browse ${cleanCourse} colleges by city`} className="card-editorial p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#0f172a]">
              <MapPinIcon className="h-4 w-4 text-[#c2410c]" />
              <span>Browse {cleanCourse} Colleges by Odisha City</span>
            </h2>
            {data.cityName && (
              <Link
                href={`/${data.def.key}/`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#c2410c] hover:underline"
              >
                <span>All Odisha {cleanCourse}</span>
                <ArrowRightIcon className="h-3 w-3" />
              </Link>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {data.availableCities.map((c) => {
              const isCurrent = data.citySlug === c.citySlug;
              return (
                <Link
                  key={c.citySlug}
                  href={c.href}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${
                    isCurrent
                      ? 'bg-[#0f172a] text-white'
                      : 'border border-[#e2e8f0] bg-white text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]'
                  }`}
                >
                  <span>{c.cityName}</span>
                  <span className={`num-mono text-[10px] ${isCurrent ? 'text-white/80' : 'text-[#64748b]'}`}>
                    {c.count}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {navItems.length > 0 && (
        <nav aria-label="Related course and stream directories" className="card-editorial p-4">
          <div className="mb-2 text-xs font-semibold text-[#64748b]">Related Stream &amp; Course Directories</div>
          <ul className="flex flex-wrap gap-2 text-xs">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={`inline-flex h-7 items-center gap-1 rounded-full px-3 font-semibold transition ${
                    item.isActive
                      ? 'bg-[#c2410c] text-white'
                      : 'border border-[#e2e8f0] bg-[#f8fafc] text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {faqs.length > 0 && (
        <section aria-label="Course Frequently Asked Questions" className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0f172a] sm:text-xl">
            {cleanCourse} Admissions FAQs ({currentYear})
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {faqs.map((faq) => (
              <div key={faq.question} className="card-editorial p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="text-xs text-[#64748b]">
        Updated {lastUpdatedDisplay} · Verified by{' '}
        <Link href="/about/#editorial-board" className="font-semibold text-[#0f172a] hover:text-[#c2410c] hover:underline">
          {SITE_NAME} Verification Desk
        </Link>{' '}
        ·{' '}
        <Link href="/colleges/odisha/" className="font-semibold text-[#c2410c] hover:underline">
          All Odisha Colleges Directory
        </Link>
      </div>
    </div>
  );
}
