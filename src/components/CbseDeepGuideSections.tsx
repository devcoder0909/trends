import Link from 'next/link';
import {
  CBSE_CLASS_10_SUBJECT_GUIDE,
  CBSE_CLASS_12_SUBJECT_GUIDE,
  CBSE_CLASS_9_TO_12_BOOKS,
  CBSE_DIGILOCKER_RESULT_STEPS,
  CBSE_OFFICIAL_PORTALS_TABLE,
  getDeepGuideInternalLinks,
} from '@/lib/seo/cbse-deep-guide';

interface CbseDeepGuideSectionsProps {
  slug: string;
  label: string;
  classLevel: string;
  examYear: number;
  academicSession: string;
  isMainHub?: boolean;
  compact?: boolean;
  onlyPortals?: boolean;
}

export function CbseDeepGuideSections({
  slug,
  label,
  classLevel,
  examYear,
  academicSession,
  isMainHub = false,
  compact = false,
  onlyPortals = false,
}: CbseDeepGuideSectionsProps) {
  const showClass10 = isMainHub || classLevel.includes('10') || classLevel === 'Class 10 & 12';
  const showClass12 = isMainHub || classLevel.includes('12') || classLevel === 'Class 10 & 12';
  const internalLinks = getDeepGuideInternalLinks(slug);

  if (!isMainHub && onlyPortals) {
    return (
      <section
        id="official-cbse-websites"
        aria-label={`Official CBSE Portals and Resources for ${label}`}
        className="card-editorial space-y-3 bg-[#f8fafc] p-5 sm:p-6 scroll-mt-36 md:scroll-mt-44"
      >
        <h2 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
          Official CBSE Portals &amp; Verified Resources (<span className="num-mono">{examYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {CBSE_OFFICIAL_PORTALS_TABLE.slice(0, 4).map((row) => (
            <a
              key={row.portal}
              href={row.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#e2e8f0] bg-white p-3 transition hover:border-[#ffcab8]"
            >
              <div className="text-xs font-semibold text-[#f35514]">{row.portal} ↗</div>
              <div className="mt-1 text-[11px] leading-snug text-[#475569]">{row.bestFor}</div>
            </a>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {internalLinks.slice(0, 5).map((lnk) => (
            <Link
              key={lnk.href}
              href={lnk.href}
              className="inline-flex min-h-[32px] items-center rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#f35514]"
            >
              {lnk.label} &rarr;
            </Link>
          ))}
        </div>
      </section>
    );
  }

  if (!isMainHub && compact) {
    const subjectRow =
      [...CBSE_CLASS_10_SUBJECT_GUIDE, ...CBSE_CLASS_12_SUBJECT_GUIDE].find(
        (r) =>
          slug.includes(r.subject.toLowerCase().split(/[\s/(]/)[0]) ||
          (slug.includes('social-science') && r.subject.includes('Social Science')) ||
          (slug.includes('computer-science') && r.subject.includes('English') === false && r.code.includes('028')) ||
          (slug.includes('accountancy') && r.subject.includes('Accountancy')),
      ) ?? null;

    return (
      <section
        aria-label={`${label} Official Books and Mock Strategy`}
        className="card-editorial space-y-3 bg-[#f8fafc] p-5 sm:p-6"
      >
        <h2 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
          {label}: NCERT Alignment, Sample Paper &amp; Official Portal Checklist
        </h2>
        {subjectRow && (
          <div className="grid grid-cols-1 gap-3 text-xs text-[#475569] sm:grid-cols-2">
            <div className="rounded-lg border border-[#e2e8f0] bg-white p-3.5">
              <div className="font-semibold text-[#0f172a]">Prescribed Books &amp; Question Banks</div>
              <p className="mt-1 leading-relaxed">{subjectRow.recommendedBooks}</p>
            </div>
            <div className="rounded-lg border border-[#e2e8f0] bg-white p-3.5">
              <div className="font-semibold text-[#0f172a]">Sample Paper (SQP) &amp; PYQ Strategy</div>
              <p className="mt-1 leading-relaxed">{subjectRow.pyqTip}</p>
            </div>
          </div>
        )}
        <div className="flex flex-wrap gap-2 pt-1 text-xs">
          <a
            href="https://cbseacademic.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[32px] items-center rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3 py-1 font-semibold text-[#f35514] hover:underline"
          >
            cbseacademic.nic.in SQPs ↗
          </a>
          <a
            href="https://www.cbse.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[32px] items-center rounded-full border border-[#e2e8f0] bg-white px-3 py-1 font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]"
          >
            cbse.gov.in Circulars ↗
          </a>
          {internalLinks.slice(0, 4).map((lnk) => (
            <Link
              key={lnk.href}
              href={lnk.href}
              className="inline-flex min-h-[32px] items-center rounded-full border border-[#e2e8f0] bg-white px-3 py-1 font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#f35514]"
            >
              {lnk.label} &rarr;
            </Link>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-7">
      {/* Official CBSE Websites Guide */}
      <section
        id="official-cbse-websites"
        aria-label="Official CBSE Websites Guide"
        className="space-y-3 scroll-mt-36 md:scroll-mt-44"
      >
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Official CBSE Websites Guide: cbse.gov.in, cbseacademic.nic.in &amp; Results Portals ({examYear})
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Students and parents searching for the <strong>CBSE official website</strong> often land on mirror sites or third-party PDFs. The Central Board of Secondary Education splits its notices, syllabus files, result scorecards, digital marksheets, and school affiliation checks across five dedicated government portals listed below.
        </p>
        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <caption className="sr-only">Official CBSE Government Portals and Their Exact Uses</caption>
            <thead>
              <tr>
                <th>Official Portal</th>
                <th>What It Publishes</th>
                <th>Best Used For</th>
              </tr>
            </thead>
            <tbody>
              {CBSE_OFFICIAL_PORTALS_TABLE.map((row) => (
                <tr key={row.portal}>
                  <td className="font-semibold text-[#0f172a]">
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#f35514] hover:underline"
                    >
                      {row.portal} ↗
                    </a>
                  </td>
                  <td className="text-[#475569]">{row.purpose}</td>
                  <td className="text-[#0f172a]">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-relaxed text-[#475569]">
          Tip: Always bookmark <strong>cbse.gov.in</strong> for the authentic <strong>CBSE board date sheet {examYear}</strong> and <strong>cbseacademic.nic.in</strong> for official curriculum updates and <strong>cbseacademic nic in class 10</strong> &amp; Class 12 sample papers.
        </p>
      </section>

      {/* Class 9, 10, 11 & 12 Syllabus, NCERT Books & Top Reference Books */}
      <section
        id="syllabus-ncert-books"
        aria-label={`CBSE Syllabus, NCERT Books and Reference Guides ${academicSession}`}
        className="space-y-4 scroll-mt-36 md:scroll-mt-44"
      >
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            CBSE Syllabus ({academicSession}), NCERT Books &amp; Top Reference Books (Classes 9 to 12)
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[#475569]">
            Whether you are preparing foundational concepts from the <strong>CBSE syllabus Class 9</strong> and <strong>Class 11 Physics syllabus</strong>, or targeting 95%+ in the <strong>CBSE board exam Class 10</strong> and <strong>CBSE board exams Class 12</strong>, NCERT remains the core textbook prescribed directly by CBSE. Pair NCERT chapters, in-text activities, and Exemplar problems with targeted reference books strictly for extra competency practice.
          </p>
        </div>

        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Key Subjects Covered</th>
                <th>Core NCERT Foundation</th>
                <th>Recommended Reference Books</th>
              </tr>
            </thead>
            <tbody>
              {CBSE_CLASS_9_TO_12_BOOKS.map((row) => (
                <tr key={row.className}>
                  <td className="font-semibold text-[#0f172a]">{row.className}</td>
                  <td className="text-[#475569]">{row.focusSubjects}</td>
                  <td className="text-[#475569]">{row.ncertResource}</td>
                  <td className="text-[#0f172a]">{row.referenceBooks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showClass10 && (
          <div className="space-y-2.5 pt-1">
            <h3 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a]">
              CBSE Class 10 Subject-Wise Breakdown, NCERT Solutions &amp; Reference Books ({examYear})
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Master the <strong>CBSE board syllabus Class 10</strong> with chapter-wise <strong>NCERT solutions for Class 10 Maths</strong> (<strong>10th CBSE Maths</strong> Standard &amp; Basic), Science activity diagrams, and structured practice sets from <strong>Oswaal books for Class 10</strong> and <strong>Educart Class 10</strong> question banks.
            </p>
            <div className="table-shell" data-hscroll="true">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Code</th>
                    <th>Syllabus &amp; NCERT Focus</th>
                    <th>Top Books &amp; Question Banks</th>
                    <th>PYQ Strategy</th>
                  </tr>
                </thead>
                <tbody>
                  {CBSE_CLASS_10_SUBJECT_GUIDE.map((row) => (
                    <tr key={row.subject}>
                      <td className="font-semibold text-[#0f172a]">{row.subject}</td>
                      <td className="num-mono whitespace-nowrap text-[#f35514]">{row.code}</td>
                      <td className="text-[#475569]">{row.ncertFocus}</td>
                      <td className="text-[#475569]">{row.recommendedBooks}</td>
                      <td className="text-[#475569]">{row.pyqTip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {showClass12 && (
          <div className="space-y-2.5 pt-1">
            <h3 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a]">
              CBSE Class 12 Subject-Wise Breakdown: Physics, Chemistry, Biology, Commerce &amp; Humanities ({examYear})
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Scoring well across <strong>Physics Class 12</strong>, <strong>Chemistry Class 12</strong>, <strong>Biology Class 12</strong>, <strong>Business Studies Class 12</strong>, <strong>Political Science Class 12</strong>, and <strong>English Class 12</strong> directly powers both board marks and competitive cutoffs (JEE Main, NEET-UG, CUET-UG). Build crisp revision decks such as <strong>Solutions Class 12 notes</strong> and <strong>Biology Class 12 notes</strong> directly from <strong>NCERT books Class 12</strong>, and use <strong>SL Arora Physics Class 12</strong> for extra numerical drills.
            </p>
            <div className="table-shell" data-hscroll="true">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Code</th>
                    <th>NCERT &amp; Weightage Focus</th>
                    <th>Recommended References</th>
                    <th>Exam-Day Tip</th>
                  </tr>
                </thead>
                <tbody>
                  {CBSE_CLASS_12_SUBJECT_GUIDE.map((row) => (
                    <tr key={row.subject}>
                      <td className="font-semibold text-[#0f172a]">{row.subject}</td>
                      <td className="num-mono whitespace-nowrap text-[#f35514]">{row.code}</td>
                      <td className="text-[#475569]">{row.ncertFocus}</td>
                      <td className="text-[#475569]">{row.recommendedBooks}</td>
                      <td className="text-[#475569]">{row.pyqTip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Sample Papers & 5-Year Previous Year Question Papers */}
      <section
        id="sample-papers-pyqs"
        aria-label={`CBSE Sample Papers and Previous Year Question Papers ${academicSession}`}
        className="card-editorial space-y-4 p-5 sm:p-6 scroll-mt-36 md:scroll-mt-44"
      >
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          How to Use CBSE {academicSession} Sample Papers (SQP) &amp; 5-Year Previous Year Question Papers
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Practicing official <strong>CBSE 10th class sample paper</strong> sets and Class 12 SQPs from{' '}
          <a
            href="https://cbseacademic.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#f35514] hover:underline"
          >
            cbseacademic.nic.in ↗
          </a>{' '}
          alongside <strong>CBSE previous year question papers Class 10</strong> and Class 12 turns syllabus knowledge into timed exam performance. Follow this 4-step mock-paper routine in December–January before theory papers begin on February 16, {examYear}:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
          <li>
            <strong className="text-[#0f172a]">Simulate Real Board Timing (10:15 AM – 1:30 PM):</strong> Practice every <strong>10th CBSE maths question paper</strong>, Science set, and Class 12 paper with 15 minutes of reading time followed by a strict 3-hour writing window to build hand stamina and eliminate last-section rushing.
          </li>
          <li>
            <strong className="text-[#0f172a]">Grade Using Official Marking Schemes (MS):</strong> CBSE awards stepwise marks for formulas, balanced equations, working notes, and labeled diagrams. Compare your rough answers against the official Marking Scheme PDF to see where easy 0.5-mark and 1-mark deductions happen.
          </li>
          <li>
            <strong className="text-[#0f172a]">Prioritize 50% Competency-Based Items:</strong> Track your accuracy separately on case-based, source-based, and assertion-reasoning sections across the <strong>10 class sample paper</strong> series, <strong>Oswaal sample paper Class 10</strong> sets, and <strong>Educart Class 10</strong> competency drills.
          </li>
          <li>
            <strong className="text-[#0f172a]">Maintain an Error Log for Repeated PYQ Themes:</strong> Across <strong>CBSE board previous year question papers Class 10</strong> and Class 12, high-weightage units (such as Calculus, Optics, Organic Chemistry, Genetics, Algebra, and Electricity) recur reliably every cycle — review your mistake sheet 48 hours before each paper.
          </li>
        </ul>
      </section>

      {/* Step-by-Step Result & DigiLocker Guide */}
      <section
        id="result-digilocker-guide"
        aria-label={`How to Check CBSE Result and DigiLocker ${examYear}`}
        className="space-y-3 scroll-mt-36 md:scroll-mt-44"
      >
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Step-by-Step Guide: Check CBSE Board Result ({examYear}) &amp; Download DigiLocker CBSE Marksheet
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Once the board declares the <strong>10 CBSE result date</strong> (expected April {examYear} for Class 10 Phase 1, June {examYear} for Phase 2) and <strong>12 CBSE result</strong> (expected May {examYear}), students can download both provisional scorecards from <strong>cbseresults.nic.in</strong> and legally valid digital certificates through <strong>DigiLocker CBSE</strong>. Keep your admit card roll number, school code, and Aadhaar-linked mobile number ready.
        </p>
        <div className="card-editorial p-5 sm:p-6">
          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#475569]">
            {CBSE_DIGILOCKER_RESULT_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <p className="text-xs leading-relaxed text-[#475569]">
          Looking up your <strong>10th class CBSE board result</strong> or <strong>Class 12 CBSE board result</strong> to calculate eligibility? Use our interactive{' '}
          <Link href="/cbse-10th-12th-percentage-calculator/" className="font-semibold text-[#f35514] hover:underline">
            CBSE Best-of-5 Percentage Calculator &rarr;
          </Link>
          {' '}to verify JoSAA 75% and NEET 50% PCB aggregates instantly.
        </p>
      </section>

      {/* Finding CBSE Schools Near Me + Internal Hub Cross-Links */}
      <section
        id="cbse-schools-guide"
        aria-label="Finding Verified CBSE Schools Near Me"
        className="card-editorial space-y-4 bg-[#f8fafc] p-5 sm:p-6 scroll-mt-36 md:scroll-mt-44"
      >
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          How to Find Verified CBSE Schools Near Me for Class 9–12 Admissions ({examYear})
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Parents searching for <strong>CBSE schools near me</strong> should verify active affiliation status before paying admission fees—especially when choosing Class 11 Science (PCM/PCB), Commerce, or Humanities streams. Visit the official{' '}
          <a
            href="https://saras.cbse.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#f35514] hover:underline"
          >
            CBSE SARAS Affiliation Directory (saras.cbse.gov.in) ↗
          </a>
          , filter by State (e.g., Odisha) and District (Bhubaneswar, Cuttack, Rourkela, Sambalpur, Berhampur), and confirm the school’s active affiliation number, validity period, and senior secondary stream approval. In Odisha, schools are overseen by the{' '}
          <Link href="/cbse-bhubaneswar-region-odisha/" className="font-semibold text-[#f35514] hover:underline">
            CBSE Regional Office, Bhubaneswar
          </Link>
          , and Class 10 pass-outs can also compare Junior Colleges via{' '}
          <Link href="/sams-odisha-plus-2-admission/" className="font-semibold text-[#f35514] hover:underline">
            SAMS Odisha +2 Admission
          </Link>
          .
        </p>

        <div className="border-t border-[#e2e8f0] pt-4">
          <h3 className="mb-2.5 text-sm font-semibold text-[#0f172a]">
            Continue Reading — Related CBSE {examYear} Guides &amp; National Exam Hubs
          </h3>
          <div className="flex flex-wrap gap-2">
            {internalLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="inline-flex min-h-[34px] items-center rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#f35514]"
              >
                {lnk.label} &rarr;
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#475569]">
            Conclusion: Whether you are checking <strong>{label}</strong>, planning your <strong>CBSE 10th date sheet</strong> revision, studying <strong>NCERT solutions for Class 10 Maths</strong> and Class 12 reference books, or tracking <strong>cbseresults.nic.in</strong> and <strong>DigiLocker CBSE</strong> downloads for {examYear} college admissions, bookmark this guide and verify every final notice directly on <strong>cbse.gov.in</strong> and <strong>cbseacademic.nic.in</strong>.
          </p>
        </div>
      </section>
    </div>
  );
}
