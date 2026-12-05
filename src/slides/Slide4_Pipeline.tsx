import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Clock,
  Cpu,
  FileSearch,
  GitCommitHorizontal,
  Timer,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const STAGE_ICONS = [FileSearch, BrainCircuit, GitCommitHorizontal, BarChart3] as const;

const STAGE_COLORS = [
  {
    border: 'border-slate-300/90 dark:border-slate-700',
    badge: 'bg-slate-700 text-white dark:bg-slate-600',
    bar: 'bg-slate-500 dark:bg-slate-400',
    icon: 'text-slate-700 dark:text-slate-300',
  },
  {
    border: 'border-sky-500/45',
    badge: 'bg-sky-600 text-white',
    bar: 'bg-sky-500',
    icon: 'text-sky-600 dark:text-sky-400',
  },
  {
    border: 'border-indigo-500/45',
    badge: 'bg-indigo-600 text-white',
    bar: 'bg-indigo-500',
    icon: 'text-indigo-600 dark:text-indigo-400',
  },
  {
    border: 'border-emerald-500/45',
    badge: 'bg-emerald-600 text-white',
    bar: 'bg-emerald-500',
    icon: 'text-emerald-600 dark:text-emerald-400',
  },
] as const;

export function Slide4_Pipeline() {
  const { t } = useApp();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex h-full w-full max-w-[94vw] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header + Total SLA Badge */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }}
        className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between"
      >
        <div className="min-w-0 space-y-1">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
            {t.slide4.kicker}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
            {t.slide4.title}
          </h2>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200 sm:text-base">
            {t.slide4.subtitle}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/45 bg-emerald-500/12 px-4 py-2 font-mono text-xs sm:text-sm font-bold tabular-nums text-emerald-800 dark:text-emerald-300 shrink-0">
          <Timer className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.slide4.budgetLabel}:</span>
          <span dir="ltr">{t.slide4.budgetSla}</span>
        </div>
      </motion.div>

      {/* Top Half: 4-Stage Visual Transformation Pipeline (Zero Button Clutter) */}
      <section aria-label={t.slide4.pipelineTitle} className="space-y-2">
        <span className="font-mono text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300">
          {t.slide4.pipelineTitle}
        </span>

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-11 items-stretch">
          {t.slide4.stages.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx] ?? Cpu;
            const palette = STAGE_COLORS[idx] ?? STAGE_COLORS[1];
            return (
              <div
                key={stage.step}
                className={`${idx < 3 ? 'lg:col-span-3 flex items-center gap-2' : 'lg:col-span-2 flex items-center'}`}
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 0.26, delay: 0.05 + idx * 0.05 }}
                  className={`flex-1 h-full flex flex-col justify-between gap-3 rounded-2xl border bg-white/95 dark:bg-obsidian-900/95 p-5 lg:p-6 shadow-sm ${palette.border}`}
                >
                  {/* Step + Icon + Latency Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        dir="ltr"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold tabular-nums ${palette.badge}`}
                      >
                        {stage.step}
                      </span>
                      <Icon className={`h-4 w-4 shrink-0 ${palette.icon}`} aria-hidden="true" />
                    </div>
                    <span
                      dir="ltr"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums text-slate-700 dark:text-slate-200"
                    >
                      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {stage.latency}
                    </span>
                  </div>

                  {/* Title + Subnodes */}
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 sm:text-base leading-snug">
                      {stage.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {stage.subNodes.map((sub) => (
                        <span
                          key={sub}
                          className="rounded border border-slate-300/75 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Mathematical Formula Pill */}
                  <div
                    dir="ltr"
                    className="rounded-lg border border-slate-800/80 bg-[#0B1120] px-2.5 py-2 text-center font-mono text-[11px] sm:text-xs font-semibold text-sky-300 truncate"
                    title={stage.formula}
                  >
                    {stage.formula}
                  </div>

                  {/* Input -> Output Flow Strip */}
                  <div className="flex items-center justify-between gap-1 text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300">
                    <span className="truncate">{stage.inputTag}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400 rtl:rotate-180" aria-hidden="true" />
                    <span className="truncate font-bold text-emerald-700 dark:text-emerald-300">{stage.outputTag}</span>
                  </div>
                </motion.div>

                {idx < 3 && (
                  <ArrowRight
                    className="hidden lg:block h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400 rtl:rotate-180"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Half: Latency Budget Waterfall (Left) + Visual XAI / SHAP Attribution Chart (Right) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch">
        {/* Left 6 cols: Per-Stage Latency Budget Waterfall */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, delay: 0.14 }}
          className="lg:col-span-6 flex flex-col justify-between gap-3 rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span>{t.slide4.waterfallTitle}</span>
            </h3>
            <span className="rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-0.5 font-mono text-[11px] font-bold text-sky-800 dark:text-sky-300">
              {t.slide4.bridgePill}
            </span>
          </div>

          {/* Stacked Proportion Bar */}
          <div className="space-y-3">
            <div className="flex h-4 w-full overflow-hidden rounded-full bg-porcelain-200 dark:bg-obsidian-800 gap-0.5 p-0.5">
              {t.slide4.stages.map((s, idx) => {
                const palette = STAGE_COLORS[idx] ?? STAGE_COLORS[1];
                return (
                  <motion.div
                    key={s.step}
                    initial={shouldReduceMotion ? false : { width: '0%' }}
                    animate={{ width: `${s.sharePct}%` }}
                    transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, delay: 0.18 + idx * 0.06 }}
                    className={`h-full first:rounded-s-full last:rounded-e-full ${palette.bar}`}
                    title={`${s.name}: ${s.latency}`}
                  />
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {t.slide4.stages.map((s, idx) => {
                const palette = STAGE_COLORS[idx] ?? STAGE_COLORS[1];
                return (
                  <div
                    key={s.step}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/75 px-3 py-2"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        <span className={`h-2 w-2 rounded-full ${palette.bar}`} />
                        {s.step}
                      </span>
                      <span dir="ltr" className="font-mono text-[11px] font-bold tabular-nums text-sky-700 dark:text-sky-300">
                        {s.latency}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {s.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right 6 cols: Visual SHAP Attribution Horizontal Bar Chart */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, delay: 0.18 }}
          className="lg:col-span-6 flex flex-col justify-between gap-3 rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span>{t.slide4.shapVisualTitle}</span>
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                {t.slide4.shapVisualSubtitle}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {t.slide4.shapExampleDrivers.map((driver, i) => {
              const pct = Math.min((driver.weight / 0.5) * 100, 100);
              return (
                <div key={driver.feature} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span dir="ltr" className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                      {driver.feature}{' '}
                      <span className="text-slate-500 dark:text-slate-400">({driver.tag})</span>
                    </span>
                    <span
                      dir="ltr"
                      className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                        i === 0 ? 'text-rose-700 dark:text-rose-400' : 'text-sky-700 dark:text-sky-300'
                      }`}
                    >
                      +{driver.weight.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-porcelain-200 dark:bg-obsidian-800 overflow-hidden">
                    <motion.div
                      initial={shouldReduceMotion ? false : { width: '0%' }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, delay: 0.2 + i * 0.06 }}
                      className={`h-full rounded-full ${i === 0 ? 'bg-rose-500' : 'bg-sky-500'}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
