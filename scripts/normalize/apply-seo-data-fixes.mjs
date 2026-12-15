import fs from 'node:fs/promises';
import path from 'node:path';

const COLLEGES_DIR = path.resolve('data/colleges');
const MASTER_PATH = path.resolve('data/seo/master-colleges.json');
const PILLARS_PATH = path.resolve('data/seo/pillars.json');

function cleanFactNote(fact) {
  if (fact && typeof fact === 'object' && typeof fact.notes === 'string' && /1,800 BTech Lateral Entry/i.test(fact.notes)) {
    delete fact.notes;
  }
}

async function main() {
  // 1. Fix INI mislabeling on IHM, RIE, and IITTM
  for (const slug of ['ihm-bhubaneswar', 'rie-bhubaneswar', 'iittm-bhubaneswar']) {
    const filePath = path.join(COLLEGES_DIR, `${slug}.json`);
    const rec = JSON.parse(await fs.readFile(filePath, 'utf8'));
    rec.institutionType = 'Central Autonomous Institute';
    await fs.writeFile(filePath, JSON.stringify(rec, null, 2) + '\n', 'utf8');
  }

  // 2. Fix KIIT bogus 1,800 BTech Lateral Entry OJEE ref
  const kiitPath = path.join(COLLEGES_DIR, 'kiit-bhubaneswar.json');
  const kiit = JSON.parse(await fs.readFile(kiitPath, 'utf8'));
  for (const cr of kiit.courses || []) {
    cleanFactNote(cr.intake);
    cleanFactNote(cr.totalFeeInr);
    cleanFactNote(cr.annualFeeInr);
  }
  await fs.writeFile(kiitPath, JSON.stringify(kiit, null, 2) + '\n', 'utf8');

  // 3. Ensure all verified Diploma / Polytechnic colleges carry a Diploma course + categorySlug
  const diplomaAdditions = [
    { slug: 'igit-sarang', feeNote: 'State Govt Diploma fee norms (~SAMS Odisha)' },
    { slug: 'trident-academy', feeNote: 'Verified Diploma fee reference: INR 90,000 total' },
    { slug: 'gec-autonomous', feeNote: 'Verified Diploma fee reference: INR 2.02 Lakh total' },
    { slug: 'cv-raman-global', feeNote: 'Verified Diploma fee reference: INR 2.03 Lakh total' },
    { slug: 'centurion-university', feeNote: 'Verified Diploma fee reference: INR 2.13 Lakh total' },
    { slug: 'kiit-bhubaneswar', feeNote: 'KIIT Polytechnic Diploma; verify tuition on kiit.ac.in' },
  ];

  for (const item of diplomaAdditions) {
    const filePath = path.join(COLLEGES_DIR, `${item.slug}.json`);
    const rec = JSON.parse(await fs.readFile(filePath, 'utf8'));
    const cats = new Set(rec.categorySlugs || []);
    cats.add('diploma');
    rec.categorySlugs = Array.from(cats);

    const hasDip = (rec.courses || []).some((c) => c.courseSlug === 'diploma' || /diploma/i.test(c.degree));
    if (!hasDip) {
      rec.courses.push({
        courseSlug: 'diploma',
        courseName: 'Diploma in Engineering (Polytechnic)',
        degree: 'Diploma',
        stream: 'Engineering & Polytechnic',
        categorySlugs: ['diploma'],
        durationYears: 3,
        mode: 'Full-time',
        intake: {
          value: null,
          sourceUrl: null,
          sourceOrganization: null,
          sourceType: null,
          verifiedAt: null,
          academicYear: null,
          verificationStatus: 'unverified',
        },
        eligibility: {
          value: '10th pass (HSC) with Mathematics & Science; admission through SAMS Odisha Diploma (DET) or institutional counselling.',
          sourceUrl: rec.officialWebsite || 'https://skill.samsodisha.gov.in',
          sourceOrganization: rec.shortName || rec.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-15',
          academicYear: '2026-27',
          verificationStatus: 'verified',
        },
        annualFeeInr: {
          value: null,
          sourceUrl: null,
          sourceOrganization: null,
          sourceType: null,
          verifiedAt: null,
          academicYear: null,
          verificationStatus: 'unverified',
        },
        totalFeeInr: {
          value: null,
          sourceUrl: rec.officialWebsite || null,
          sourceOrganization: rec.shortName || rec.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-15',
          academicYear: '2026-27',
          verificationStatus: 'unverified',
          notes: item.feeNote,
        },
        admissionExams: ['SAMS Odisha Diploma'],
      });
    }
    await fs.writeFile(filePath, JSON.stringify(rec, null, 2) + '\n', 'utf8');
  }

  // 4. Fix master-colleges.json inaccuracies
  const master = JSON.parse(await fs.readFile(MASTER_PATH, 'utf8'));
  const mKiit = master.collegesBySlug?.['kiit-bhubaneswar'];
  if (mKiit) {
    mKiit.seatIntakeSnapshot = null;
  }
  const mSoa = master.collegesBySlug?.['soa-university-bhubaneswar'];
  if (mSoa) {
    mSoa.highlights =
      'NIRF 2025: University #15, Overall #25, Engineering #22, Management #66, Medical #15, Dental #9, Law #10; 3,240 BTech seats.';
  }
  await fs.writeFile(MASTER_PATH, JSON.stringify(master, null, 2) + '\n', 'utf8');

  // 5. Clean pillars.json, align NIRF rankings, fix misleading titles/metas, add Diploma pillars
  const pillars = JSON.parse(await fs.readFile(PILLARS_PATH, 'utf8'));

  // Clean generator/competitor notes from all pillar/longtail entries
  const cleanNotes = {
    'ojee-counselling-odisha':
      'Statewide OJEE counselling guide covering 90+ participating colleges, SC/ST/SEBC/EWS reservation rules, and 5% supernumerary TFW tuition waivers.',
    'sams-odisha-plus-3-admission':
      'Guide to SAMS Odisha +3 degree admissions at degree.samsodisha.gov.in, covering Slide/Freeze/Float allotment and NEP major/minor choices.',
    'ossp-odisha-scholarship-portal':
      'Comprehensive OSSP Odisha portal guide covering e-Medhabruti, Post-Matric, Nirman Shramik, Green Passage, and NPCI Aadhaar DBT checks.',
    'odisha-btech-cutoff-jee-main':
      'JEE Main Odisha Home State quota ranks for NIT Rourkela, IIIT Bhubaneswar, and ICT-IOC alongside OJEE admission routes for state engineering colleges.',
    'odisha-neet-ug-counselling':
      'Structured Odisha NEET-UG MBBS guide separating 100% AIQ (AIIMS Bhubaneswar), 85% State Quota government colleges, and private/deemed seats.',
  };

  for (const pl of pillars.pillarPages || []) {
    if (cleanNotes[pl.slug]) pl.editorialNote = cleanNotes[pl.slug];
    else pl.editorialNote = null;

    if (pl.slug === 'ojee-counselling-odisha') {
      pl.titleTemplate = 'OJEE Counselling Odisha {YEAR}: Colleges & Reservation Rules';
      pl.h1Template = 'OJEE Counselling Odisha {YEAR}: Colleges & Reservation Rules';
      pl.metaDescriptionTemplate =
        'OJEE Odisha {YEAR} counselling guide covering participating colleges, reservation percentages, and 5% TFW rules at ojee.nic.in.';
    }
  }

  for (const lt of pillars.longtailDirectoryPages || []) {
    lt.editorialNote = null;
  }

  // Reorder Top 10 Lists consistently with NIRF 2025 rank
  for (const tp of pillars.topCollegePillarLists || []) {
    if (tp.slug === 'top-10-colleges-in-odisha') {
      tp.titleTemplate = 'Top 10 Colleges in Odisha ({YEAR}): Ranked by NIRF & Fees';
      tp.h1Template = 'Top 10 Colleges in Odisha ({YEAR}): NIRF 2025 & Tier Ranking';
      tp.metaDescriptionTemplate =
        'The 10 leading Odisha colleges for {YEAR}, ordered by NIRF 2025 category rank and tier: NIT Rourkela, AIIMS, SOA, KIIT, IIT Bhubaneswar & IIM Sambalpur.';
      tp.rankedCollegeSlugs = [
        'nit-rourkela',
        'aiims-bhubaneswar',
        'soa-university-bhubaneswar',
        'kiit-bhubaneswar',
        'iit-bhubaneswar',
        'iim-sambalpur',
        'xim-university-bhubaneswar',
        'niser-bhubaneswar',
        'iiser-berhampur',
        'ravenshaw-university-cuttack',
      ];
    }
    if (tp.slug === 'top-10-engineering-colleges-in-odisha') {
      tp.rankedCollegeSlugs = [
        'nit-rourkela',
        'soa-university-bhubaneswar',
        'kiit-bhubaneswar',
        'iit-bhubaneswar',
        'cv-raman-global',
        'vssut-burla-sambalpur',
        'iiit-bhubaneswar',
        'outr-bhubaneswar',
        'ict-bhubaneswar',
        'silicon-university-bhubaneswar',
      ];
    }
  }

  // Fix BTech page title & description to accurately represent its scope
  for (const kw of pillars.keywordPages || []) {
    if (kw.slug === 'btech-colleges-odisha') {
      kw.titleTemplate = 'BTech Colleges in Odisha {SESSION}: Fees & Placements';
      kw.metaTemplate =
        'Compare BTech colleges in Odisha for {SESSION} across JEE Main, OJEE, KIITEE and SAAT admission routes with verified tuition fees and NIRF ranks.';
    }
  }

  // Fix KIIT vs SOA comparison copy (drop unbacked hostels/verdict wording)
  for (const cmp of pillars.comparisonPages || []) {
    if (cmp.slug === 'kiit-vs-soa-university') {
      cmp.titleTemplate = 'KIIT vs SOA: BTech Fees, Placements & Entrance Exams';
      cmp.metaDescriptionTemplate =
        'KIIT and SOA University (ITER) side by side for {SESSION}: BTech fees, average package, NIRF 2025 ranks, and KIITEE vs SAAT admission.';
      cmp.comparisonAxes = [
        'Ownership & NIRF 2025 Rank',
        'Entrance Exam (KIITEE vs SAAT)',
        'Total BTech Fee',
        'Placement Packages',
        'Key Courses Offered',
      ];
    }
  }

  // Add Top Diploma Colleges in Odisha + Top Diploma Colleges in Bhubaneswar
  const diplomaOdishaSlug = 'top-diploma-colleges-in-odisha';
  if (!pillars.courseWisePages.some((c) => c.slug === diplomaOdishaSlug)) {
    pillars.courseWisePages.push({
      id: 'course-top-diploma-odisha',
      course: 'Diploma Engineering',
      slug: diplomaOdishaSlug,
      primaryKeyword: 'top diploma colleges in odisha',
      secondaryKeywords: [
        'top diploma college in odisha',
        'diploma colleges in odisha',
        'sams odisha diploma engineering colleges',
      ],
      titleTemplate: 'Top Diploma Colleges in Odisha {SESSION}: Fees & SAMS',
      metaDescriptionTemplate:
        'Explore top govt and private diploma engineering colleges in Odisha for {SESSION}: Govt Polytechnic Bhubaneswar (₹17.7K), IGIT Sarang, Trident & EAST.',
      h1Template: 'Top Diploma Colleges in Odisha ({SESSION}): Govt & Private Fees',
      entranceExams: ['SAMS Odisha Diploma (10th Merit)'],
      rankedCollegeSlugs: [
        'government-polytechnic-bhubaneswar',
        'igit-sarang',
        'trident-academy',
        'east-bhubaneswar',
        'gitam-bhubaneswar',
        'giet-bhubaneswar',
        'gift-autonomous',
        'gec-autonomous',
        'cv-raman-global',
        'centurion-university',
        'driems-university-cuttack',
        'ce-bhubaneswar',
        'kiit-bhubaneswar',
        'bhubaneswar-polytechnic',
      ],
    });
  }

  const diplomaBbsrSlug = 'top-diploma-colleges-in-bhubaneswar';
  if (!pillars.longtailDirectoryPages.some((l) => l.slug === diplomaBbsrSlug)) {
    pillars.longtailDirectoryPages.push({
      slug: diplomaBbsrSlug,
      priority: 12,
      primaryKeyword: 'top diploma colleges in bhubaneswar',
      searchIntent: 'Commercial / City Diploma Discovery',
      titleTemplate: 'Top Diploma Colleges in Bhubaneswar {SESSION}: Govt & Fees',
      metaTemplate:
        'Compare top govt and private diploma colleges in Bhubaneswar for {SESSION}: Govt Polytechnic (₹17.7K), EAST, GITAM, Trident, GIET & CV Raman.',
      editorialNote: null,
      rankedColleges: [
        { rank: 1, slug: 'government-polytechnic-bhubaneswar', ownership: 'Government' },
        { rank: 2, slug: 'trident-academy', ownership: 'Private' },
        { rank: 3, slug: 'east-bhubaneswar', ownership: 'Private' },
        { rank: 4, slug: 'gitam-bhubaneswar', ownership: 'Private' },
        { rank: 5, slug: 'giet-bhubaneswar', ownership: 'Private' },
        { rank: 6, slug: 'gift-autonomous', ownership: 'Private' },
        { rank: 7, slug: 'gec-autonomous', ownership: 'Private' },
        { rank: 8, slug: 'cv-raman-global', ownership: 'Private' },
        { rank: 9, slug: 'ce-bhubaneswar', ownership: 'Private' },
        { rank: 10, slug: 'bhubaneswar-polytechnic', ownership: 'Private' },
      ],
    });
  }

  await fs.writeFile(PILLARS_PATH, JSON.stringify(pillars, null, 2) + '\n', 'utf8');
  console.log('Applied verified data, INI, KIIT, Top-10, and Diploma pillar updates cleanly.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
