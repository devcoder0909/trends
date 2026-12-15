'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { CompactCollegeInfo } from './DirectoryProvider';
import { ArrowRightIcon, ChevronDownIcon, ChevronRightIcon } from './Icons';

interface SiteHeaderProps {
  colleges: CompactCollegeInfo[];
  siteName: string;
}

interface NavLinkItem {
  label: string;
  href: string;
}

interface MegaMenuSection {
  id: string;
  label: string;
  links: NavLinkItem[];
  featuredTitle: string;
  featuredLinks: NavLinkItem[];
}

interface MegaMenuCategory {
  id: string;
  label: string;
  href: string;
  sections: MegaMenuSection[];
}

const MEGA_MENU: MegaMenuCategory[] = [
  {
    id: 'mba',
    label: 'MBA',
    href: '/mba-colleges-odisha/',
    sections: [
      {
        id: 'mba-ranked',
        label: 'Top Ranked Colleges',
        links: [
          { label: 'Top MBA Colleges in Odisha', href: '/mba-colleges-odisha/' },
          { label: 'Top MBA Colleges in Bhubaneswar', href: '/mba-colleges-bhubaneswar/' },
          { label: 'Low-Fee MBA Colleges in Odisha', href: '/mba-colleges-odisha-low-fees/' },
          { label: 'Top BBA Colleges in Odisha', href: '/top-bba-colleges-in-odisha/' },
        ],
        featuredTitle: 'Featured MBA Institutes',
        featuredLinks: [
          { label: 'IIM Sambalpur', href: '/colleges/iim-sambalpur/' },
          { label: 'XIM University (XIMB)', href: '/colleges/xim-university-bhubaneswar/' },
          { label: 'IMI Bhubaneswar', href: '/colleges/imi-bhubaneswar/' },
          { label: 'KIIT School of Management', href: '/colleges/kiit-bhubaneswar/' },
        ],
      },
      {
        id: 'mba-exams',
        label: 'Exams & Predictors',
        links: [
          { label: 'XGMT, CAT & XAT Odisha Hub', href: '/exams/xgmt-cat-xat-odisha/' },
          { label: 'OJEE MBA Counselling', href: '/ojee-counselling-odisha/' },
          { label: 'OJEE Rank & College Predictor', href: '/tools/ojee-rank-college-predictor/' },
          { label: 'Fee & Scholarship ROI Calculator', href: '/tools/odisha-college-fee-scholarship-roi-calculator/' },
        ],
        featuredTitle: 'Quick Comparisons',
        featuredLinks: [
          { label: 'KIIT vs SOA University', href: '/compare/kiit-vs-soa-university/' },
          { label: 'Bhubaneswar Management Feed', href: '/mba-colleges-bhubaneswar/' },
        ],
      },
      {
        id: 'mba-cities',
        label: 'Colleges By City',
        links: [
          { label: 'Colleges in Bhubaneswar', href: '/colleges-bhubaneswar/' },
          { label: 'Colleges in Cuttack', href: '/colleges-cuttack/' },
          { label: 'Colleges in Sambalpur', href: '/colleges-sambalpur/' },
          { label: 'Colleges in Berhampur', href: '/colleges-berhampur/' },
        ],
        featuredTitle: 'Scholarships',
        featuredLinks: [
          { label: 'OSSP Odisha Scholarship Portal', href: '/ossp-odisha-scholarship-portal/' },
          { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
        ],
      },
    ],
  },
  {
    id: 'engineering',
    label: 'ENGINEERING',
    href: '/engineering-colleges-odisha/',
    sections: [
      {
        id: 'eng-ranked',
        label: 'Top Ranked Colleges',
        links: [
          { label: 'Top Engineering Colleges in Odisha', href: '/engineering-colleges-odisha/' },
          { label: 'Top B.Tech Colleges in Odisha', href: '/btech-colleges-odisha/' },
          { label: 'Top B.Tech Colleges in Bhubaneswar', href: '/btech-colleges-bhubaneswar/' },
          { label: 'Top M.Tech Colleges in Odisha', href: '/top-mtech-colleges-in-odisha/' },
          { label: 'Top Diploma Colleges in Odisha', href: '/top-diploma-colleges-in-odisha/' },
          { label: 'Top Diploma Colleges in Bhubaneswar', href: '/top-diploma-colleges-in-bhubaneswar/' },
          { label: 'Polytechnic Colleges in Odisha', href: '/polytechnic-colleges-in-odisha/' },
          { label: 'Low-Fee B.Tech Colleges in Odisha', href: '/btech-colleges-odisha-low-fees/' },
        ],
        featuredTitle: 'Featured Engineering Institutes',
        featuredLinks: [
          { label: 'IIT Bhubaneswar', href: '/colleges/iit-bhubaneswar/' },
          { label: 'NIT Rourkela', href: '/colleges/nit-rourkela/' },
          { label: 'IIIT Bhubaneswar', href: '/colleges/iiit-bhubaneswar/' },
          { label: 'OUTR Bhubaneswar (CET)', href: '/colleges/outr-bhubaneswar/' },
          { label: 'VSSUT Burla', href: '/colleges/vssut-burla-sambalpur/' },
        ],
      },
      {
        id: 'eng-exams',
        label: 'Exams & Cutoffs',
        links: [
          { label: 'JEE Main Odisha Colleges', href: '/exams/jee-main-odisha/' },
          { label: 'OJEE Exam & Participating Colleges', href: '/exams/ojee/' },
          { label: 'KIITEE Exam Hub', href: '/exams/kiitee/' },
          { label: 'SAAT (SOA University) Hub', href: '/exams/saat/' },
          { label: 'Odisha B.Tech Cutoff Guide', href: '/odisha-btech-cutoff-jee-main/' },
        ],
        featuredTitle: 'Rank & ROI Tools',
        featuredLinks: [
          { label: 'OJEE Rank Predictor', href: '/tools/ojee-rank-college-predictor/' },
          { label: 'OJEE TFW & e-Medhabruti ROI', href: '/tools/odisha-college-fee-scholarship-roi-calculator/' },
        ],
      },
      {
        id: 'eng-compare',
        label: 'Compare Colleges',
        links: [
          { label: 'NIT Rourkela vs IIT Bhubaneswar', href: '/compare/nit-rourkela-vs-iit-bhubaneswar/' },
          { label: 'OUTR Bhubaneswar vs VSSUT Burla', href: '/compare/outr-vs-vssut/' },
          { label: 'KIIT vs SOA University', href: '/compare/kiit-vs-soa-university/' },
        ],
        featuredTitle: 'Private & Public Hubs',
        featuredLinks: [
          { label: 'Private Engineering in Odisha', href: '/private-engineering-colleges-odisha/' },
          { label: 'Public Engineering in Odisha', href: '/government-engineering-colleges-odisha/' },
        ],
      },
    ],
  },
  {
    id: 'medical',
    label: 'MEDICAL',
    href: '/medical-colleges-odisha/',
    sections: [
      {
        id: 'med-ranked',
        label: 'Top Ranked Colleges',
        links: [
          { label: 'Top Medical Colleges in Odisha', href: '/medical-colleges-odisha/' },
          { label: 'Top B.Pharm Colleges in Odisha', href: '/bpharm-colleges-in-odisha/' },
          { label: 'B.Sc Nursing Colleges in Odisha', href: '/bsc-nursing-colleges-in-odisha/' },
          { label: 'Odisha NEET-UG Counselling Guide', href: '/odisha-neet-ug-counselling/' },
        ],
        featuredTitle: 'Featured Medical Institutes',
        featuredLinks: [
          { label: 'AIIMS Bhubaneswar', href: '/colleges/aiims-bhubaneswar/' },
          { label: 'SCB Medical College, Cuttack', href: '/colleges/scb-medical-college-cuttack/' },
          { label: 'MKCG Medical College, Berhampur', href: '/colleges/mkcg-medical-college-berhampur/' },
          { label: 'KIMS Bhubaneswar', href: '/colleges/kims-bhubaneswar/' },
        ],
      },
      {
        id: 'med-exams',
        label: 'Exams & Cutoff Checker',
        links: [
          { label: 'NEET UG Odisha Seat Matrix', href: '/exams/neet-ug-odisha/' },
          { label: 'Odisha NEET 85% Quota Checker', href: '/tools/odisha-neet-85-quota-cutoff-checker/' },
          { label: 'OSSP Odisha Scholarships', href: '/ossp-odisha-scholarship-portal/' },
        ],
        featuredTitle: 'Allied Sciences',
        featuredLinks: [
          { label: 'OUAT Bhubaneswar', href: '/colleges/ouat-bhubaneswar/' },
          { label: 'Agriculture Colleges in Odisha', href: '/agriculture-colleges-in-odisha/' },
        ],
      },
    ],
  },
  {
    id: 'tech',
    label: 'MCA & BCA',
    href: '/mca-colleges-odisha/',
    sections: [
      {
        id: 'tech-courses',
        label: 'Computer & IT Directories',
        links: [
          { label: 'Top MCA Colleges in Odisha', href: '/mca-colleges-odisha/' },
          { label: 'Top MCA Colleges in Bhubaneswar', href: '/mca-colleges-bhubaneswar/' },
          { label: 'Top BCA Colleges in Odisha', href: '/bca-colleges-odisha/' },
          { label: 'Top BCA Colleges in Bhubaneswar', href: '/bca-colleges-bhubaneswar/' },
        ],
        featuredTitle: 'Featured IT Campuses',
        featuredLinks: [
          { label: 'OUTR Bhubaneswar (MCA Cutoff #1)', href: '/colleges/outr-bhubaneswar/' },
          { label: 'Utkal University, Bhubaneswar', href: '/colleges/utkal-university-bhubaneswar/' },
          { label: 'KIIT Bhubaneswar', href: '/colleges/kiit-bhubaneswar/' },
          { label: 'Silicon University', href: '/colleges/silicon-university-bhubaneswar/' },
        ],
      },
    ],
  },
  {
    id: 'more',
    label: 'MORE',
    href: '/colleges-bhubaneswar/',
    sections: [
      {
        id: 'more-streams',
        label: 'Science, Arts, Law & Design',
        links: [
          { label: 'Top B.Sc Colleges in Odisha', href: '/bsc-colleges-odisha/' },
          { label: 'Top B.Com Colleges in Odisha', href: '/top-bcom-colleges-in-odisha/' },
          { label: 'Top BA Colleges in Odisha', href: '/top-ba-colleges-in-odisha/' },
          { label: 'Law Colleges in Odisha', href: '/law-colleges-in-odisha/' },
          { label: 'Hotel Management Colleges', href: '/hotel-management-colleges-in-odisha/' },
          { label: 'B.Ed Colleges in Odisha', href: '/bed-colleges-in-odisha/' },
        ],
        featuredTitle: 'Top Institutions',
        featuredLinks: [
          { label: 'NISER Bhubaneswar', href: '/colleges/niser-bhubaneswar/' },
          { label: 'NLUO Cuttack', href: '/colleges/nluo-cuttack/' },
          { label: 'Ravenshaw University', href: '/colleges/ravenshaw-university-cuttack/' },
        ],
      },
      {
        id: 'more-cities',
        label: 'Colleges By City',
        links: [
          { label: 'Bhubaneswar Colleges', href: '/colleges-bhubaneswar/' },
          { label: 'Cuttack Colleges', href: '/colleges-cuttack/' },
          { label: 'Rourkela Colleges', href: '/colleges-rourkela/' },
          { label: 'Sambalpur Colleges', href: '/colleges-sambalpur/' },
          { label: 'Berhampur Colleges', href: '/colleges-berhampur/' },
          { label: 'Balasore & Puri Colleges', href: '/colleges-balasore/' },
        ],
        featuredTitle: 'Top Rankings',
        featuredLinks: [
          { label: 'Top 10 Colleges in Odisha', href: '/top-10-colleges-in-odisha/' },
          { label: 'Autonomous Colleges Odisha', href: '/autonomous-colleges-odisha/' },
        ],
      },
    ],
  },
  {
    id: 'exams',
    label: 'EXAMS',
    href: '/exams/ojee/',
    sections: [
      {
        id: 'exams-list',
        label: 'Odisha & National Exams',
        links: [
          { label: 'OJEE (B.Tech LE, MBA, MCA, Pharm)', href: '/exams/ojee/' },
          { label: 'JEE Main Odisha Colleges', href: '/exams/jee-main-odisha/' },
          { label: 'NEET UG Odisha Seat Matrix', href: '/exams/neet-ug-odisha/' },
          { label: 'XGMT, CAT & XAT Odisha MBA', href: '/exams/xgmt-cat-xat-odisha/' },
          { label: 'KIITEE (KIIT University)', href: '/exams/kiitee/' },
          { label: 'SAAT (SOA University)', href: '/exams/saat/' },
          { label: 'CLAT Odisha Law Colleges', href: '/exams/clat-odisha/' },
          { label: 'OUAT Agriculture Entrance', href: '/exams/ouat-entrance/' },
        ],
        featuredTitle: 'Counselling & Predictors',
        featuredLinks: [
          { label: 'SAMS Odisha +3 Admission', href: '/sams-odisha-plus-3-admission/' },
          { label: 'OJEE Counselling Odisha', href: '/ojee-counselling-odisha/' },
          { label: 'OJEE Rank Predictor Tool', href: '/tools/ojee-rank-college-predictor/' },
          { label: 'SAMS +3 Cutoff Checker', href: '/tools/sams-odisha-plus-3-cutoff-checker/' },
        ],
      },
    ],
  },
  {
    id: 'cbse',
    label: 'CBSE',
    href: '/cbse-board/',
    sections: [
      {
        id: 'cbse-hubs',
        label: 'CBSE Board Guides',
        links: [
          { label: 'CBSE Board Main Hub', href: '/cbse-board/' },
          { label: 'CBSE Secondary Pillar & Rules', href: '/cbse-class-10/' },
          { label: 'CBSE Senior Secondary Pillar', href: '/cbse-class-12/' },
          { label: 'CBSE Sample Question Papers (SQP)', href: '/cbse-sample-papers-class-10-12/' },
          { label: 'CBSE Board Date Sheet & Timings', href: '/cbse-board-date-sheet-class-10-12/' },
          { label: 'CBSE Best-of-5 Percentage Tool', href: '/cbse-10th-12th-percentage-calculator/' },
        ],
        featuredTitle: 'CBSE Syllabi & Career Paths',
        featuredLinks: [
          { label: 'CBSE Secondary Syllabus & Weights', href: '/cbse-class-10-syllabus/' },
          { label: 'CBSE Senior Sec. Syllabus', href: '/cbse-class-12-syllabus/' },
          { label: 'CBSE Bhubaneswar Region', href: '/cbse-bhubaneswar-region-odisha/' },
          { label: 'Courses After Science / Commerce', href: '/courses-after-12th-science/' },
        ],
      },
    ],
  },
  {
    id: 'chse',
    label: 'CHSE',
    href: '/chse-board/',
    sections: [
      {
        id: 'chse-hubs',
        label: 'CHSE & Odisha Board Guides',
        links: [
          { label: 'CHSE Odisha Board Hub', href: '/chse-board/' },
          { label: 'CHSE +2 Passing Marks & Result', href: '/chse-odisha-plus-2/' },
          { label: 'CHSE +2 Syllabus & PYQs', href: '/chse-odisha-plus-2-syllabus-question-papers/' },
          { label: 'BSE Odisha HSC Board Hub', href: '/bse-odisha-10th/' },
          { label: 'BSE HSC Syllabus & Model Papers', href: '/bse-odisha-10th-syllabus-question-papers/' },
          { label: 'Odisha 600-Mark % Calculator', href: '/bse-chse-odisha-percentage-calculator/' },
        ],
        featuredTitle: 'SAMS & Higher Ed Pathways',
        featuredLinks: [
          { label: 'SAMS Odisha +2 Admission', href: '/sams-odisha-plus-2-admission/' },
          { label: 'SAMS Odisha +3 Degree Merit', href: '/sams-odisha-plus-3-admission/' },
          { label: 'Courses After +2 Science', href: '/chse-odisha-plus-2-science-courses/' },
          { label: 'Courses After +2 Commerce & Arts', href: '/chse-odisha-plus-2-commerce-arts-courses/' },
        ],
      },
    ],
  },
  {
    id: 'scholarships',
    label: 'SCHOLARSHIPS',
    href: '/ossp-odisha-scholarship-portal/',
    sections: [
      {
        id: 'sch-portals',
        label: 'State & Central Portals',
        links: [
          { label: 'OSSP Odisha Scholarship Portal', href: '/ossp-odisha-scholarship-portal/' },
          { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
          { label: 'Fee & e-Medhabruti ROI Calculator', href: '/tools/odisha-college-fee-scholarship-roi-calculator/' },
        ],
        featuredTitle: 'Top Schemes Covered',
        featuredLinks: [
          { label: 'e-Medhabruti & Nirman Shramik', href: '/ossp-odisha-scholarship-portal/#all-schemes' },
          { label: 'PM-USP CSSS & AICTE Pragati', href: '/national-scholarship-portal/#nsp-schemes' },
        ],
      },
    ],
  },
];

const QUICK_SEARCH_ROUTES: Array<{ title: string; subtitle: string; href: string; keywords: string }> = [
  {
    title: 'OSSP Odisha Scholarship Portal',
    subtitle: 'e-Medhabruti, Post-Matric, Nirman Shramik, Krishi Vidya Nidhi',
    href: '/ossp-odisha-scholarship-portal/',
    keywords: 'ossp scholarship portal odisha e-medhabruti post matric nirman shramik',
  },
  {
    title: 'National Scholarship Portal (NSP)',
    subtitle: '14-Digit OTR, FaceAuth, PFMS Payment Status, CSSS, AICTE Pragati',
    href: '/national-scholarship-portal/',
    keywords: 'nsp national scholarship portal otr faceauth pfms csss pragati nmms',
  },
  {
    title: 'CBSE Board Hub',
    subtitle: 'Syllabus, Sample Question Papers (SQP), Date Sheet & Calculators',
    href: '/cbse-board/',
    keywords: 'cbse board syllabus sqp sample paper result best of 5',
  },
  {
    title: 'CHSE Odisha Board Hub',
    subtitle: 'CHSE +2, BSE HSC, SAMS +2/+3 & 600-Mark Percentage Calculator',
    href: '/chse-board/',
    keywords: 'chse board odisha bse hsc matric sams plus 2 3 instant exam',
  },
  {
    title: 'OJEE Exam & Counselling Hub',
    subtitle: 'B.Tech LE, MBA, MCA, B.Pharm Participating Colleges & Predictor',
    href: '/exams/ojee/',
    keywords: 'ojee exam counselling mca mba btech le',
  },
  {
    title: 'B.Tech Colleges in Odisha',
    subtitle: 'IIT, NIT, OUTR, VSSUT, IIIT, KIIT, SOA Cutoffs & ROI',
    href: '/btech-colleges-odisha/',
    keywords: 'btech engineering colleges odisha bhubaneswar',
  },
  {
    title: 'MBA Colleges in Odisha',
    subtitle: 'IIM Sambalpur, XIMB, IMI, KIIT, SOA Placements & Cutoffs',
    href: '/mba-colleges-odisha/',
    keywords: 'mba pgdm management ximb xgmt cat',
  },
  {
    title: 'Medical Colleges in Odisha',
    subtitle: 'AIIMS, SCB, MKCG, VIMSAR, KIMS, SUM NEET Seat Matrix',
    href: '/medical-colleges-odisha/',
    keywords: 'medical mbbs neet bams nursing pharmacy',
  },
];

export function SiteHeader({ colleges, siteName }: SiteHeaderProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCategory = useMemo(
    () => MEGA_MENU.find((m) => m.id === activeMenuId) || null,
    [activeMenuId],
  );

  const activeSection = activeCategory?.sections[activeSectionIdx] || activeCategory?.sections[0] || null;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        hubs: QUICK_SEARCH_ROUTES.slice(0, 5),
        colleges: colleges.slice(0, 5),
      };
    }

    const matchingHubs = QUICK_SEARCH_ROUTES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.keywords.toLowerCase().includes(q),
    ).slice(0, 4);

    const matchingColleges = colleges
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortName.toLowerCase().includes(q) ||
          c.cityName.toLowerCase().includes(q) ||
          c.courses.some((course) => course.toLowerCase().includes(q)) ||
          c.exams.some((ex) => ex.toLowerCase().includes(q)),
      )
      .slice(0, 6);

    return { hubs: matchingHubs, colleges: matchingColleges };
  }, [searchQuery, colleges]);

  const handleOpenCategory = (catId: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (activeMenuId !== catId) {
      setActiveMenuId(catId);
      setActiveSectionIdx(0);
    }
  };

  const handleScheduleClose = () => {
    closeTimerRef.current = setTimeout(() => {
      setActiveMenuId(null);
    }, 120);
  };

  const handleCancelClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const firstHref = searchResults.hubs[0]?.href || (searchResults.colleges[0] ? `/colleges/${searchResults.colleges[0].slug}/` : '/colleges-odisha/');
    setSearchOpen(false);
    router.push(firstHref);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-white text-[#0f172a]"
      onMouseLeave={handleScheduleClose}
    >
      {/* Top Bar: Light SaaS Navigation + Search */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex shrink-0 items-center gap-2.5 font-semibold text-[#0f172a]">
          <span className="inline-grid h-9 w-9 place-items-center rounded-lg bg-[#ff5522] text-xs font-semibold text-white">
            OC
          </span>
          <span className="text-sm tracking-tight sm:text-base">{siteName}</span>
        </Link>

        {/* Global Search Bar */}
        <div className="relative order-3 w-full md:order-2 md:max-w-xl md:flex-1">
          <form
            onSubmit={handleSearchSubmit}
            className="flex h-10 items-center overflow-hidden rounded-lg border border-[#e2e8f0] bg-white p-1 focus-within:border-[#ff5522]"
          >
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              aria-label="Search Colleges, Courses, Exams, CBSE, CHSE and Scholarships"
              placeholder="Search Colleges, Courses, Exams, CBSE, CHSE & Scholarships"
              className="w-full bg-transparent px-3 py-1 text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="shrink-0 rounded-md bg-[#ff5522] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#e04416] sm:text-sm"
            >
              Search
            </button>
          </form>

          {searchOpen && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-96 overflow-y-auto rounded-xl border border-[#e2e8f0] bg-white text-[#0f172a] shadow-[0_4px_12px_rgba(15,23,42,0.08)]">
              {searchResults.hubs.length > 0 && (
                <div className="border-b border-[#f1f5f9] p-3">
                  <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
                    Popular Portals &amp; Guides
                  </div>
                  {searchResults.hubs.map((hub) => (
                    <Link
                      key={hub.href}
                      href={hub.href}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setSearchOpen(false)}
                      className="block rounded-lg px-3 py-2 hover:bg-[#fff3ee]"
                    >
                      <div className="text-xs font-semibold text-[#ff5522]">{hub.title}</div>
                      <div className="text-[11px] text-[#475569]">{hub.subtitle}</div>
                    </Link>
                  ))}
                </div>
              )}

              {searchResults.colleges.length > 0 && (
                <div className="p-3">
                  <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
                    Verified Institutions
                  </div>
                  {searchResults.colleges.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/colleges/${col.slug}/`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-[#f8fafc]"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#0f172a]">{col.name}</div>
                        <div className="text-[11px] text-[#475569]">
                          {col.cityName} · {col.ownership}
                        </div>
                      </div>
                      <ArrowRightIcon className="h-3.5 w-3.5 text-[#ff5522]" />
                    </Link>
                  ))}
                </div>
              )}

              {searchResults.hubs.length === 0 && searchResults.colleges.length === 0 && (
                <div className="p-4 text-xs text-[#475569]">
                  No direct matches found. Try searching for IIT, NIT, KIIT, CBSE, CHSE, OSSP, or NSP.
                </div>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="order-2 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] hover:bg-[#f1f5f9] md:hidden"
        >
          {mobileMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Category Strip */}
      <nav
        aria-label="Primary navigation"
        className="border-t border-[#f1f5f9] bg-[#f8fafc]"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {MEGA_MENU.map((cat) => {
            const isActive = activeMenuId === cat.id;
            return (
              <div
                key={cat.id}
                onMouseEnter={() => handleOpenCategory(cat.id)}
                className="shrink-0"
              >
                <Link
                  href={cat.href}
                  className={`inline-flex items-center gap-1 border-b-2 px-3 py-2.5 text-xs font-medium tracking-wide transition ${
                    isActive
                      ? 'border-[#ff5522] text-[#ff5522]'
                      : 'border-transparent text-[#475569] hover:border-[#ff5522] hover:text-[#0f172a]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <ChevronDownIcon className="h-3.5 w-3.5 opacity-75" />
                </Link>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Desktop Mega Menu Dropdown Panel */}
      {activeCategory && activeSection && (
        <div
          onMouseEnter={handleCancelClose}
          onMouseLeave={handleScheduleClose}
          className="absolute left-0 right-0 z-50 hidden border-b border-[#e2e8f0] bg-white text-[#0f172a] shadow-[0_4px_12px_rgba(15,23,42,0.08)] md:block"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-12 px-4 sm:px-6 lg:px-8">
            {/* Left Section Rail */}
            <div className="col-span-3 border-r border-[#f1f5f9] bg-[#f8fafc] py-3">
              {activeCategory.sections.map((sec, idx) => {
                const selected = idx === activeSectionIdx;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onMouseEnter={() => setActiveSectionIdx(idx)}
                    onClick={() => setActiveSectionIdx(idx)}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-semibold transition ${
                      selected
                        ? 'border-l-4 border-[#ff5522] bg-white text-[#ff5522]'
                        : 'text-[#475569] hover:bg-white hover:text-[#0f172a]'
                    }`}
                  >
                    <span>{sec.label}</span>
                    <ChevronRightIcon className="h-3.5 w-3.5 text-[#64748b]" />
                  </button>
                );
              })}
            </div>

            {/* Middle Directory Links */}
            <div className="col-span-5 border-r border-[#f1f5f9] p-5">
              <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
                {activeSection.label}
              </div>
              <ul className="space-y-1.5">
                {activeSection.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setActiveMenuId(null)}
                      className="block rounded-lg px-3 py-1.5 text-sm font-medium text-[#0f172a] hover:bg-[#fff3ee] hover:text-[#ff5522]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Featured Panel */}
            <div className="col-span-4 bg-[#f8fafc] p-5">
              <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#0f172a]">
                {activeSection.featuredTitle}
              </div>
              <ul className="space-y-1.5">
                {activeSection.featuredLinks.map((feat) => (
                  <li key={feat.href}>
                    <Link
                      href={feat.href}
                      onClick={() => setActiveMenuId(null)}
                      className="block rounded-lg px-3 py-1.5 text-sm text-[#475569] hover:bg-white hover:text-[#ff5522]"
                    >
                      {feat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#e2e8f0] bg-white px-4 py-4 text-[#0f172a] md:hidden">
          <div className="space-y-3">
            {MEGA_MENU.map((cat) => (
              <div key={cat.id} className="border-b border-[#f1f5f9] pb-3 last:border-0">
                <Link
                  href={cat.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-[#ff5522]"
                >
                  {cat.label}
                </Link>
                <div className="mt-2 flex flex-wrap gap-2">
                  {cat.sections.flatMap((s) => s.links).slice(0, 4).map((lnk) => (
                    <Link
                      key={lnk.href}
                      href={lnk.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-semibold text-[#1e293b] hover:bg-[#fff3ee] hover:text-[#ff5522]"
                    >
                      {lnk.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
