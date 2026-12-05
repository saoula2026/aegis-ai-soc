import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TOTAL_SLIDES, useApp } from '../../context/AppContext';

export function SlideNavigation() {
  const { activeSlide, goToSlide, nextSlide, prevSlide, t } = useApp();

  const currentMeta = t.slidesMeta[activeSlide];
  const progressPercent = ((activeSlide + 1) / TOTAL_SLIDES) * 100;

  return (
    <footer className="sticky bottom-0 z-30 border-t border-slate-300/90 dark:border-slate-800 bg-white/95 dark:bg-obsidian-950/95 backdrop-blur-md">
      {/* Top hairline progress track */}
      <div className="h-0.5 w-full bg-slate-200 dark:bg-slate-800/90">
        <div
          className="h-full bg-sky-600 dark:bg-sky-500 transition-[width] duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex w-full max-w-[96vw] items-center justify-between gap-4 py-3 px-6 sm:px-10">
        {/* Slide counter & active title */}
        <div className="flex items-center gap-3 min-w-0">
          <span
            dir="ltr"
            className="font-mono text-xs sm:text-sm font-bold tabular-nums text-sky-700 dark:text-sky-400"
          >
            {String(activeSlide + 1).padStart(2, '0')} / {String(TOTAL_SLIDES).padStart(2, '0')}
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
          <span className="truncate text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
            {currentMeta?.shortTitle}
          </span>
        </div>

        {/* Clickable slide segment indicators */}
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label={t.nav.slideSelectorLabel}
        >
          {t.slidesMeta.map((slide, idx) => {
            const active = idx === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${t.nav.slideLabel} ${idx + 1}: ${slide.shortTitle}`}
                title={`${String(idx + 1).padStart(2, '0')} · ${slide.shortTitle}`}
                onClick={() => goToSlide(idx)}
                className={`h-2.5 rounded-full transition-[width,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? 'w-8 bg-sky-600 dark:bg-sky-500'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-500 dark:bg-slate-700 dark:hover:bg-slate-500'
                }`}
              />
            );
          })}
        </div>

        {/* Keyboard hint + Next/Prev arrows */}
        <div className="flex items-center gap-2">
          <span className="hidden lg:inline text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 me-2">
            {t.nav.keyboardHint}
          </span>
          <button
            type="button"
            onClick={prevSlide}
            disabled={activeSlide === 0}
            aria-label={t.nav.prevSlide}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-slate-800 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            disabled={activeSlide === TOTAL_SLIDES - 1}
            aria-label={t.nav.nextSlide}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-slate-800 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
