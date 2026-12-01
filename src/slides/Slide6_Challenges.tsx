import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertOctagon, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide6_Challenges() {
  const { t } = useApp();
  const [selectedId, setSelectedId] = useState<string>(t.slide6.challenges[0].id);

  const active =
    t.slide6.challenges.find((c) => c.id === selectedId) ?? t.slide6.challenges[0];

  return (
    <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center gap-6 px-4 py-6 sm:px-8">
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
          {t.slide6.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide6.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {t.slide6.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left/Start 5 cols: Governance Risk Selector */}
        <div className="lg:col-span-5 space-y-2.5">
          {t.slide6.challenges.map((item) => {
            const isSelected = item.id === active.id;
            const isCritical = item.id === 'ADV-01' || item.id === 'OPS-03';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className={`w-full text-start rounded-xl border p-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isSelected
                    ? 'border-sky-500/60 bg-sky-500/8 dark:bg-sky-500/12 shadow-sm'
                    : 'border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/75 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span dir="ltr" className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                    {item.id} · {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCritical ? 'bg-rose-500' : 'bg-amber-500'
                      }`}
                    />
                    {item.riskLevel}
                  </span>
                </div>
                <p className="mt-1.5 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right/End 7 cols: Risk vs Mitigation Analysis */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex h-full flex-col justify-between gap-5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
                <div>
                  <span dir="ltr" className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {active.id}
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    {active.title}
                  </h3>
                </div>
                <Lock className="h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="rounded-lg border border-rose-500/25 bg-rose-500/5 dark:bg-rose-500/10 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
                    <AlertOctagon className="h-4 w-4 shrink-0" />
                    <span>Vulnerability &amp; Failure Mode</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {active.problem}
                  </p>
                </div>

                <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-500/10 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>Engineered Mitigation</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {active.mitigation}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
