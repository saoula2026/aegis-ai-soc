import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText,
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

  const navItems = [
    { path: '/', label: t.nav.presentation, icon: Presentation },
    { path: '/dashboard', label: t.nav.dashboard, icon: ShieldAlert },
    { path: '/reports', label: t.nav.reports, icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-40 h-14 w-full border-b border-slate-200/90 dark:border-slate-800/80 bg-white/85 dark:bg-obsidian-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* University crest & Brand identity */}
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white p-0.5 ring-1 ring-slate-200 dark:ring-slate-700/80 shadow-sm">
            <img
              src="/assets/univ-tissemsilt-logo.png"
              alt={t.meta.university}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {t.meta.brand}
            </span>
            <span className="hidden sm:inline-block text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
              {t.meta.university}
            </span>
          </div>
        </Link>

        {/* Primary route switcher */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-porcelain-100/70 dark:bg-obsidian-900/70 p-1"
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex items-center gap-1.5 rounded-md px-2.5 sm:px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? 'text-sky-700 dark:text-sky-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="top-nav-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-obsidian-800 shadow-sm ring-1 ring-slate-200/80 dark:ring-slate-700/80"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                <span className="relative z-10 hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Language, Theme & Fullscreen controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center rounded-lg border border-slate-200/80 dark:border-slate-800 bg-porcelain-100/60 dark:bg-obsidian-900/70 p-0.5"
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
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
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
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-obsidian-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:text-sky-600 dark:hover:text-sky-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? t.nav.fullscreenExit : t.nav.fullscreenEnter}
            aria-label={isFullscreen ? t.nav.fullscreenExit : t.nav.fullscreenEnter}
            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-obsidian-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:text-sky-600 dark:hover:text-sky-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
