import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, CheckCircle2, Clock, Layers, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide3_Detection() {
  const { t } = useApp();
  const [selectedIdx, setSelectedIdx] = useState<number>(1);
  const activeStage = t.slide3.stages[selectedIdx] ?? t.slide3.stages[0];

  return (
    <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center gap-6 px-4 py-6 sm:px-8">
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
          {t.slide3.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide3.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {t.slide3.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left/Start 5 columns: Interactive Pipeline Stages */}
        <div className="lg:col-span-5 space-y-2.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
            {t.slide3.pipelineTitle}
          </p>
          {t.slide3.stages.map((stage, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                aria-pressed={active}
                className={`w-full text-start rounded-xl border p-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? 'border-sky-500/60 bg-sky-500/8 dark:bg-sky-500/12 shadow-sm'
                    : 'border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/75 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold tabular-nums ${
                        active
                          ? 'bg-sky-600 text-white'
                          : 'bg-porcelain-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {stage.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {stage.model}
                      </p>
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 shrink-0"
                  >
                    <Clock className="h-3 w-3" />
                    {stage.latency}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right/End 7 columns: Mathematical & Architectural Deep-Dive */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <BrainCircuit className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    {activeStage.step} · {activeStage.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-porcelain-100 dark:bg-obsidian-850 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                  <Layers className="h-3.5 w-3.5 text-sky-500" />
                  {activeStage.model}
                </span>
              </div>

              {/* Mathematical Formulation Box (Always LTR for math clarity) */}
              <div
                dir="ltr"
                className="mt-5 rounded-lg border border-slate-800 bg-obsidian-900 px-4 py-3.5 font-mono text-sm text-sky-300"
              >
                {activeStage.formula}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeStage.detail}
              </p>

              {/* Micro-latency budget bar */}
              <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/80">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>Total End-to-End Inference Budget</span>
                  <span dir="ltr" className="font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                    28.4 ms &lt; 50 ms SLA
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-porcelain-100 dark:bg-obsidian-800 flex gap-0.5">
                  {t.slide3.stages.map((s, idx) => (
                    <div
                      key={s.step}
                      className={`h-full transition-all duration-300 ${
                        idx === selectedIdx
                          ? 'bg-sky-500'
                          : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                      style={{ width: idx === 0 ? '12%' : idx === 1 ? '26%' : idx === 2 ? '30%' : '32%' }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* XAI Principle Callout */}
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-500/10 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  {t.slide3.xaiNoteTitle}
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  {t.slide3.xaiNoteBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
