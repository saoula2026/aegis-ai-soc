import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Maximize2,
  Minimize2,
  Moon,
  Presentation,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../data/translations';

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'AR' },
];

export function TopControlBar() {
  const { language, setLanguage, theme, toggleTheme, isFullscreen, toggleFullscreen, t } = useApp();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const navItems = [
    { path: '/dashboard', label: t.nav.dashboard, icon: ShieldAlert },
    { path: '/presentation', label: t.nav.presentation, icon: Presentation },
  ];

  return (
    <header className="sticky top-0 z-40 h-14 w-full border-b border-slate-300/90 dark:border-slate-800 bg-white/95 dark:bg-obsidian-950/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* University of Tissemsilt crest & Brand identity */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <div className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1 ring-1 ring-slate-300 dark:ring-slate-500/80 shadow-sm">
            <img
              src="/assets/univ-tissemsilt-logo.png"
              alt={t.meta.university}
              width={40}
              height={34}
              fetchPriority="high"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate">
              {t.meta.brand}
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mt-0.5 truncate">
              {t.meta.universityShort}
            </span>
          </div>
        </Link>

        {/* Primary route switcher (SOC Console + Presentation Slides) */}
        <nav
          aria-label={t.nav.primaryNavLabel}
          className="flex items-center gap-1 rounded-lg border border-slate-300/90 dark:border-slate-800 bg-porcelain-100/90 dark:bg-obsidian-900/90 p-1"
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex items-center gap-1.5 rounded-md px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? 'text-sky-700 dark:text-sky-300'
                    : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="top-nav-indicator"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-md bg-white dark:bg-obsidian-800 shadow-sm ring-1 ring-slate-300/80 dark:ring-slate-600/80"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="relative z-10 hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Language, Theme & Fullscreen controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="flex items-center rounded-lg border border-slate-300/90 dark:border-slate-800 bg-porcelain-100/80 dark:bg-obsidian-900/90 p-0.5"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-pressed={active}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    active
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-50'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-slate-800 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? t.nav.fullscreenExit : t.nav.fullscreenEnter}
            aria-label={isFullscreen ? t.nav.fullscreenExit : t.nav.fullscreenEnter}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-slate-800 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
