import { AlertOctagon, ArrowLeftRight, Shield, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide7_ChallengesGovernance() {
  const { t } = useApp();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide7.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide7.title}
        </h2>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {t.slide7.subtitle}
        </p>
      </div>

      {/* 4-Row Visual Countermeasure Diagram (Left Risk Node <-> Shield Connector <-> Right Safeguard Node) */}
      <div className="space-y-2.5">
        <div className="hidden lg:grid lg:grid-cols-11 gap-3 px-2 text-xs font-bold text-slate-700 dark:text-slate-300">
          <div className="lg:col-span-5 flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
            <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.slide7.riskHeader}</span>
          </div>
          <div className="lg:col-span-1" />
          <div className="lg:col-span-5 flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.slide7.safeguardHeader}</span>
          </div>
        </div>

        <div className="space-y-2.5">
          {t.slide7.matrixRows.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-1 items-center gap-2 rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-3 shadow-sm lg:grid-cols-11"
            >
              {/* Left Risk Node */}
              <div className="lg:col-span-5 flex items-center justify-between gap-2 rounded-lg border border-rose-500/30 bg-rose-500/8 dark:bg-rose-500/12 px-3.5 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    dir="ltr"
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-rose-600 font-mono text-[11px] font-bold text-white"
                  >
                    {row.id}
                  </span>
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
                    {row.riskTitle}
                  </span>
                </div>
                <span className="rounded bg-white/90 dark:bg-obsidian-900 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300 shrink-0">
                  {row.riskTag}
                </span>
              </div>

              {/* Center Shield Connector */}
              <div className="lg:col-span-1 flex items-center justify-center">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300">
                  <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              {/* Right Safeguard Node */}
              <div className="lg:col-span-5 flex items-center justify-between gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/8 dark:bg-emerald-500/12 px-3.5 py-2.5">
                <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
                  {row.safeguardTitle}
                </span>
                <span className="rounded bg-white/90 dark:bg-obsidian-900 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                  {row.safeguardTag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Concise Bottom Governance Anchor Pill */}
      <div className="flex justify-center pt-1">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/45 bg-sky-500/10 px-5 py-2 font-display text-xs font-bold text-sky-800 dark:text-sky-300 sm:text-sm shadow-sm">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{t.slide7.anchorPill}</span>
        </div>
      </div>
    </div>
  );
}
