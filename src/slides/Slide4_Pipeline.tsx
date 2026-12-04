import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BarChart3, BrainCircuit, CheckCircle2, Clock, Layers, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide4_Pipeline() {
  const { t } = useApp();
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();
  const activeStage = t.slide4.stages[selectedIdx] ?? t.slide4.stages[0];

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1.5">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide4.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide4.title}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200">
          {t.slide4.subtitle}
        </p>
      </div>

      {/* Unified Horizontal Connected 4-Stage Pipeline Flow */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          {t.slide4.pipelineTitle}
        </p>
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-11 items-stretch">
          {t.slide4.stages.map((stage, idx) => {
            const active = idx === selectedIdx;
            return (
              <div
                key={stage.step}
                className={`${idx < 3 ? 'lg:col-span-3 flex items-center gap-2' : 'lg:col-span-2 flex items-center'}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={active}
                  className={`flex-1 h-full text-start rounded-xl border p-3.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    active
                      ? 'border-sky-500 bg-sky-500/10 dark:bg-sky-500/15 shadow-sm'
                      : 'border-slate-300/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/90 hover:border-slate-400 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      dir="ltr"
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold tabular-nums ${
                        active
                          ? 'bg-sky-600 text-white'
                          : 'bg-porcelain-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      dir="ltr"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold tabular-nums text-slate-600 dark:text-slate-300"
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {stage.latency}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-xs font-bold text-slate-900 dark:text-slate-50 sm:text-sm">
                    {stage.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {stage.outputTag}
                  </p>
                </button>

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
      </div>

      {/* Stage Deep-Dive + Visual SHAP Feature Attribution Diagram */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.step}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.18 }}
              className="h-full rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50 sm:text-lg">
                      <span dir="ltr">{activeStage.step}</span> · {activeStage.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-porcelain-100 dark:bg-obsidian-850 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <Layers className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    {activeStage.model}
                  </span>
                </div>

                {/* Mathematical Formulation (Always LTR) */}
                <div
                  dir="ltr"
                  className="mt-4 rounded-lg border border-slate-800 bg-[#0B1120] px-4 py-3 font-mono text-sm font-medium text-sky-300"
                >
                  {activeStage.formula}
                </div>

                <p className="mt-3.5 text-xs font-medium leading-relaxed text-slate-800 dark:text-slate-200 sm:text-sm">
                  {activeStage.detail}
                </p>
              </div>

              {/* Micro-latency budget bar */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  <span>{t.slide4.budgetLabel}</span>
                  <span dir="ltr" className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                    {t.slide4.budgetSla}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-porcelain-200 dark:bg-obsidian-800 flex gap-0.5">
                  {t.slide4.stages.map((s, idx) => (
                    <div
                      key={s.step}
                      className={`h-full transition-colors duration-200 ${
                        idx === selectedIdx
                          ? 'bg-sky-600 dark:bg-sky-500'
                          : 'bg-slate-400/60 dark:bg-slate-700'
                      }`}
                      style={{ width: idx === 0 ? '14%' : idx === 1 ? '26%' : idx === 2 ? '30%' : '30%' }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right 5 cols: Visual SHAP Attribution Mini-Diagram + XAI Trust Note */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 p-4 shadow-sm space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{t.slide4.shapVisualTitle}</span>
                </h4>
                <p className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  {t.slide4.shapVisualSubtitle}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {t.slide4.shapExampleDrivers.map((driver, i) => {
                const pct = Math.min((driver.weight / 0.5) * 100, 100);
                return (
                  <div key={driver.feature} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span dir="ltr" className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100 truncate">
                        {driver.feature} <span className="text-slate-500 dark:text-slate-400">({driver.tag})</span>
                      </span>
                      <span
                        dir="ltr"
                        className={`font-mono text-[11px] font-bold tabular-nums shrink-0 ${
                          i === 0 ? 'text-rose-700 dark:text-rose-400' : 'text-sky-700 dark:text-sky-300'
                        }`}
                      >
                        +{driver.weight.toFixed(2)}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-porcelain-200 dark:bg-obsidian-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${i === 0 ? 'bg-rose-500' : 'bg-sky-500'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-emerald-500/35 bg-emerald-500/6 dark:bg-emerald-500/12 p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <div>
                <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                  <span>{t.slide4.xaiNoteTitle}</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                </h4>
                <p className="mt-1 text-xs font-medium leading-relaxed text-slate-800 dark:text-slate-200 sm:text-sm">
                  {t.slide4.xaiNoteBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
