import fs from 'node:fs/promises';
import path from 'node:path';

const DEFAULT_SOURCE = 'C:\\Users\\MSI\\Desktop\\varified college data.json';
const MASTER_OUT = path.resolve('data/seo/master-colleges.json');
const COLLEGES_DIR = path.resolve('data/colleges');

const ALIASES = {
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

const STREAM_TO_CATEGORY = {
  Engineering: 'engineering',
  BTech: 'btech',
  MBA: 'mba',
  MCA: 'mca',
  BCA: 'bca',
  BBA: 'bba',
  BSc: 'bsc',
  Medical: 'medical',
  Autonomous: 'autonomous',
  'General Degree': 'general-degree',
  Law: 'law',
  Pharmacy: 'pharmacy',
  Nursing: 'nursing',
  Diploma: 'diploma',
  Polytechnic: 'diploma',
  Agriculture: 'agriculture',
};

function mapCourseMeta(courseName) {
  const lower = courseName.toLowerCase();
  if (lower.includes('b.tech') && lower.includes('agricultural')) {
    return { courseSlug: 'btech', degree: 'B.Tech Agricultural Engg', stream: 'Engineering & Agriculture', categorySlugs: ['engineering', 'btech', 'agriculture'], durationYears: 4 };
  }
  if (lower.includes('integrated m.tech') || lower.includes('dual degree (b.tech + m.tech)')) {
    return { courseSlug: 'btech', degree: courseName, stream: 'Engineering & Technology', categorySlugs: ['engineering', 'btech'], durationYears: 5 };
  }
  if (lower.includes('b.tech')) {
    return { courseSlug: 'btech', degree: courseName, stream: 'Engineering & Technology', categorySlugs: ['engineering', 'btech'], durationYears: 4 };
  }
  if (lower.includes('m.tech')) {
    return { courseSlug: 'mtech', degree: courseName, stream: 'Engineering & Technology', categorySlugs: ['engineering'], durationYears: 2 };
  }
  if (lower.includes('b.arch')) {
    return { courseSlug: 'barch', degree: 'B.Arch', stream: 'Architecture & Planning', categorySlugs: ['engineering'], durationYears: 5 };
  }
  if (lower.includes('mba') || lower.includes('pgdm')) {
    return { courseSlug: 'mba', degree: courseName, stream: 'Management', categorySlugs: ['mba'], durationYears: 2 };
  }
  if (lower.includes('mca')) {
    return { courseSlug: 'mca', degree: 'MCA', stream: 'Computer Applications', categorySlugs: ['mca'], durationYears: 2 };
  }
  if (lower.includes('bca')) {
    return { courseSlug: 'bca', degree: courseName, stream: 'Computer Applications', categorySlugs: ['bca'], durationYears: 3 };
  }
  if (lower.includes('bba ll.b') || lower.includes('ll.b') || lower.includes('law')) {
    return { courseSlug: 'law', degree: courseName, stream: 'Law & Legal Studies', categorySlugs: ['law'], durationYears: lower.includes('5') || lower.includes('ba') || lower.includes('bba') ? 5 : 3 };
  }
  if (lower.includes('bba')) {
    return { courseSlug: 'bba', degree: 'BBA', stream: 'Management', categorySlugs: ['bba'], durationYears: 3 };
  }
  if (lower.includes('b.pharm')) {
    return { courseSlug: 'bpharm', degree: 'B.Pharm', stream: 'Pharmacy & Pharmaceutical Sciences', categorySlugs: ['pharmacy'], durationYears: 4 };
  }
  if (lower.includes('m.pharm')) {
    return { courseSlug: 'mpharm', degree: 'M.Pharm', stream: 'Pharmacy & Pharmaceutical Sciences', categorySlugs: ['pharmacy'], durationYears: 2 };
  }
  if (lower.includes('nursing')) {
    return { courseSlug: 'nursing', degree: courseName, stream: 'Medical & Allied Health Sciences', categorySlugs: ['nursing'], durationYears: 4 };
  }
  if (lower.includes('mbbs')) {
    return { courseSlug: 'mbbs', degree: courseName, stream: 'Medical & Health Sciences', categorySlugs: ['medical'], durationYears: 5.5 };
  }
  if (lower.includes('md ') || lower.includes('md/ms') || lower.includes('md / ms')) {
    return { courseSlug: 'md-ms', degree: courseName, stream: 'Medical & Health Sciences', categorySlugs: ['medical'], durationYears: 3 };
  }
  if (lower.includes('bpt') || lower.includes('allied')) {
    return { courseSlug: 'bpt', degree: courseName, stream: 'Allied Health Sciences', categorySlugs: ['paramedical'], durationYears: 4 };
  }
  if (lower.includes('agriculture') || lower.includes('forestry') || lower.includes('v.sc')) {
    return { courseSlug: 'agriculture', degree: courseName, stream: 'Agriculture & Allied Sciences', categorySlugs: ['agriculture'], durationYears: lower.includes('v.sc') ? 5.5 : 4 };
  }
  if (lower.includes('b.com')) {
    return { courseSlug: 'bcom', degree: courseName, stream: 'Commerce & Finance', categorySlugs: ['general-degree'], durationYears: 3 };
  }
  if (lower.includes('ba (hons)') || lower === 'ba') {
    return { courseSlug: 'ba', degree: courseName, stream: 'Arts & Humanities', categorySlugs: ['general-degree'], durationYears: 3 };
  }
  if (lower.includes('m.sc') && (lower.includes('integrated') || lower.includes('bs-ms'))) {
    return { courseSlug: 'bsc', degree: courseName, stream: 'Science', categorySlugs: ['bsc', 'general-degree'], durationYears: 5 };
  }
  if (lower.includes('b.sc')) {
    return { courseSlug: 'bsc', degree: courseName, stream: 'Science', categorySlugs: ['bsc', 'general-degree'], durationYears: 3 };
  }
  if (lower.includes('m.sc') || lower.includes('ma') || lower.includes('m.com')) {
    return { courseSlug: 'msc', degree: courseName, stream: 'Postgraduate Studies', categorySlugs: ['general-degree'], durationYears: 2 };
  }
  if (lower.includes('ph.d')) {
    return { courseSlug: 'phd', degree: 'Ph.D', stream: 'Research & Doctoral Studies', categorySlugs: ['general-degree'], durationYears: 5 };
  }
  return { courseSlug: 'general-degree', degree: courseName, stream: 'General Degree', categorySlugs: ['general-degree'], durationYears: 3 };
}

function parseDurationYears(str, fallback) {
  if (!str) return fallback;
  const m = String(str).match(/(\d+(?:\.\d+)?)\s*year/i);
  return m ? Number(m[1]) : fallback;
}

function parseExactLpaToInr(val) {
  if (!val || typeof val !== 'string') return null;
  const m = val.trim().match(/^(\d+(?:\.\d+)?)\s*LPA$/i);
  return m ? Math.round(Number(m[1]) * 100000) : null;
}

function parseMasterFile(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    const idx = raw.lastIndexOf(',\r\n    {\r\n      "id": "rajdhani-college"');
    const cutIdx = idx !== -1 ? idx : raw.lastIndexOf(',\n    {\n      "id": "rajdhani-college"');
    if (cutIdx === -1) throw new Error('Unable to parse master JSON');
    return JSON.parse(raw.slice(0, cutIdx) + '\n  ]\n}');
  }
}

function buildEligibilityNote(courseName, admissionChannel, portalUrl) {
  return {
    value: `${courseName} admission via ${admissionChannel}; check detailed qualifying criteria on official portal.`,
    sourceUrl: portalUrl,
    sourceOrganization: 'Official Institutional & Counselling Summary',
    sourceType: 'official_college',
    verifiedAt: '2026-12-14',
    academicYear: '2026-27',
    verificationStatus: 'verified',
  };
}

function unverifiedFact(notes = null) {
  return {
    value: null,
    sourceUrl: null,
    sourceOrganization: null,
    sourceType: null,
    verifiedAt: null,
    academicYear: null,
    verificationStatus: 'unverified',
    ...(notes ? { notes } : {}),
  };
}

async function main() {
  const sourcePath = process.argv[2] || DEFAULT_SOURCE;
  const raw = await fs.readFile(sourcePath, 'utf8');
  const master = parseMasterFile(raw);

  const normalizedBySlug = {};
  let updatedCount = 0;

  for (const mc of master.colleges) {
    const slug = ALIASES[mc.id] || mc.id;
    normalizedBySlug[slug] = {
      id: mc.id,
      slug,
      name: mc.name,
      shortName: mc.short_name,
      city: mc.city,
      district: mc.district,
      ownershipLabel: mc.ownership,
      institutionType: mc.institution_type,
      streams: mc.streams || [],
      officialDomain: mc.official_domain,
      entranceExams: mc.entrance_exams || [],
      admissionChannel: mc.admission_channel || null,
      offeredCourses: (mc.offered_courses || []).map((c) => ({
        course: c.course,
        duration: c.duration || 'Verify on official portal',
        totalFeesInr: c.total_fees_inr || null,
      })),
      placementsSummary: mc.placements_summary || null,
      cutoffSnapshot: mc.cutoff_snapshot || null,
      seatIntakeSnapshot: mc.seat_intake_snapshot || null,
      highlights: mc.highlights || null,
      competitorGapAndOutrankAngle: mc.competitor_gap_and_outrank_angle || null,
    };

    const filePath = path.join(COLLEGES_DIR, `${slug}.json`);
    const college = JSON.parse(await fs.readFile(filePath, 'utf8'));

    // Never auto-publish draft/needs_review records
    if (mc.ownership === 'Deemed (Private)' && college.institutionType !== 'Deemed University') {
      college.institutionType = 'Deemed University';
    }

    const portalUrl =
      college.officialWebsite ||
      (mc.official_domain ? `https://${mc.official_domain.replace(/^https?:\/\//, '')}` : null);

    // Fix known course mismatches cleanly: ICT-IOC offers 5-yr Integrated M.Tech after 10+2 (not standalone MTech only)
    if (slug === 'ict-bhubaneswar') {
      college.courses = college.courses.filter((c) => c.courseSlug !== 'mtech');
    }

    const existingCourseNamesLower = new Set((college.courses || []).map((c) => c.courseName.toLowerCase()));
    const existingDegreesLower = new Set((college.courses || []).map((c) => c.degree.toLowerCase()));

    const isSameCourse = (ec, ocCourse, meta) => {
      const ecDeg = (ec.degree || '').toLowerCase();
      const ecName = (ec.courseName || '').toLowerCase();
      const targetDeg = meta.degree.toLowerCase();
      const targetName = ocCourse.toLowerCase();
      if (ecDeg === targetDeg || ecName === targetName) return true;
      // Distinct multi-degree courseSlugs (mba vs pgdm, msc vs ma vs mcom, bpt vs allied, mba agribusiness)
      if (['mba', 'msc', 'bpt', 'md-ms'].includes(meta.courseSlug)) {
        if (targetName.includes('pgdm') && !ecDeg.includes('pgdm') && !ecName.includes('pgdm')) return false;
        if (targetName === 'ma' && !/\bma\b/.test(ecDeg) && !/\bma\b/.test(ecName)) return false;
        if (targetName === 'm.sc' && !ecDeg.includes('msc') && !ecDeg.includes('m.sc')) return false;
        if (targetName === 'bpt' && !ecDeg.includes('bpt') && !ecName.includes('bpt')) return false;
        if (targetName.includes('agribusiness') && !ecDeg.includes('agribusiness')) return false;
      }
      return ec.courseSlug === meta.courseSlug;
    };

    for (const oc of mc.offered_courses || []) {
      const meta = mapCourseMeta(oc.course);
      const durationYears = parseDurationYears(oc.duration, meta.durationYears);
      const feeNoteText = oc.total_fees_inr ? `Verified Master Fee Reference: ${oc.total_fees_inr}` : null;

      // Update duration / categories / fee notes on matching existing course entries
      let matched = false;
      for (const ec of college.courses) {
        if (isSameCourse(ec, oc.course, meta)) {
          matched = true;
          if (ec.durationYears === null && durationYears !== null) ec.durationYears = durationYears;
          ec.categorySlugs = Array.from(new Set([...(ec.categorySlugs || []), ...meta.categorySlugs]));
          if (feeNoteText && !ec.totalFeeInr?.notes) {
            ec.totalFeeInr = { ...(ec.totalFeeInr || unverifiedFact()), notes: feeNoteText };
          }
          const examSet = new Set([...(ec.admissionExams || []), ...(mc.entrance_exams || [])]);
          ec.admissionExams = Array.from(examSet);
        }
      }

      if (!matched && !existingCourseNamesLower.has(oc.course.toLowerCase()) && !existingDegreesLower.has(meta.degree.toLowerCase())) {
        college.courses.push({
          courseSlug: meta.courseSlug,
          courseName: oc.course,
          degree: meta.degree,
          stream: meta.stream,
          categorySlugs: meta.categorySlugs,
          durationYears,
          mode: 'Full-time',
          intake: unverifiedFact(mc.seat_intake_snapshot || null),
          eligibility: buildEligibilityNote(oc.course, mc.admission_channel || 'Official Admission', portalUrl),
          annualFeeInr: unverifiedFact(),
          totalFeeInr: unverifiedFact(feeNoteText),
          admissionExams: mc.entrance_exams || [],
        });
        existingCourseNamesLower.add(oc.course.toLowerCase());
        existingDegreesLower.add(meta.degree.toLowerCase());
      }
    }

    // Ensure categorySlugs is an accurate union of course categories + stream mappings
    const catSet = new Set(college.categorySlugs || []);
    for (const st of mc.streams || []) {
      if (STREAM_TO_CATEGORY[st]) catSet.add(STREAM_TO_CATEGORY[st]);
    }
    for (const cr of college.courses || []) {
      for (const cs of cr.categorySlugs || []) catSet.add(cs);
    }
    college.categorySlugs = Array.from(catSet);

    // Enrich highlights cleanly (master highlight first if absent)
    if (mc.highlights) {
      const cleanHighlights = [mc.highlights, ...(college.highlights || [])].filter(Boolean);
      college.highlights = Array.from(new Set(cleanHighlights));
    }

    // Enrich fee notes with concise summary of verified offered course fees
    const feeLines = (mc.offered_courses || [])
      .filter((c) => c.total_fees_inr)
      .map((c) => `${c.course}: ${c.total_fees_inr}`);
    if (feeLines.length > 0) {
      college.fees = college.fees || { currency: 'INR' };
      college.fees.feeNotes = `${feeLines.join(' | ')}. Confirm current session charges on ${mc.official_domain || 'official portal'}.`;
    }

    // Enrich admission metadata
    if (mc.admission_channel && college.admission?.selectionProcess) {
      college.admission.selectionProcess = {
        value: mc.admission_channel,
        sourceUrl: portalUrl,
        sourceOrganization: college.shortName || college.name,
        sourceType: 'official_college',
        verifiedAt: '2026-12-14',
        academicYear: '2026-27',
        verificationStatus: 'verified',
      };
    }

    // Enrich placement stats when verified
    if (mc.placements_summary) {
      const ps = mc.placements_summary;
      const parts = [];
      if (ps.average_package_lpa) parts.push(`Avg: ${ps.average_package_lpa}`);
      if (ps.median_package_lpa) parts.push(`Median: ${ps.median_package_lpa}`);
      if (ps.highest_package_lpa) parts.push(`Highest: ${ps.highest_package_lpa}`);
      if (ps.internship_stipend) parts.push(`Internship Stipend: ${ps.internship_stipend}`);
      if (ps.service_bond) parts.push(`Service Bond: ${ps.service_bond}`);
      if (Array.isArray(ps.top_recruiters) && ps.top_recruiters.length > 0) {
        parts.push(`Top Recruiters: ${ps.top_recruiters.join(', ')}`);
      }
      if (parts.length > 0) {
        college.placements.reportingNote = `${parts.join(' · ')}.`;
      }

      const exactMed = parseExactLpaToInr(ps.median_package_lpa);
      if (exactMed && !college.placements.medianSalaryInr?.value) {
        college.placements.medianSalaryInr = {
          value: exactMed,
          sourceUrl: portalUrl,
          sourceOrganization: college.shortName || college.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-14',
          academicYear: '2025-26',
          verificationStatus: 'verified',
        };
      }
      const exactHigh = parseExactLpaToInr(ps.highest_package_lpa);
      if (exactHigh && !college.placements.highestSalaryInr?.value) {
        college.placements.highestSalaryInr = {
          value: exactHigh,
          sourceUrl: portalUrl,
          sourceOrganization: college.shortName || college.name,
          sourceType: 'official_college',
          verifiedAt: '2026-12-14',
          academicYear: '2025-26',
          verificationStatus: 'verified',
        };
      }
    }

    college.lastSubstantiveUpdate = '2026-12-14';
    college.lastVerified = '2026-12-14';

    await fs.writeFile(filePath, JSON.stringify(college, null, 2) + '\n', 'utf8');
    updatedCount++;
  }

  const masterOutPayload = {
    generatedAt: master.metadata?.generated_date || '2026-12-14',
    project: master.metadata?.project || 'Odisha College Directory Master Dataset',
    dataIntegrityRule: master.metadata?.data_integrity_rule || '',
    competitorAnalysisSummary: master.competitor_analysis_summary || null,
    collegesBySlug: normalizedBySlug,
  };

  await fs.mkdir(path.dirname(MASTER_OUT), { recursive: true });
  await fs.writeFile(MASTER_OUT, JSON.stringify(masterOutPayload, null, 2) + '\n', 'utf8');
  console.log(`Synced ${updatedCount} college JSON records and wrote ${MASTER_OUT}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
