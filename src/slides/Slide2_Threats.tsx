import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Cpu, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide2_Threats() {
  const { t } = useApp();
  const [mode, setMode] = useState<'legacy' | 'ai'>('ai');

  return (
    <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center gap-6 px-4 py-6 sm:px-8">
      {/* Header + Interactive Mode Comparison Toggle */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
            {t.slide2.kicker}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
            {t.slide2.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {t.slide2.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="SOC comparison mode"
          className="inline-flex shrink-0 rounded-lg border border-slate-200 dark:border-slate-800 bg-porcelain-100 dark:bg-obsidian-900 p-1 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'legacy'}
            onClick={() => setMode('legacy')}
            className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              mode === 'legacy'
                ? 'text-amber-700 dark:text-amber-300'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {mode === 'legacy' && (
              <motion.span
                layoutId="soc-compare-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-md bg-white dark:bg-obsidian-800 shadow-sm ring-1 ring-amber-500/30"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t.slide2.modeLegacy}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'ai'}
            onClick={() => setMode('ai')}
            className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              mode === 'ai'
                ? 'text-sky-700 dark:text-sky-300'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {mode === 'ai' && (
              <motion.span
                layoutId="soc-compare-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-md bg-white dark:bg-obsidian-800 shadow-sm ring-1 ring-sky-500/30"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5" />
              {t.slide2.modeAi}
            </span>
          </button>
        </div>
      </div>

      {/* Asymmetric Metric Benchmark Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.slide2.metrics.map((metric, idx) => {
          const isPrimary = idx === 0;
          const activeValue = mode === 'ai' ? metric.aiValue : metric.legacyValue;
          const secondaryValue = mode === 'ai' ? metric.legacyValue : metric.aiValue;

          return (
            <div
              key={metric.label}
              className={`rounded-xl border p-4 transition-colors duration-200 ${
                isPrimary && mode === 'ai'
                  ? 'border-sky-500/40 bg-sky-500/5 dark:bg-sky-500/10'
                  : 'border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/85'
              }`}
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {metric.label}
              </p>
              <p
                className={`mt-2 font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight ${
                  mode === 'ai'
                    ? isPrimary
                      ? 'text-sky-600 dark:text-sky-400'
                      : 'text-slate-900 dark:text-slate-50'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {activeValue}
              </p>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {mode === 'ai' ? metric.delta : `vs AEGIS: ${secondaryValue}`}
              </p>
            </div>
          );
        })}
      </div>

      {/* Structured Threat Vector Comparison Table */}
      <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/85 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 px-5 py-3">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.slide2.vectorsTitle}
          </h3>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            MITRE ATT&amp;CK®
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200/70 dark:border-slate-800/80 bg-porcelain-50/70 dark:bg-obsidian-950/40 text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="px-5 py-2.5 text-start font-medium">ID</th>
                <th className="px-5 py-2.5 text-start font-medium">Vector</th>
                <th className="px-5 py-2.5 text-start font-medium">{t.slide2.modeLegacy}</th>
                <th className="px-5 py-2.5 text-start font-medium">{t.slide2.modeAi}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
              {t.slide2.vectors.map((vec) => (
                <tr
                  key={vec.code}
                  className="hover:bg-porcelain-50/60 dark:hover:bg-obsidian-850/60 transition-colors"
                >
                  <td className="px-5 py-3 align-top font-mono text-xs font-semibold tabular-nums text-sky-600 dark:text-sky-400 whitespace-nowrap">
                    {vec.code}
                  </td>
                  <td className="px-5 py-3 align-top font-semibold text-slate-900 dark:text-slate-100 min-w-[190px]">
                    {vec.name}
                  </td>
                  <td
                    className={`px-5 py-3 align-top text-xs leading-relaxed transition-opacity ${
                      mode === 'legacy'
                        ? 'text-slate-800 dark:text-slate-200 font-medium'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {vec.legacyGap}
                  </td>
                  <td
                    className={`px-5 py-3 align-top text-xs leading-relaxed transition-opacity ${
                      mode === 'ai'
                        ? 'text-slate-800 dark:text-slate-100 font-medium'
                        : 'text-slate-500 dark:text-slate-400'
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
