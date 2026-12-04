import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, Target, Terminal } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide2_GoalRoadmap() {
  const { t, nextSlide } = useApp();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-6 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1.5">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide2.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide2.title}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
          {t.slide2.subtitle}
        </p>
      </div>

      {/* Why We Are Here -> Target Objective Flow */}
      <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-11">
        <div className="lg:col-span-5 rounded-xl border border-amber-500/35 bg-amber-500/6 dark:bg-amber-500/10 p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300">
            <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.slide2.whyLabel}</span>
          </div>
          <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-sm">
            {t.slide2.whyText}
          </p>
        </div>

        <div className="lg:col-span-1 flex items-center justify-center py-1 lg:py-0">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-sky-600 dark:text-sky-400 shadow-sm">
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </span>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-sky-500/40 bg-sky-500/6 dark:bg-sky-500/12 p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-700 dark:text-sky-300">
            <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.slide2.goalLabel}</span>
          </div>
          <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-sm">
            {t.slide2.goalText}
          </p>
        </div>
      </div>

      {/* Connected 3-Horizon Strategic Trajectory */}
      <section aria-label={t.slide2.timelineTitle} className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
            {t.slide2.timelineTitle}
          </span>
        </div>

        <div className="relative">
          {/* Connecting progression rail */}
          <div className="hidden lg:block absolute top-8 left-6 right-6 h-0.5 bg-gradient-to-r from-sky-500/40 via-sky-500/80 to-emerald-500/80 rtl:bg-gradient-to-l" />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-end">
            {t.slide2.stages.map((item, idx) => {
              const elevationPadding =
                idx === 0 ? 'lg:mt-8' : idx === 1 ? 'lg:mt-4' : 'lg:mt-0';
              const isFinalStage = idx === 2;

              return (
                <motion.div
                  key={item.stage}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 0.25, delay: idx * 0.06 }}
                  className={`relative flex flex-col justify-between gap-3 rounded-xl border p-5 shadow-sm ${elevationPadding} ${
                    isFinalStage
                      ? 'border-emerald-500/45 bg-emerald-500/6 dark:bg-emerald-500/12'
                      : idx === 1
                        ? 'border-sky-500/45 bg-sky-500/6 dark:bg-sky-500/12'
                        : 'border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-6 items-center rounded-md px-2 font-mono text-[11px] font-bold ${
                          isFinalStage
                            ? 'bg-emerald-600 text-white'
                            : 'bg-sky-600 text-white'
                        }`}
                      >
                        {item.stage}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                        {item.tag}
                      </span>
                    </div>

                    {idx < 2 && (
                      <ArrowRight
                        className="hidden lg:block h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 dark:border-slate-800 pt-2.5 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {t.slide2.horizonLabel} {idx + 1}/3
                    </span>
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isFinalStage
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-sky-700 dark:text-sky-300'
                      }`}
                    >
                      {item.metric}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Forward Navigation (No cluttered footer/badges) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={nextSlide}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span>{t.slide2.ctaNext}</span>
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
        </button>

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500/60 hover:text-sky-700 dark:hover:text-sky-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <Terminal className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          <span>{t.slide2.ctaDashboard}</span>
        </Link>
      </div>
    </div>
  );
}
