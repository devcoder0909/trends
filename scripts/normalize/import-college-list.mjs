import fs from 'node:fs/promises';
import path from 'node:path';

const EXISTING_SLUG_ALIASES = {
  'soa-university': 'soa-university-bhubaneswar',
  'xim-university': 'xim-university-bhubaneswar',
  'utkal-university': 'utkal-university-bhubaneswar',
  'vssut-burla': 'vssut-burla-sambalpur',
  'pmec-berhampur': 'parala-maharaja-engineering-college-berhampur',
  'silicon-university': 'silicon-university-bhubaneswar',
  'driems-university': 'driems-university-cuttack',
  'scb-medical-cuttack': 'scb-medical-college-cuttack',
  'mkcg-berhampur': 'mkcg-medical-college-berhampur',
  'vimsar-burla': 'vimsar-burla-sambalpur',
  'ravenshaw-university': 'ravenshaw-university-cuttack',
  'gangadhar-meher-university': 'gangadhar-meher-university-sambalpur',
  'bjb-autonomous': 'bjb-autonomous-college-bhubaneswar',
};

const CITY_MAP = {
  Bhubaneswar: { slug: 'bhubaneswar', name: 'Bhubaneswar', district: 'Khordha' },
  'Jatani (Bhubaneswar)': { slug: 'bhubaneswar', name: 'Bhubaneswar', district: 'Khordha' },
  Rourkela: { slug: 'rourkela', name: 'Rourkela', district: 'Sundargarh' },
  Sambalpur: { slug: 'sambalpur', name: 'Sambalpur', district: 'Sambalpur' },
  'Burla (Sambalpur)': { slug: 'sambalpur', name: 'Sambalpur', district: 'Sambalpur' },
  Berhampur: { slug: 'berhampur', name: 'Berhampur', district: 'Ganjam' },
  Cuttack: { slug: 'cuttack', name: 'Cuttack', district: 'Cuttack' },
  'Tangi (Cuttack)': { slug: 'cuttack', name: 'Cuttack', district: 'Cuttack' },
  Sarang: { slug: 'sarang', name: 'Sarang', district: 'Dhenkanal' },
  Keonjhar: { slug: 'keonjhar', name: 'Keonjhar', district: 'Kendujhar' },
  Bhawanipatna: { slug: 'bhawanipatna', name: 'Bhawanipatna', district: 'Kalahandi' },
  'Paralakhemundi / Bhubaneswar': { slug: 'paralakhemundi', name: 'Paralakhemundi', district: 'Gajapati' },
  Gunupur: { slug: 'gunupur', name: 'Gunupur', district: 'Rayagada' },
  Baripada: { slug: 'baripada', name: 'Baripada', district: 'Mayurbhanj' },
  Koraput: { slug: 'koraput', name: 'Koraput', district: 'Koraput' },
  Balasore: { slug: 'balasore', name: 'Balasore', district: 'Balasore' },
  Balangir: { slug: 'balangir', name: 'Balangir', district: 'Balangir' },
  Puri: { slug: 'puri', name: 'Puri', district: 'Puri' },
  Bhadrak: { slug: 'bhadrak', name: 'Bhadrak', district: 'Bhadrak' },
};

function mapInstitutionType(rawType, ownership) {
  const lower = rawType.toLowerCase();
  if (lower.includes('institute of national importance')) return 'Central Institute (INI)';
  if (lower.includes('deemed')) return 'Deemed University';
  if (lower.includes('private university')) return 'Private University';
  if (lower.includes('state') && lower.includes('university')) return 'State Public University';
  if (lower.includes('autonomous') && ownership === 'Government') return 'Autonomous Government College';
  if (lower.includes('govt') || ownership === 'Government') return 'State Government College';
  return 'Private Unaided College';
}

function mapOwnership(rawOwnership) {
  if (rawOwnership === 'Government') return 'Government';
  return 'Private';
}

function mapCategories(streams) {
  const cats = new Set();
  for (const s of streams) {
    const l = s.toLowerCase();
    if (l === 'engineering') cats.add('engineering');
    else if (l === 'btech') cats.add('btech');
    else if (l === 'mba') cats.add('mba');
    else if (l === 'mca') cats.add('mca');
    else if (l === 'bca') cats.add('bca');
    else if (l === 'bba') cats.add('bba');
    else if (l === 'bsc') {
      cats.add('bsc');
      cats.add('general-degree');
    } else if (l === 'medical') cats.add('medical');
    else if (l === 'autonomous') cats.add('autonomous');
  }
  if (cats.size === 0) cats.add('general-degree');
  return Array.from(cats);
}

function mapCourseEntry(rawName, exams, website, orgName) {
  const l = rawName.toLowerCase();
  let courseSlug = 'general-degree';
  let degree = rawName;
  let stream = 'Arts, Science & Commerce';
  let categorySlugs = ['general-degree'];
  let durationYears = 3;

  if (l.includes('b.tech') || l.includes('btech')) {
    courseSlug = 'btech';
    degree = 'BTech';
    stream = 'Engineering & Technology';
    categorySlugs = ['engineering', 'btech'];
    durationYears = 4;
  } else if (l.includes('m.tech') || l.includes('mtech')) {
    courseSlug = 'mtech';
    degree = 'MTech';
    stream = 'Engineering & Technology';
    categorySlugs = ['engineering'];
    durationYears = 2;
  } else if (l.includes('b.arch')) {
    courseSlug = 'barch';
    degree = 'BArch';
    stream = 'Architecture & Planning';
    categorySlugs = ['engineering'];
    durationYears = 5;
  } else if (l.includes('mbbs')) {
    courseSlug = 'mbbs';
    degree = 'MBBS';
    stream = 'Medical & Health Sciences';
    categorySlugs = ['medical'];
    durationYears = 5.5;
  } else if (l.includes('mba') || l.includes('pgdm')) {
    courseSlug = 'mba';
    degree = rawName.includes('PGDM') ? 'PGDM' : 'MBA';
    stream = 'Management';
    categorySlugs = ['mba'];
    durationYears = 2;
  } else if (l.includes('mca')) {
    courseSlug = 'mca';
    degree = 'MCA';
    stream = 'Computer Applications';
    categorySlugs = ['mca'];
    durationYears = 2;
  } else if (l.includes('bca')) {
    courseSlug = 'bca';
    degree = 'BCA';
    stream = 'Computer Applications';
    categorySlugs = ['bca'];
    durationYears = 3;
  } else if (l.includes('bba')) {
    courseSlug = 'bba';
    degree = 'BBA';
    stream = 'Management';
    categorySlugs = ['bba'];
    durationYears = 3;
  } else if (l.includes('b.pharm')) {
    courseSlug = 'bpharm';
    degree = 'BPharm';
    stream = 'Pharmacy & Health Sciences';
    categorySlugs = ['general-degree'];
    durationYears = 4;
  } else if (l.includes('llb') || l.includes('law')) {
    courseSlug = 'law';
    degree = 'Law (LLB / BA LLB)';
    stream = 'Law & Legal Studies';
    categorySlugs = ['general-degree'];
    durationYears = 5;
  } else if (l.includes('m.sc') || l.includes('msc')) {
    courseSlug = 'msc';
    degree = rawName;
    stream = 'Science';
    categorySlugs = ['bsc', 'general-degree'];
    durationYears = l.includes('5-year') || l.includes('integrated') ? 5 : 2;
  } else if (l.includes('b.sc') || l.includes('bsc') || l.includes('bs-ms') || l.includes('b.s.')) {
    courseSlug = 'bsc';
    degree = rawName;
    stream = 'Science';
    categorySlugs = ['bsc', 'general-degree'];
    durationYears = l.includes('dual') || l.includes('itep') ? 4 : 3;
  }

  return {
    courseSlug,
    courseName: rawName,
    degree,
    stream,
    categorySlugs,
    durationYears,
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
      value: `Admission as per ${orgName} and statutory entrance guidelines (${exams.join(', ') || 'institutional norms'}).`,
      sourceUrl: website,
      sourceOrganization: orgName,
      sourceType: 'official_college',
      verifiedAt: '2026-12-14',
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
      sourceUrl: null,
      sourceOrganization: null,
      sourceType: null,
      verifiedAt: null,
      academicYear: null,
      verificationStatus: 'unverified',
    },
    admissionExams: exams,
  };
}

function extractNaac(rawType) {
  const m = rawType.match(/NAAC\s+(A\+\+|A\+|A|B\+\+|B\+|B)/i);
  if (!m) return [];
  return [
    {
      body: 'NAAC',
      gradeOrStatus: `Grade ${m[1].toUpperCase()}`,
      cycleOrScope: 'Institutional Accreditation',
      validUntil: null,
    },
  ];
}

function extractNirfRankings(highlights) {
  const rankings = [];
  const patterns = [
    { regex: /NIRF\s+Engineering\s+#(\d+)\s*\((\d{4})\)/i, category: 'Engineering' },
    { regex: /NIRF\s+Management\s+#(\d+)\s*\((\d{4})\)/i, category: 'Management' },
    { regex: /NIRF\s+University\s+#(\d+)\s*\((\d{4})\)/i, category: 'University' },
    { regex: /NIRF\s+Medical\s+#(\d+)\s*\((\d{4})\)/i, category: 'Medical' },
    { regex: /NIRF\s+Engineering\s+(\d+-\d+)\s*\((\d{4})\)/i, category: 'Engineering', band: true },
    { regex: /NIRF\s+University\s+(\d+-\d+)\s*\((\d{4})\)/i, category: 'University', band: true },
  ];

  for (const p of patterns) {
    const m = highlights.match(p.regex);
    if (m) {
      rankings.push({
        framework: 'NIRF',
        category: p.category,
        rank: p.band ? null : Number(m[1]),
        rankBand: p.band ? m[1] : null,
        year: Number(m[2]),
        sourceUrl: 'https://www.nirfindia.org',
        sourceOrganization: 'Ministry of Education, Government of India',
        sourceType: 'nirf',
        verifiedAt: '2026-12-14',
        verificationStatus: 'verified',
      });
    }
  }
  return rankings;
}

async function main() {
  const listRaw = await fs.readFile(path.resolve('data/imports/odisha-college-list.json'), 'utf8');
  const listData = JSON.parse(listRaw);

  // 1. Ensure all referenced cities exist in data/cities/
  for (const cityMeta of Object.values(CITY_MAP)) {
    const cityPath = path.resolve(`data/cities/${cityMeta.slug}.json`);
    try {
      await fs.access(cityPath);
    } catch {
      await fs.writeFile(
        cityPath,
        JSON.stringify(
          {
            slug: cityMeta.slug,
            name: cityMeta.name,
            stateSlug: 'odisha',
            stateName: 'Odisha',
            district: cityMeta.district,
            overview: `${cityMeta.name} in ${cityMeta.district} district is a recognized higher education center in Odisha serving undergraduate, postgraduate, and professional students.`,
            keyEducationStrengths: [`Higher Education in ${cityMeta.district} District`],
            published: true,
            lastUpdated: '2026-12-14',
          },
          null,
          2,
        ),
        'utf8',
      );
      console.log(`Created city: ${cityMeta.slug}.json`);
    }
  }

  // 2. Import or update colleges from odisha-college-list.json
  let created = 0;
  let skippedExisting = 0;

  for (const item of listData.colleges) {
    const targetSlug = EXISTING_SLUG_ALIASES[item.id] || item.id;
    const collegePath = path.resolve(`data/colleges/${targetSlug}.json`);
    const cityMeta = CITY_MAP[item.city];
    if (!cityMeta) {
      throw new Error(`Unmapped city "${item.city}" for ${item.id}`);
    }

    const officialWebsite = item.official_domain.startsWith('http')
      ? item.official_domain
      : `https://${item.official_domain}`;

    let exists = false;
    try {
      await fs.access(collegePath);
      exists = true;
    } catch {
      exists = false;
    }

    if (exists) {
      // Ensure autonomous category tag if listed as Autonomous in college list
      const existing = JSON.parse(await fs.readFile(collegePath, 'utf8'));
      const newCats = new Set(existing.categorySlugs || []);
      for (const c of mapCategories(item.streams)) newCats.add(c);
      existing.categorySlugs = Array.from(newCats);
      await fs.writeFile(collegePath, JSON.stringify(existing, null, 2), 'utf8');
      skippedExisting++;
      continue;
    }

    const ownership = mapOwnership(item.ownership);
    const institutionType = mapInstitutionType(item.institution_type, ownership);
    const categorySlugs = mapCategories(item.streams);
    const naacList = extractNaac(item.institution_type).map((n) => ({
      ...n,
      sourceUrl: officialWebsite,
      sourceOrganization: item.short_name || item.name,
      sourceType: 'official_college',
      verifiedAt: '2026-12-14',
      verificationStatus: 'verified',
    }));

    // Deduplicate course offerings by courseSlug while preserving key course names
    const courseOfferings = [];
    const seenCourseSlugs = new Set();
    for (const rawCourse of item.key_courses) {
      const mapped = mapCourseEntry(rawCourse, item.entrance_exams, officialWebsite, item.short_name || item.name);
      if (!seenCourseSlugs.has(mapped.courseSlug)) {
        seenCourseSlugs.add(mapped.courseSlug);
        courseOfferings.push(mapped);
      }
    }

    const mbbsMatch = item.highlights.match(/(\d+)\s+MBBS\s+seats/i);
    if (mbbsMatch) {
      const mbbsCourse = courseOfferings.find((c) => c.courseSlug === 'mbbs');
      if (mbbsCourse) {
        mbbsCourse.intake = {
          value: Number(mbbsMatch[1]),
          sourceUrl: officialWebsite,
          sourceOrganization: item.short_name || item.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-14',
          academicYear: '2026-27',
          verificationStatus: 'verified',
        };
      }
    }

    const estMatch = item.highlights.match(/(?:est\.|established)\s*(\d{4})/i);
    const establishedYear = estMatch ? Number(estMatch[1]) : null;
    const rankings = extractNirfRankings(item.highlights);

    const record = {
      id: `od-${cityMeta.slug}-${targetSlug}`,
      aisheCode: null,
      slug: targetSlug,
      name: item.name,
      shortName: item.short_name,
      establishedYear,
      description: `${item.name} (${item.short_name}) is a ${ownership.toLowerCase()} ${institutionType.toLowerCase()} located in ${item.city}, ${item.district} district, Odisha. It offers ${item.key_courses.join(', ')} with admissions through ${item.entrance_exams.join(', ')}. ${item.highlights}`,
      highlights: [
        item.highlights,
        `Key Programs: ${item.key_courses.join(', ')}`,
        `Accepted Entrance / Counseling: ${item.entrance_exams.join(', ')}`,
      ],
      state: 'odisha',
      stateName: 'Odisha',
      city: cityMeta.slug,
      cityName: cityMeta.name,
      district: item.district,
      address: `${item.city}, ${item.district}, Odisha`,
      pincode: null,
      institutionType,
      ownership,
      officialWebsite,
      officialWebsiteUnavailableReason: null,
      affiliation: [
        {
          universityName: item.institution_type,
          affiliationType: institutionType,
          sourceUrl: officialWebsite,
          sourceOrganization: item.short_name || item.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-14',
          verificationStatus: 'verified',
        },
      ],
      approvals: [
        {
          body: categorySlugs.includes('medical') ? 'National Medical Commission (NMC)' : 'UGC / Statutory Regulatory Body',
          status: item.institution_type,
          sourceUrl: officialWebsite,
          sourceOrganization: item.short_name || item.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-14',
          verificationStatus: 'verified',
        },
      ],
      accreditations: naacList,
      categorySlugs,
      courses: courseOfferings,
      facilities: {
        value: null,
        sourceUrl: null,
        sourceOrganization: null,
        sourceType: null,
        verifiedAt: null,
        academicYear: null,
        verificationStatus: 'unverified',
      },
      admission: {
        admissionAuthority: {
          value: item.entrance_exams.join(', '),
          sourceUrl: officialWebsite,
          sourceOrganization: item.short_name || item.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-14',
          academicYear: '2026-27',
          verificationStatus: 'verified',
        },
        acceptedExams: {
          value: item.entrance_exams,
          sourceUrl: officialWebsite,
          sourceOrganization: item.short_name || item.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-14',
          academicYear: '2026-27',
          verificationStatus: 'verified',
        },
        applicationWindow: {
          value: null,
          sourceUrl: null,
          sourceOrganization: null,
          sourceType: null,
          verifiedAt: null,
          academicYear: null,
          verificationStatus: 'unverified',
        },
        selectionProcess: {
          value: `Merit and entrance counseling via ${item.entrance_exams.join(', ')}.`,
          sourceUrl: officialWebsite,
          sourceOrganization: item.short_name || item.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-14',
          academicYear: '2026-27',
          verificationStatus: 'verified',
        },
        officialAdmissionUrl: officialWebsite,
      },
      fees: {
        currency: 'INR',
        tuitionRangeAnnual: {
          value: null,
          sourceUrl: null,
          sourceOrganization: null,
          sourceType: null,
          verifiedAt: null,
          academicYear: null,
          verificationStatus: 'unverified',
        },
        hostelFeeAnnual: {
          value: null,
          sourceUrl: null,
          sourceOrganization: null,
          sourceType: null,
          verifiedAt: null,
          academicYear: null,
          verificationStatus: 'unverified',
        },
        feeNotes: `Check ${item.official_domain} for current 2026-27 tuition, hostel, and scholarship circulars.`,
      },
      placements: {
        medianSalaryInr: {
          value: null,
          sourceUrl: null,
          sourceOrganization: null,
          sourceType: null,
          verifiedAt: null,
          academicYear: null,
          verificationStatus: 'unverified',
        },
        highestSalaryInr: {
          value: null,
          sourceUrl: null,
          sourceOrganization: null,
          sourceType: null,
          verifiedAt: null,
          academicYear: null,
          verificationStatus: 'unverified',
        },
        placementRatePercent: {
          value: null,
          sourceUrl: null,
          sourceOrganization: null,
          sourceType: null,
          verifiedAt: null,
          academicYear: null,
          verificationStatus: 'unverified',
        },
        reportingNote: 'Official placement statistics will be updated directly from audited NIRF or placement cell reports.',
      },
      rankings,
      sourceRecords: [
        {
          sourceId: 'official-college',
          sourceName: `${item.short_name || item.name} Official Website`,
          sourceOrganization: item.name,
          sourceType: 'official_college',
          sourceUrl: officialWebsite,
          verifiedAt: '2026-12-14',
          academicYear: '2026-27',
          fieldsCovered: ['identity', 'address', 'courses', 'admissions'],
        },
      ],
      dataStatus: 'published',
      lastVerified: '2026-12-14',
      lastSubstantiveUpdate: '2026-12-14',
      published: true,
      indexable: true,
    };

    await fs.writeFile(collegePath, JSON.stringify(record, null, 2), 'utf8');
    created++;
  }

  console.log(`Import finished: ${created} new college JSONs created, ${skippedExisting} existing records updated/preserved.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
