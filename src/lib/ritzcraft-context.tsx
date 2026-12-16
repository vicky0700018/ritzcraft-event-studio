import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { initialSiteData, STORAGE_KEY, type SiteData } from "./ritzcraft-data";

type SiteContextValue = {
  site: SiteData;
  setSite: React.Dispatch<React.SetStateAction<SiteData>>;
  hydrated: boolean;
};

const SiteContext = createContext<SiteContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readSiteData(): SiteData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialSiteData;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return initialSiteData;
    const saved = parsed as Partial<SiteData>;
    return {
      ...initialSiteData,
      ...saved,
      company: { ...initialSiteData.company, ...(isRecord(saved.company) ? saved.company : {}) },
      hero: { ...initialSiteData.hero, ...(isRecord(saved.hero) ? saved.hero : {}) },
      about: { ...initialSiteData.about, ...(isRecord(saved.about) ? saved.about : {}) },
      settings: { ...initialSiteData.settings, ...(isRecord(saved.settings) ? saved.settings : {}) },
      services: Array.isArray(saved.services) ? saved.services : initialSiteData.services,
      events: Array.isArray(saved.events) ? saved.events : initialSiteData.events,
      gallery: Array.isArray(saved.gallery) ? saved.gallery : initialSiteData.gallery,
      testimonials: Array.isArray(saved.testimonials) ? saved.testimonials : initialSiteData.testimonials,
      enquiries: Array.isArray(saved.enquiries) ? saved.enquiries : initialSiteData.enquiries,
    } as SiteData;
  } catch {
    return initialSiteData;
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<SiteData>(initialSiteData);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSite(readSiteData());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(site));
    } catch {
      // The demo remains usable if browser storage is disabled or full.
    }
  }, [site, hydrated]);

  const value = useMemo(() => ({ site, setSite, hydrated }), [site, hydrated]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within SiteProvider");
  return context;
}