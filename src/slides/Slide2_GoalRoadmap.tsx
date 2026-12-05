import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, Cpu, Milestone, ShieldCheck, Target } from 'lucide-react';
import { useApp } from '../context/AppContext';

const OBJ_ICONS = [Target, Cpu, ShieldCheck] as const;

export function Slide2_GoalRoadmap() {
  const { t } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const accentStyles = [
    {
      card: 'border-amber-500/45 bg-white/95 dark:bg-obsidian-900/95',
      badge: 'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-300',
      stepBg: 'bg-amber-600 text-white',
      icon: 'text-amber-600 dark:text-amber-400',
    },
    {
      card: 'border-sky-500/55 bg-white/95 dark:bg-obsidian-900/95',
      badge: 'border-sky-500/35 bg-sky-500/10 text-sky-800 dark:text-sky-300',
      stepBg: 'bg-sky-600 text-white',
      icon: 'text-sky-600 dark:text-sky-400',
    },
    {
      card: 'border-emerald-500/45 bg-white/95 dark:bg-obsidian-900/95',
      badge: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300',
      stepBg: 'bg-emerald-600 text-white',
      icon: 'text-emerald-600 dark:text-emerald-400',
    },
  ];

  return (
    <div className="mx-auto flex h-full w-full max-w-[94vw] flex-col justify-center gap-6 px-4 py-5 sm:px-8">
      {/* Header */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }}
        className="w-full space-y-1.5"
      >
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide2.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide2.title}
        </h2>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 sm:text-base">
          {t.slide2.subtitle}
        </p>
      </motion.div>

      {/* Top Band: Horizontal 3-Stage Objectives Pipeline */}
      <section aria-label={t.slide2.objectivesTitle} className="space-y-2.5">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300">
            {t.slide2.objectivesTitle}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-11 items-stretch">
          {t.slide2.objectives.map((obj, idx) => {
            const Icon = OBJ_ICONS[idx] ?? Target;
            const style = accentStyles[idx] ?? accentStyles[1];
            return (
              <div
                key={obj.step}
                className={`${idx < 2 ? 'lg:col-span-4 flex items-center gap-2' : 'lg:col-span-3 flex items-center'}`}
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 0.26, delay: 0.05 + idx * 0.06 }}
                  className={`flex-1 h-full flex flex-col justify-between gap-3.5 rounded-2xl border p-6 lg:p-7 shadow-sm ${style.card}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        dir="ltr"
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold shadow-sm ${style.stepBg}`}
                      >
                        {obj.step}
                      </span>
                      <span className={`rounded-full border px-3 py-0.5 font-mono text-[11px] font-bold ${style.badge}`}>
                        {obj.badge}
                      </span>
                    </div>
                    <Icon className={`h-5 w-5 shrink-0 ${style.icon}`} aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 sm:text-xl">
                    {obj.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {obj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-300/80 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-3 py-1 font-mono text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200"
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

      {/* Bottom Band: Connected 3-Phase Evolution Horizon Rail */}
      <motion.section
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, delay: 0.16 }}
        aria-label={t.slide2.roadmapTitle}
        className="rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Milestone className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs sm:text-sm font-bold tracking-wide text-slate-800 dark:text-slate-100">
              {t.slide2.roadmapTitle}
            </span>
          </div>
          <span className="inline-flex items-center rounded-full border border-sky-500/40 bg-sky-500/10 px-3.5 py-1 font-mono text-[11px] font-bold text-sky-800 dark:text-sky-300">
            {t.slide2.bridgePill}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-11 items-center">
          {t.slide2.stages.map((item, idx) => {
            const isFinal = idx === 2;
            return (
              <div
                key={item.stage}
                className={`${idx < 2 ? 'lg:col-span-4 flex items-center gap-2' : 'lg:col-span-3 flex items-center'}`}
              >
                <div
                  className={`flex-1 flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 ${
                    isFinal
                      ? 'border-emerald-500/40 bg-emerald-500/8 dark:bg-emerald-500/12'
                      : 'border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/80'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold text-white ${
                          isFinal ? 'bg-emerald-600' : 'bg-sky-600'
                        }`}
                      >
                        {item.stage}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-bold text-slate-900 dark:text-slate-50 sm:text-base">
                      {item.title}
                    </p>
                  </div>

                  <span
                    dir="auto"
                    className={`rounded-full border px-3 py-1 font-mono text-xs sm:text-sm font-bold tabular-nums shrink-0 ${
                      isFinal
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                        : 'border-sky-500/35 bg-sky-500/12 text-sky-800 dark:text-sky-300'
                    }`}
                  >
                    {item.metric}
                  </span>
                </div>

                {idx < 2 && (
                  <ArrowRight
                    className="hidden lg:block h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
