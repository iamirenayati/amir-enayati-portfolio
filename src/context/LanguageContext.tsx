import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profileEn from '../data/profile.json';
import { profileFa } from '../data/profile.fa';
import { UI_STRINGS, type UiStrings } from '../data/uiStrings';
import type { Locale, ProfileData } from '../types/portfolio';

export type { Locale };

const STORAGE_KEY = 'portfolio-locale';

interface LanguageContextValue {
  locale: Locale;
  isFa: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  profile: ProfileData;
  ui: UiStrings;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'fa' || queryLang === 'en') {
    return queryLang;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fa' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return 'en';
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(resolveInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'en' ? 'fa' : 'en'));
  }, []);

  useEffect(() => {
    const isFa = locale === 'fa';
    document.documentElement.lang = locale;
    document.documentElement.dir = isFa ? 'rtl' : 'ltr';
    document.title = UI_STRINGS[locale].meta.title;

    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors in restricted contexts
    }

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      isFa: locale === 'fa',
      setLocale,
      toggleLocale,
      profile: locale === 'fa' ? profileFa : (profileEn as ProfileData),
      ui: UI_STRINGS[locale],
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
