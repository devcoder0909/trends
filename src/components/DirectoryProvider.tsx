'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export interface CompactCollegeInfo {
  slug: string;
  name: string;
  shortName: string;
  cityName: string;
  district: string;
  ownership: string;
  institutionType: string;
  naacGrade: string | null;
  nirfSummary: string | null;
  feeSummary: string | null;
  seatSummary: string | null;
  placementSummary: string | null;
  exams: string[];
  courses: string[];
  streams: string[];
  officialWebsite: string | null;
  logoUrl: string | null;
  isFlagship: boolean;
}

interface DirectoryContextValue {
  allColleges: CompactCollegeInfo[];
  shortlistedSlugs: string[];
  compareSlugs: string[];
  compareDrawerOpen: boolean;
  setCompareDrawerOpen: (open: boolean) => void;
  toggleShortlist: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
}

const DirectoryContext = createContext<DirectoryContextValue | null>(null);

const SHORTLIST_KEY = 'odisha_college_shortlist_v1';
const COMPARE_KEY = 'odisha_college_compare_v1';

export function DirectoryProvider({
  children,
  colleges,
}: {
  children: React.ReactNode;
  colleges: CompactCollegeInfo[];
}) {
  const [shortlistedSlugs, setShortlistedSlugs] = useState<string[]>([]);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareDrawerOpen, setCompareDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const savedShortlist = JSON.parse(localStorage.getItem(SHORTLIST_KEY) || '[]');
      if (Array.isArray(savedShortlist)) setShortlistedSlugs(savedShortlist);
      const savedCompare = JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]');
      if (Array.isArray(savedCompare)) setCompareSlugs(savedCompare.slice(0, 3));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleShortlist = (slug: string) => {
    setShortlistedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      let next: string[];
      if (prev.includes(slug)) {
        next = prev.filter((s) => s !== slug);
      } else if (prev.length >= 3) {
        next = [...prev.slice(1), slug];
      } else {
        next = [...prev, slug];
      }
      try {
        localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const clearCompare = () => {
    setCompareSlugs([]);
    setCompareDrawerOpen(false);
    try {
      localStorage.removeItem(COMPARE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <DirectoryContext.Provider
      value={{
        allColleges: colleges,
        shortlistedSlugs,
        compareSlugs,
        compareDrawerOpen,
        setCompareDrawerOpen,
        toggleShortlist,
        toggleCompare,
        clearCompare,
      }}
    >
      {children}
    </DirectoryContext.Provider>
  );
}

export function useDirectory() {
  const ctx = useContext(DirectoryContext);
  if (!ctx) {
    throw new Error('useDirectory must be used inside DirectoryProvider');
  }
  return ctx;
}
