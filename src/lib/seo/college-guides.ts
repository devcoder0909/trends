import type { CollegeRecord } from '@/lib/data/types';
import type { FlagshipHighlights, MasterCollegeRecord } from '@/lib/data/colleges';
import { resolveExamHref } from '@/lib/exam-links';
import type { FaqItem } from '@/lib/schema/jsonld';

export type GuideSegment = string | { text: string; href: string; external?: boolean };

export interface CollegeGuideSection {
  heading: string;
  paragraphs: GuideSegment[][];
  bullets?: GuideSegment[][];
}

export interface CollegeEditorialGuide {
  title: string;
  quickAnswer: GuideSegment[];
  summaryTable: {
    caption: string;
    rows: Array<{ parameter: string; value: GuideSegment[] }>;
  };
  sections: CollegeGuideSection[];
  faqs: FaqItem[];
}

function l(text: string, href: string, external = false): GuideSegment {
  return { text, href, external };
}

export function getCollegeEditorialGuide(
  slug: string,
  ctx: {
    currentYear: number;
    academicSession: string;
    admissionYear: number;
    college?: CollegeRecord;
    master?: MasterCollegeRecord;
    seedHighlight?: string;
    stats?: FlagshipHighlights;
  },
): CollegeEditorialGuide | null {
  if (slug !== 'trident-academy') {
    if (!ctx.college) return null;
    const col = ctx.college;
    const m = ctx.master;
    const focusName = col.shortName || col.name;
    const hasRichDetails =
      col.rankings.length > 0 ||
      Boolean(m && (m.offeredCourses.length > 0 || m.placementsSummary || m.cutoffSnapshot)) ||
      col.highlights.length >= 2;
    if (!hasRichDetails) return null;

    const { academicSession, admissionYear } = ctx;
    const portalHost = col.officialWebsite ? col.officialWebsite.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '') : null;
    const affilName = col.affiliation[0]?.universityName || col.institutionType;
    const approvalsText = col.approvals.map((a) => a.body).join(', ') || 'Statutory regulatory bodies';
    const accText = col.accreditations.map((a) => `${a.body} ${a.gradeOrStatus}`).join(' · ');
    const nirfList = col.rankings
      .filter((r) => r.framework === 'NIRF')
      .map((r) => `${r.category} ${r.rank ? `#${r.rank}` : `(${r.rankBand})`} (${r.year})`);
    const ps = m?.placementsSummary;
    const pkgSummary = [
      ps?.median_package_lpa ? `Median ${ps.median_package_lpa}` : null,
      ps?.average_package_lpa ? `Avg ${ps.average_package_lpa}` : null,
      ps?.highest_package_lpa ? `Highest ${ps.highest_package_lpa}` : null,
      ps?.internship_stipend ? `Stipend ${ps.internship_stipend}` : null,
    ]
      .filter(Boolean)
      .join(' · ');
    const recruiterText = ps?.top_recruiters?.length ? ps.top_recruiters.slice(0, 6).join(', ') : null;
    const examsList = m?.entranceExams?.length ? m.entranceExams : col.admission.acceptedExams.value ?? ['Merit'];
    const feeSummaryText =
      (m?.offeredCourses || [])
        .filter((oc) => oc.totalFeesInr)
        .slice(0, 3)
        .map((oc) => `${oc.course} (${oc.totalFeesInr})`)
        .join('; ') ||
      col.fees.feeNotes ||
      ctx.stats?.feeSummary ||
      'Published in official institutional fee circular';

    const examSegments: GuideSegment[] = [];
    examsList.slice(0, 4).forEach((ex, idx) => {
      if (idx > 0) examSegments.push(', ');
      const href = resolveExamHref(ex);
      examSegments.push(href ? l(ex, href) : ex);
    });

    const addressFull = [col.address, col.pincode ? `PIN ${col.pincode}` : null].filter(Boolean).join(' — ');
    const cityDistrictLabel =
      col.district && col.district.toLowerCase() !== col.cityName.toLowerCase()
        ? `${col.cityName}, ${col.district}`
        : col.cityName;
    const topCoursesPreview = (m?.offeredCourses?.length ? m.offeredCourses.map((c) => c.course) : col.courses.map((c) => c.courseName)).slice(0, 5).join(', ');
    const cityDirectoryHref = ['bhubaneswar', 'cuttack', 'rourkela', 'sambalpur', 'berhampur', 'balasore', 'puri'].includes(col.city)
      ? `/colleges-${col.city}/`
      : '/colleges-odisha/';

    return {
      title: `${focusName} (${academicSession}) Complete Guide: Governance, Fees, Cutoffs & Placements`,
      quickAnswer: [
        `${col.name}${col.establishedYear ? ` (est. ${col.establishedYear})` : ''} in ${col.cityName}, Odisha is a ${col.ownership.toLowerCase()} ${col.institutionType.toLowerCase()} `,
        nirfList.length > 0 ? `recognized with ${nirfList.slice(0, 2).join(', ')} ` : '',
        accText ? `and ${accText}. ` : '. ',
        `Admissions run via `,
        ...(examSegments.length > 0 ? examSegments : ['merit counselling']),
        col.officialWebsite ? ` with verified academic notices on ` : '.',
        ...(col.officialWebsite && portalHost ? [l(portalHost, col.officialWebsite, true), '.'] : []),
      ],
      summaryTable: {
        caption: `${focusName} Verified Campus & Academic Snapshot (${academicSession})`,
        rows: [
          {
            parameter: 'Campus Address & PIN',
            value: [addressFull || `${cityDistrictLabel}, Odisha`],
          },
          {
            parameter: 'Governance & Affiliation',
            value: [`${col.ownership} (${col.institutionType}) · ${affilName}`],
          },
          {
            parameter: 'Approvals & Accreditation',
            value: [[approvalsText, accText].filter(Boolean).join(' · ')],
          },
          ...(nirfList.length > 0
            ? [{ parameter: 'NIRF Rankings', value: [nirfList.slice(0, 4).join(' · ')] }]
            : []),
          {
            parameter: 'Major Programs & Tuition',
            value: [feeSummaryText],
          },
          ...(pkgSummary || recruiterText
            ? [
                {
                  parameter: 'Placements & Recruiters',
                  value: [[pkgSummary, recruiterText ? `Top Recruiters: ${recruiterText}` : null].filter(Boolean).join(' | ')],
                },
              ]
            : []),
          {
            parameter: 'Exams, Intake & Cutoff Basis',
            value: [
              ...examSegments,
              m?.seatIntakeSnapshot ? ` · Intake: ${m.seatIntakeSnapshot}` : '',
              m?.cutoffSnapshot ? ` · Cutoff: ${m.cutoffSnapshot}` : '',
            ],
          },
          ...(col.officialWebsite && portalHost
            ? [{ parameter: 'Official Portal', value: [l(portalHost, col.officialWebsite, true)] }]
            : []),
        ],
      },
      sections: [
        {
          heading: `Governance, Affiliation & Academic Standing`,
          paragraphs: [
            [
              `${col.name} operates as a ${col.ownership.toLowerCase()} ${col.institutionType.toLowerCase()} located in ${cityDistrictLabel}, Odisha. Its statutory affiliation runs under ${affilName} with regulatory approvals from ${approvalsText}.`,
            ],
            [
              nirfList.length > 0
                ? `In national quality evaluations, ${focusName} holds ${nirfList.join(', ')}${accText ? ` alongside ${accText}` : ''}. Students evaluating peer institutions can also browse `
                : `Within Odisha's higher education landscape, applicants frequently compare ${focusName} alongside peer campuses on `,
              l(`${col.cityName} Colleges Directory`, cityDirectoryHref),
              '.',
            ],
          ],
          bullets: col.highlights.slice(0, 4).map((hl) => [hl]),
        },
        {
          heading: `Programs, Fee Structure & Scholarship Options (${academicSession})`,
          paragraphs: [
            [
              `${focusName} delivers verified instruction across ${topCoursesPreview}. Reported fee details cover: ${feeSummaryText}.`,
            ],
            [
              col.fees.feeNotes
                ? `${col.fees.feeNotes} Eligible students can reduce net academic expenses via `
                : `Candidates should check current semester, exam, and hostel charges directly on the institutional portal, and evaluate state/central aid via `,
              l('OSSP Odisha Scholarships', '/ossp-odisha-scholarship-portal/'),
              ' and ',
              l('National Scholarship Portal (NSP)', '/national-scholarship-portal/'),
              '.',
            ],
          ],
        },
        {
          heading: `Placements, Recruiters & Career Outcomes`,
          paragraphs: [
            [
              pkgSummary
                ? `Disclosed placement metrics for ${focusName} indicate ${pkgSummary}.${recruiterText ? ` Notable campus recruiters include ${recruiterText}.` : ''}`
                : `Official placement outcomes and higher-studies progression for ${focusName} are published through the annual Career Development / NIRF Data Submitted disclosures.`,
            ],
            [
              `Verify branch-wise placement percentages, internship stipends, and official recruiter participation on NIRF and institutional placement disclosures before finalizing admission preferences.`,
            ],
          ],
        },
        {
          heading: `Admission Process, Seat Intake & Campus Location`,
          paragraphs: [
            [
              `Admissions to ${focusName} for ${admissionYear} run primarily through ${m?.admissionChannel || col.admission.admissionAuthority.value || 'centralized counselling and merit selection'} accepting `,
              ...(examSegments.length > 0 ? examSegments : ['merit qualifying scores']),
              '.',
            ],
            [
              m?.cutoffSnapshot ? `Admission cutoff benchmark: ${m.cutoffSnapshot} ` : '',
              m?.seatIntakeSnapshot ? `Sanctioned seat snapshot: ${m.seatIntakeSnapshot} ` : '',
              `Campus location: ${addressFull || `${col.cityName}, Odisha`}.`,
            ].filter(Boolean) as GuideSegment[],
          ],
        },
      ],
      faqs: [
        {
          question: `What are the courses and total fees at ${focusName} (${academicSession})?`,
          answer: `${focusName} offers ${topCoursesPreview}. Verified fee summary: ${feeSummaryText}.${col.officialWebsite ? ` Confirm updated semester and hostel schedules on ${col.officialWebsite}.` : ''}`,
        },
        {
          question: `Which entrance exams are accepted for ${focusName} admission (${admissionYear})?`,
          answer: `${col.name} admits candidates via ${examsList.join(', ')}${m?.admissionChannel ? ` through ${m.admissionChannel}` : ''}.${m?.cutoffSnapshot ? ` Reference cutoff note: ${m.cutoffSnapshot}` : ''}`,
        },
        {
          question: `What is the NIRF ranking, NAAC grade, and placement record of ${focusName}?`,
          answer: `${nirfList.length > 0 ? `${focusName} holds ${nirfList.join(', ')}.` : `${focusName} holds statutory approval under ${approvalsText}.`}${accText ? ` Accreditation: ${accText}.` : ''} ${pkgSummary ? `Reported placement figures: ${pkgSummary}.` : 'Placement data follows official institutional and NIRF disclosures.'}`,
        },
        {
          question: `Where is ${focusName} located and how is it affiliated?`,
          answer: `${col.name} is located at ${addressFull || `${col.cityName}, Odisha`}. It is a ${col.ownership} ${col.institutionType} affiliated/governed under ${affilName}.`,
        },
      ],
    };
  }

  const { academicSession, admissionYear } = ctx;

  return {
    title: `Why Choose Trident College Bhubaneswar (${academicSession}): Academics, Placement ROI & BPUT Guide`,
    quickAnswer: [
      `Trident Academy of Technology (TAT), Bhubaneswar stands out for `,
      `NAAC B+ and 6 NBA-accredited programs under `,
      l('BPUT Rourkela', 'https://www.bput.ac.in/', true),
      ` and AICTE norms. Moreover, verified B.Tech total tuition (~₹3.40L–₹4.00L) against a ₹4.50 LPA NIRF 2025 UG median salary delivers steady ROI compared with higher-fee deemed universities in `,
      l('Engineering Colleges in Bhubaneswar', '/engineering/bhubaneswar/'),
      `.`,
    ],
    summaryTable: {
      caption: `Trident College Bhubaneswar (${academicSession}) Verified Profile Snapshot`,
      rows: [
        {
          parameter: 'Full Name & Location',
          value: ['Trident Academy of Technology (TAT), Patia / Chandaka Institutional Corridor, Bhubaneswar'],
        },
        {
          parameter: 'Governance & Approval',
          value: ['Affiliated to ', l('BPUT Odisha', 'https://www.bput.ac.in/', true), '; AICTE-approved Private Engineering College'],
        },
        {
          parameter: 'Accreditation Benchmarks',
          value: ['NAAC Grade B+ · 6 NBA-accredited undergraduate engineering programs'],
        },
        {
          parameter: 'B.Tech Total Fee Range',
          value: ['~₹3.40L – ₹4.00L total tuition (subject to statutory BPUT / Odisha fee notifications)'],
        },
        {
          parameter: 'Verified Salary Benchmark',
          value: ['₹4.50 LPA NIRF 2025 UG median salary (college highlights also note ₹6.15L–₹6.20L selective bands)'],
        },
        {
          parameter: 'Accepted Entrance Channels',
          value: [l(`JEE Main ${admissionYear}`, `/exams/jee-main-${admissionYear}/`), ', ', l(`OJEE ${admissionYear}`, `/exams/ojee-${admissionYear}/`), ', and SAMS Odisha (Diploma)'],
        },
        {
          parameter: 'Official Admissions Portal',
          value: [l('tat.trident.ac.in', 'https://tat.trident.ac.in', true)],
        },
      ],
    },
    sections: [
      {
        heading: 'Academic Rigor and the BPUT Discipline Framework',
        paragraphs: [
          [
            `For Odisha engineering aspirants asking why choose Trident College Bhubaneswar, academic structure provides the clearest answer. Trident Academy of Technology operates under `,
            l('BPUT Odisha', 'https://www.bput.ac.in/', true),
            ` and holds full AICTE approval, so employers and overseas universities easily verify your degree credentials.`,
          ],
          [
            `Furthermore, the administration enforces strict daily attendance and continuous internal assessments. As a result, corporate recruiters consistently view TAT graduates as disciplined, dependable engineers ready for project deadlines.`,
          ],
        ],
        bullets: [
          [
            `Experienced Faculty Heads: Senior professors from IITs and NITs lead core departments, ensuring clear conceptual depth alongside semester exam prep.`,
          ],
          [
            `Hands-On Lab Execution: Students test circuits, software builds, and engineering models weekly in structured labs rather than relying on rote theory.`,
          ],
          [
            `Industry Certification Modules: In addition to the core syllabus, the college schedules practical workshops on AWS cloud basics, Python programming, and AutoCAD directly within regular semesters.`,
          ],
        ],
      },
      {
        heading: `Placement ROI and T&P Strategy at Trident College (${academicSession})`,
        paragraphs: [
          [
            `Strong fee-to-salary Return on Investment (ROI) drives most admissions at Trident Academy of Technology. Specifically, verified B.Tech total tuition stands near ₹3.40L–₹4.00L, keeping family debt dramatically lower than ₹14L–₹18L private deemed degrees.`,
          ],
          [
            `Meanwhile, Trident’s year-round Training and Placement (T&P) Cell runs "Day-Zero" bootcamps covering quantitative aptitude, logical reasoning, and Data Structures & Algorithms (DSA). Major IT recruiters such as TCS, Wipro, Infosys, Cognizant, and Capgemini visit campus regularly, anchoring the verified ₹4.50 LPA NIRF 2025 median benchmark while strong competitive coders target product-engineering offers.`,
          ],
        ],
      },
      {
        heading: 'Trident vs. Regional Bhubaneswar Competitors',
        paragraphs: [
          [
            `Bhubaneswar’s engineering belt along Patia, Chandaka, and Khandagiri gives students diverse options across tuition brackets. Therefore, you should benchmark Trident side by side with private university and autonomous peers before locking OJEE preferences.`,
          ],
          [
            `For example, compare Trident’s lower BPUT fee structure against `,
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ` (~₹9.81L), `,
            l('C.V. Raman Global University', '/colleges/cv-raman-global/'),
            ` (NIRF Engg #95), `,
            l('GITA Autonomous College', '/colleges/gita-autonomous/'),
            `, and `,
            l('GIFT Autonomous', '/colleges/gift-autonomous/'),
            `. You can also review our full rankings on `,
            l('Top 10 Engineering Colleges in Bhubaneswar', '/engineering/bhubaneswar/'),
            ` and `,
            l('Best CSE Colleges in Bhubaneswar', '/top-cse-colleges-in-bhubaneswar/'),
            `.`,
          ],
        ],
      },
      {
        heading: `Admission Roadmap and Cutoff Strategy (${admissionYear})`,
        paragraphs: [
          [
            `Trident College fills B.Tech, M.Tech, MCA, and MBA seats strictly on merit via national and state counselling channels. Consequently, strategic choice-filling makes a major difference for high-demand Computer Science (CSE) and IT branches.`,
          ],
          [
            `First, national-quota candidates should target a strong percentile using our `,
            l(`JEE Main ${admissionYear} Guide`, `/exams/jee-main-${admissionYear}/`),
            `. Second, Odisha-domiciled students must register early for `,
            l(`OJEE ${admissionYear} Counselling`, `/exams/ojee-${admissionYear}/`),
            ` and review step-by-step choice locking on `,
            l('OJEE Seat Matrix & Cutoffs', '/ojee-counselling-odisha/'),
            `. Eligible families can also claim tuition fee waivers via `,
            l('OSSP Odisha Scholarships', '/ossp-odisha-scholarship-portal/'),
            `.`,
          ],
        ],
      },
      {
        heading: 'Campus Infrastructure & What Recruiters Actually Expect',
        paragraphs: [
          [
            `Located inside Bhubaneswar’s Chandaka–Infocity institutional corridor, Trident places students minutes away from major IT parks for semester internships. Moreover, campus infrastructure pairs dedicated Intel computing centers and IEEE-backed central libraries with CCTV-monitored, anti-ragging residential hostels.`,
          ],
          [
            `Finally, Odisha HR leaders highlight Trident graduates for high "trainability." However, recruiters strongly advise first-year entrants to go beyond BPUT notes: build public GitHub repositories, enter regional hackathons, and master React or Node.js before Semester 6 to compete for double-digit packages.`,
          ],
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Trident College Bhubaneswar good for Computer Science Engineering (CSE)?',
        answer:
          'Yes. CSE and IT represent the highest-demand branches at Trident Academy of Technology, supported by 6 NBA-accredited programs, year-round DSA/aptitude training, and proximity to Infocity IT recruiters such as TCS, Infosys, Wipro, and Cognizant.',
      },
      {
        question: 'Is Trident Academy of Technology a private or government college?',
        answer:
          'Trident Academy of Technology (TAT) is an AICTE-approved private unaided engineering college. However, it operates under the statutory affiliation, academic calendar, and examination framework of state-run BPUT Rourkela.',
      },
      {
        question: `What is the B.Tech fee structure and placement ROI at Trident College (${academicSession})?`,
        answer:
          'Verified B.Tech total tuition ranges around ₹3.40L to ₹4.00L depending on regulatory fee norms, while NIRF 2025 discloses a ₹4.50 LPA UG median salary. Eligible students can further reduce tuition through OJEE TFW waivers and OSSP Odisha scholarships.',
      },
      {
        question: 'Does Trident College accept direct admission without OJEE or JEE Main?',
        answer:
          'OJEE and JEE Main counselling fill the majority of merit seats. Meanwhile, Trident fills a regulated institutional or NRI quota percentage for applicants who satisfy minimum 10+2 Science aggregate criteria on tat.trident.ac.in.',
      },
      {
        question: 'How strict is Trident College Bhubaneswar regarding attendance and discipline?',
        answer:
          'Trident strictly enforces BPUT minimum attendance rules alongside regular internal tests and lab evaluations. Most IT recruiters cite this structured academic culture as a core reason they prioritize TAT graduates.',
      },
    ],
  };
}
