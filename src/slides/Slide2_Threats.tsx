import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide2_Threats() {
  const { t, dir } = useApp();
  const [activeRow, setActiveRow] = useState<number>(0);
  const FlowArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1.5">
        <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
          {t.slide2.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide2.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.slide2.subtitle}
        </p>
      </div>

      {/* Causal Threat-to-AI-Fix Mapping Tree */}
      <div className="space-y-3">
        {/* Column Headers (Desktop) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <div className="lg:col-span-5 flex items-center gap-2">
            <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
            <span>{t.slide2.treeAttackHeader}</span>
          </div>
          <div className="lg:col-span-2" />
          <div className="lg:col-span-5 flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>{t.slide2.treeFixHeader}</span>
          </div>
        </div>

        {/* 3 Causal Rows */}
        <div className="space-y-2.5">
          {t.slide2.causalMappings.map((item, idx) => {
            const isSelected = idx === activeRow;
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveRow(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveRow(idx);
                  }
                }}
                className={`grid grid-cols-1 items-center gap-3 rounded-xl border p-3.5 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 lg:grid-cols-12 lg:gap-0 ${
                  isSelected
                    ? 'border-sky-500/50 bg-sky-500/5 dark:bg-sky-500/10 shadow-sm'
                    : 'border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-obsidian-900/80 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {/* Attack Vector Node (Start) */}
                <div className="lg:col-span-5 rounded-lg border border-rose-500/25 bg-rose-500/5 dark:bg-rose-500/10 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {item.attackTitle}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[11px] font-semibold text-rose-600 dark:text-rose-400 shrink-0"
                    >
                      {item.id}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.attackDetail}
                  </p>
                </div>

                {/* Animated Causal Connector (Center) */}
                <div className="lg:col-span-2 flex items-center justify-center px-2">
                  <div className="relative flex w-full items-center justify-center py-1 lg:py-0">
                    <div className="hidden lg:block h-px w-full bg-gradient-to-r from-rose-500/50 via-sky-500/70 to-emerald-500/60 rtl:bg-gradient-to-l" />
                    <motion.span
                      animate={{
                        x: dir === 'rtl' ? [18, -18] : [-18, 18],
                        opacity: isSelected ? [0.25, 1, 0.25] : 0.4,
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: idx * 0.25,
                      }}
                      className="hidden lg:block absolute h-2 w-2 rounded-full bg-sky-500 shadow-sm"
                    />
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-sky-600 dark:text-sky-400 shadow-sm z-10">
                      <FlowArrow className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                {/* AI Countermeasure Node (End) */}
                <div className="lg:col-span-5 rounded-lg border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-500/10 p-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {item.fixTitle}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.fixDetail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compact Bottom Comparison Strip: Legacy Static Rules vs AI-Driven Defense */}
      <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/90 px-4 py-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-800 pb-2 mb-3">
          <span className="font-display text-xs font-bold text-slate-900 dark:text-slate-100">
            {t.slide2.comparisonTitle}
          </span>
          <div className="flex items-center gap-4 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              {t.slide2.modeLegacy}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sky-600 dark:text-sky-400">
              <span className="h-2 w-2 rounded-full bg-sky-500" />
              {t.slide2.modeAi}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {t.slide2.comparisonMetrics.map((metric) => (
            <div key={metric.label} className="space-y-0.5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {metric.label}
              </p>
              <div className="flex flex-wrap items-baseline gap-2 tabular-nums">
                <span className="font-mono text-xs text-slate-400 line-through">
                  {metric.legacyValue}
                </span>
                <span className="font-display text-base font-bold text-sky-600 dark:text-sky-400">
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
