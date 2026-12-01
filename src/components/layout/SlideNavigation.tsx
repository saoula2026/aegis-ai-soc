import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TOTAL_SLIDES, useApp } from '../../context/AppContext';

export function SlideNavigation() {
  const { activeSlide, goToSlide, nextSlide, prevSlide, dir, t } = useApp();

  const currentMeta = t.slidesMeta[activeSlide];
  const progressPercent = ((activeSlide + 1) / TOTAL_SLIDES) * 100;

  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <footer className="sticky bottom-0 z-30 border-t border-slate-200/90 dark:border-slate-800/80 bg-white/90 dark:bg-obsidian-950/90 backdrop-blur-md">
      {/* Top hairline progress track */}
      <div className="h-0.5 w-full bg-slate-200 dark:bg-slate-800/90">
        <div
          className="h-full bg-sky-500 transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex h-13 max-w-[1440px] items-center justify-between gap-4 px-4 py-2 sm:px-6">
        {/* Slide counter & active title */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-semibold tabular-nums text-sky-600 dark:text-sky-400">
            {String(activeSlide + 1).padStart(2, '0')} / {String(TOTAL_SLIDES).padStart(2, '0')}
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
          <span className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
            {currentMeta?.shortTitle}
          </span>
        </div>

        {/* Clickable slide segment indicators */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide selector">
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
                className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? 'w-7 bg-sky-500'
                    : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-500'
                }`}
              />
            );
          })}
        </div>

        {/* Keyboard hint + Next/Prev arrows */}
        <div className="flex items-center gap-2">
          <span className="hidden lg:inline text-[11px] text-slate-400 dark:text-slate-500 me-2">
            {t.nav.keyboardHint}
          </span>
          <button
            type="button"
            onClick={prevSlide}
            disabled={activeSlide === 0}
            aria-label={t.nav.prevSlide}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 text-slate-700 dark:text-slate-300 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <PrevIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            disabled={activeSlide === TOTAL_SLIDES - 1}
            aria-label={t.nav.nextSlide}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 text-slate-700 dark:text-slate-300 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <NextIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
