import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Cpu, ShieldCheck, Target, Terminal } from 'lucide-react';
import { useApp } from '../context/AppContext';

const OBJ_ICONS = [Target, Cpu, ShieldCheck] as const;

export function Slide2_GoalRoadmap() {
  const { t, nextSlide } = useApp();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-6 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide2.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide2.title}
        </h2>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {t.slide2.subtitle}
        </p>
      </div>

      {/* Horizontal 3-Stage Objectives Arrow Diagram */}
      <section aria-label={t.slide2.objectivesTitle} className="space-y-2.5">
        <p className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
          {t.slide2.objectivesTitle}
        </p>

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-11 items-center">
          {t.slide2.objectives.map((obj, idx) => {
            const Icon = OBJ_ICONS[idx] ?? Target;
            const isMiddle = idx === 1;
            return (
              <div
                key={obj.step}
                className={`${idx < 2 ? 'lg:col-span-4 flex items-center gap-2' : 'lg:col-span-3 flex items-center'}`}
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 0.2, delay: idx * 0.05 }}
                  className={`flex-1 rounded-xl border p-4 shadow-sm ${
                    isMiddle
                      ? 'border-sky-500/55 bg-sky-500/10 dark:bg-sky-500/15'
                      : idx === 2
                        ? 'border-emerald-500/45 bg-emerald-500/8 dark:bg-emerald-500/12'
                        : 'border-amber-500/45 bg-amber-500/8 dark:bg-amber-500/12'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      dir="ltr"
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-xs font-bold ${
                        isMiddle
                          ? 'bg-sky-600 text-white'
                          : idx === 2
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-600 text-white'
                      }`}
                    >
                      {obj.step}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        isMiddle
                          ? 'text-sky-600 dark:text-sky-400'
                          : idx === 2
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-600 dark:text-amber-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-slate-50">
                    {obj.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {obj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-300/80 dark:border-slate-700 bg-white/90 dark:bg-obsidian-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {idx < 2 && (
                  <ArrowRight
                    className="hidden lg:block h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400 rtl:rotate-180"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Connected 3-Phase Evolution Horizon Rail */}
      <section aria-label={t.slide2.roadmapTitle} className="space-y-2.5">
        <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
          {t.slide2.roadmapTitle}
        </span>

        <div className="relative rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {t.slide2.stages.map((item, idx) => {
              const isFinal = idx === 2;
              return (
                <div
                  key={item.stage}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/80 px-4 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white ${
                          isFinal ? 'bg-emerald-600' : 'bg-sky-600'
                        }`}
                      >
                        {item.stage}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                      {item.title}
                    </p>
                  </div>

                  <span
                    className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                      isFinal
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-sky-700 dark:text-sky-300'
                    }`}
                  >
                    {item.metric}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Forward Navigation */}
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
