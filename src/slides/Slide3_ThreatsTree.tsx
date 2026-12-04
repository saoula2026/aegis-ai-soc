import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, ArrowRight, Cpu, GitBranch, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide3_ThreatsTree() {
  const { t, dir } = useApp();
  const [activeRow, setActiveRow] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1.5">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide3.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide3.title}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200">
          {t.slide3.subtitle}
        </p>
      </div>

      {/* Visual Causal Tree: Root -> Attack Vector -> AI Detection -> Remediation */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
        {/* Root Node (Desktop Left / Start) */}
        <div className="lg:col-span-2 flex items-center justify-center">
          <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-500/45 bg-sky-500/10 px-3 py-4 text-center shadow-sm">
            <GitBranch className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span className="font-display text-xs font-bold text-slate-900 dark:text-slate-50">
              {t.slide3.treeRootLabel}
            </span>
          </div>
        </div>

        {/* 3 Causal Branches (10 cols) */}
        <div className="lg:col-span-10 space-y-2.5">
          {/* Column Headers */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-3 px-2 text-xs font-bold text-slate-700 dark:text-slate-300">
            <div className="lg:col-span-4 flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <span>{t.slide3.treeAttackHeader}</span>
            </div>
            <div className="lg:col-span-4 flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>{t.slide3.treeAiHeader}</span>
            </div>
            <div className="lg:col-span-4 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t.slide3.treeFixHeader}</span>
            </div>
          </div>

          {t.slide3.causalMappings.map((item, idx) => {
            const isSelected = idx === activeRow;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveRow(idx)}
                aria-pressed={isSelected}
                className={`w-full text-start grid grid-cols-1 items-center gap-3 rounded-xl border p-3.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 lg:grid-cols-12 ${
                  isSelected
                    ? 'border-sky-500/60 bg-sky-500/6 dark:bg-sky-500/12 shadow-sm'
                    : 'border-slate-300/90 dark:border-slate-800 bg-white/95 dark:bg-obsidian-900/90 hover:border-slate-400 dark:hover:border-slate-700'
                }`}
              >
                {/* Branch 1: Threat Vector */}
                <div className="lg:col-span-4 rounded-lg border border-rose-500/30 bg-rose-500/6 dark:bg-rose-500/12 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                      {item.attackTitle}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[11px] font-bold text-rose-700 dark:text-rose-400 shrink-0"
                    >
                      {item.id}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                    {item.attackDetail}
                  </p>
                </div>

                {/* Branch 2: AI Detection Node with connector arrow */}
                <div className="lg:col-span-4 flex items-center gap-2">
                  <span className="hidden lg:inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-sky-600 dark:text-sky-400">
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </span>
                  <div className="relative flex-1 rounded-lg border border-sky-500/35 bg-sky-500/8 dark:bg-sky-500/12 p-3 text-center">
                    <span className="font-display text-xs font-bold text-sky-800 dark:text-sky-300 sm:text-sm">
                      {item.aiLayer}
                    </span>
                    {!shouldReduceMotion && isSelected && (
                      <motion.span
                        animate={{
                          x: dir === 'rtl' ? [10, -10] : [-10, 10],
                          opacity: [0.4, 1, 0.4],
                        }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="mt-1.5 mx-auto block h-1 w-8 rounded-full bg-sky-500"
                      />
                    )}
                  </div>
                  <span className="hidden lg:inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-emerald-600 dark:text-emerald-400">
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>

                {/* Branch 3: Remediation */}
                <div className="lg:col-span-4 rounded-lg border border-emerald-500/30 bg-emerald-500/6 dark:bg-emerald-500/12 p-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                      {item.fixTitle}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                    {item.fixDetail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Comparison Strip: Traditional SOC vs. AI-Enhanced Defense */}
      <div className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900/95 px-4 py-3.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
          <span className="font-display text-xs font-bold text-slate-900 dark:text-slate-50">
            {t.slide3.comparisonTitle}
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              {t.slide3.modeLegacy}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-sky-500" />
              {t.slide3.modeAi}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {t.slide3.comparisonMetrics.map((metric) => (
            <div key={metric.label} className="space-y-0.5">
              <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                {metric.label}
              </p>
              <div className="flex flex-wrap items-baseline gap-2 tabular-nums">
                <span className="font-mono text-xs font-medium text-amber-700 dark:text-amber-300">
                  {metric.legacyValue}
                </span>
                <span className="text-slate-400 dark:text-slate-500">→</span>
                <span className="font-display text-base font-bold text-sky-700 dark:text-sky-400">
                  {metric.aiValue}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
