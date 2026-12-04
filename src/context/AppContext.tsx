import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Language, TranslationContent, translations } from '../data/translations';

export type Theme = 'dark' | 'light';
export const TOTAL_SLIDES = 7;

interface AppContextValue {
  language: Language;
  dir: 'ltr' | 'rtl';
  theme: Theme;
  activeSlide: number;
  slideDirection: 1 | -1;
  isFullscreen: boolean;
  t: TranslationContent;
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  goToSlide: (index: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  toggleFullscreen: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_LANG_KEY = 'aegis-lang';
const STORAGE_THEME_KEY = 'aegis-theme';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'fr' || saved === 'en' || saved === 'ar') return saved;
    } catch {
      // Ignore storage access errors in restricted environments
    }
    return 'fr';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const dir: 'ltr' | 'rtl' = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore
    }
  }, [language, dir]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#060A13' : '#F7F9FC');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in headless or embedded contexts
    }
  }, []);

  // Global 'F' key shortcut for projector fullscreen across all routes
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [toggleFullscreen]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const goToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    setActiveSlide((prev) => {
      if (clamped !== prev) {
        setSlideDirection(clamped > prev ? 1 : -1);
      }
      return clamped;
    });
  }, []);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => {
      if (prev >= TOTAL_SLIDES - 1) return prev;
      setSlideDirection(1);
      return prev + 1;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => {
      if (prev <= 0) return prev;
      setSlideDirection(-1);
      return prev - 1;
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      dir,
      theme,
      activeSlide,
      slideDirection,
      isFullscreen,
      t: translations[language],
      setLanguage,
      toggleTheme,
      goToSlide,
      nextSlide,
      prevSlide,
      toggleFullscreen,
    }),
    [
      language,
      dir,
      theme,
      activeSlide,
      slideDirection,
      isFullscreen,
      setLanguage,
      toggleTheme,
      goToSlide,
      nextSlide,
      prevSlide,
      toggleFullscreen,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
