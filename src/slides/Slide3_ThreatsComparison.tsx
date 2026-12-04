import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, Cpu, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide3_ThreatsComparison() {
  const { t } = useApp();
  const [mode, setMode] = useState<'legacy' | 'ai'>('ai');
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header + Interactive Legacy vs. AI Comparison Toggle */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-1.5">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
            {t.slide3.kicker}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
            {t.slide3.title}
          </h2>
          <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
            {t.slide3.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t.slide3.compareAriaLabel}
          className="inline-flex shrink-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-porcelain-100 dark:bg-obsidian-900 p-1 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'legacy'}
            onClick={() => setMode('legacy')}
            className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              mode === 'legacy'
                ? 'text-amber-800 dark:text-amber-300'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-50'
            }`}
          >
            {mode === 'legacy' && (
              <motion.span
                layoutId="soc-compare-pill"
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 rounded-md bg-white dark:bg-obsidian-800 shadow-sm ring-1 ring-amber-500/40"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.slide3.modeLegacy}</span>
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'ai'}
            onClick={() => setMode('ai')}
            className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              mode === 'ai'
                ? 'text-sky-800 dark:text-sky-300'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-50'
            }`}
          >
            {mode === 'ai' && (
              <motion.span
                layoutId="soc-compare-pill"
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 rounded-md bg-white dark:bg-obsidian-800 shadow-sm ring-1 ring-sky-500/40"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.slide3.modeAi}</span>
            </span>
          </button>
        </div>
      </div>

      {/* Recovered 4-Metric Benchmark Strip (1 Hero + 3 Neutral Supports) */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {t.slide3.metrics.map((metric, idx) => {
          const isPrimary = idx === 0;
          const activeValue = mode === 'ai' ? metric.aiValue : metric.legacyValue;
          const secondaryValue = mode === 'ai' ? metric.legacyValue : metric.aiValue;

          return (
            <div
              key={metric.label}
              className={`rounded-xl border p-4 transition-colors duration-200 shadow-sm ${
                isPrimary && mode === 'ai'
                  ? 'border-sky-500/50 bg-sky-500/8 dark:bg-sky-500/12'
                  : 'border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900/95'
              }`}
            >
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {metric.label}
              </p>
              <p
                className={`mt-1.5 font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight ${
                  mode === 'ai'
                    ? isPrimary
                      ? 'text-sky-700 dark:text-sky-300'
                      : 'text-slate-900 dark:text-slate-50'
                    : 'text-amber-700 dark:text-amber-300'
                }`}
              >
                {activeValue}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                {mode === 'ai'
                  ? `${metric.delta} (${secondaryValue})`
                  : `${t.slide3.modeAi}: ${secondaryValue}`}
              </p>
            </div>
          );
        })}
      </div>

      {/* Restored Structured Threat Vector Comparison Table */}
      <div className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900/95 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 px-5 py-3">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
            {t.slide3.vectorsTitle}
          </h3>
          <span
            dir="ltr"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            MITRE ATT&amp;CK®
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-porcelain-100/90 dark:bg-obsidian-950/60 text-xs font-bold text-slate-700 dark:text-slate-200">
                <th className="px-4 py-2.5 text-start font-bold">{t.slide3.tableHeaders.id}</th>
                <th className="px-4 py-2.5 text-start font-bold">{t.slide3.tableHeaders.vector}</th>
                <th className="px-4 py-2.5 text-start font-bold">{t.slide3.tableHeaders.legacy}</th>
                <th className="px-4 py-2.5 text-start font-bold">{t.slide3.tableHeaders.ai}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
              {t.slide3.vectors.map((vec) => (
                <tr
                  key={vec.code}
                  className="hover:bg-porcelain-50 dark:hover:bg-obsidian-850/70 transition-colors"
                >
                  <td
                    dir="ltr"
                    className="px-4 py-3 align-top font-mono text-xs font-bold tabular-nums text-sky-700 dark:text-sky-400 whitespace-nowrap text-start"
                  >
                    {vec.code}
                  </td>
                  <td className="px-4 py-3 align-top font-bold text-slate-900 dark:text-slate-50 min-w-[200px]">
                    {vec.name}
                  </td>
                  <td
                    className={`px-4 py-3 align-top text-xs font-medium leading-relaxed transition-colors ${
                      mode === 'legacy'
                        ? 'text-amber-800 dark:text-amber-200 bg-amber-500/6'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {vec.legacyGap}
                  </td>
                  <td
                    className={`px-4 py-3 align-top text-xs font-medium leading-relaxed transition-colors ${
                      mode === 'ai'
                        ? 'text-slate-900 dark:text-slate-50 bg-sky-500/6 font-semibold'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {vec.aiAdvantage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
