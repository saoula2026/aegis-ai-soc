import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BarChart3, BrainCircuit, Clock, Cpu, FileSearch, GitCommitHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';

const STAGE_ICONS = [FileSearch, BrainCircuit, GitCommitHorizontal, BarChart3] as const;

export function Slide4_Pipeline() {
  const { t } = useApp();
  const [selectedIdx, setSelectedIdx] = useState<number>(3);
  const shouldReduceMotion = useReducedMotion();
  const activeStage = t.slide4.stages[selectedIdx] ?? t.slide4.stages[0];

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide4.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide4.title}
        </h2>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {t.slide4.subtitle}
        </p>
      </div>

      {/* Pure Visual 4-Stage Unified Pipeline Flowchart */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
            {t.slide4.pipelineTitle}
          </span>
          <span dir="ltr" className="font-mono text-xs font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
            {t.slide4.budgetSla}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-11 items-stretch">
          {t.slide4.stages.map((stage, idx) => {
            const active = idx === selectedIdx;
            const Icon = STAGE_ICONS[idx] ?? Cpu;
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
                      : 'border-slate-300/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/95 hover:border-slate-400 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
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
                      <Icon className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                    </div>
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

                  <div className="mt-2 flex flex-wrap gap-1">
                    {stage.subNodes.map((sub) => (
                      <span
                        key={sub}
                        className="rounded border border-slate-300/80 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:text-slate-200"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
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

      {/* Bottom Signal Flow + Visual SHAP Attribution Bar Chart (Zero Paragraphs) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch">
        {/* Left 7 cols: Active Node Signal Strip + Equation + Latency Distribution */}
        <motion.div
          key={activeStage.step}
          initial={shouldReduceMotion ? false : { opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.15 }}
          className="lg:col-span-7 rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 p-5 shadow-sm flex flex-col justify-between gap-4"
        >
          {/* Input -> Stage -> Output visual signal strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/75 px-3.5 py-2.5">
            <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
              {activeStage.inputTag}
            </span>
            <ArrowRight className="h-4 w-4 text-sky-600 dark:text-sky-400 rtl:rotate-180" aria-hidden="true" />
            <span className="font-display text-sm font-bold text-sky-700 dark:text-sky-300">
              {activeStage.name}
            </span>
            <ArrowRight className="h-4 w-4 text-emerald-600 dark:text-emerald-400 rtl:rotate-180" aria-hidden="true" />
            <span className="rounded bg-emerald-500/12 px-2 py-0.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
              {activeStage.outputTag}
            </span>
          </div>

          {/* Mathematical Formulation */}
          <div
            dir="ltr"
            className="rounded-lg border border-slate-800 bg-[#0B1120] px-4 py-3.5 font-mono text-sm font-semibold text-sky-300 text-center"
          >
            {activeStage.formula}
          </div>

          {/* Micro-latency proportion bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>{t.slide4.budgetLabel}</span>
              <span dir="ltr" className="font-mono tabular-nums text-sky-700 dark:text-sky-300">
                {activeStage.latency} / 28.4 ms
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-porcelain-200 dark:bg-obsidian-800 flex gap-0.5">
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

        {/* Right 5 cols: Visual SHAP Feature Attribution Horizontal Bar Chart */}
        <div className="lg:col-span-5 rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 p-5 shadow-sm flex flex-col justify-between gap-3">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span>{t.slide4.shapVisualTitle}</span>
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              {t.slide4.shapVisualSubtitle}
            </p>
          </div>

          <div className="space-y-3">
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
                  <div className="h-2.5 w-full rounded-full bg-porcelain-200 dark:bg-obsidian-800 overflow-hidden">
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
      </div>
    </div>
  );
}
