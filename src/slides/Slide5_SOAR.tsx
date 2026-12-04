import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert, UserCheck, XCircle, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide5_SOAR() {
  const { t } = useApp();
  const [activeBranch, setActiveBranch] = useState<'soar' | 'hitl'>('hitl');

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header + Explicit Full Name Definitions */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
            {t.slide5.kicker}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
            {t.slide5.title}
          </h2>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {t.slide5.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {t.slide5.definitions.map((def, idx) => (
            <span
              key={def.acronym}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold ${
                idx === 1
                  ? 'border-amber-500/45 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                  : 'border-sky-500/45 bg-sky-500/10 text-sky-800 dark:text-sky-300'
              }`}
            >
              {def.fullName}
            </span>
          ))}
        </div>
      </div>

      {/* Visual Decision Router Flowchart */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-center rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-5 shadow-sm">
        {/* Left Input Node (3 cols) */}
        <div className="lg:col-span-3 flex items-center gap-2">
          <div className="flex-1 rounded-xl border border-rose-500/40 bg-rose-500/8 dark:bg-rose-500/12 p-4 text-center">
            <ShieldAlert className="mx-auto h-5 w-5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <p className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-slate-50">
              {t.slide5.inputNodeLabel}
            </p>
            <span className="mt-1.5 inline-block rounded bg-white/90 dark:bg-obsidian-900 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300">
              {t.slide5.inputNodeTag}
            </span>
          </div>
          <ArrowRight className="hidden lg:block h-5 w-5 shrink-0 text-slate-500 rtl:rotate-180" aria-hidden="true" />
        </div>

        {/* Center Diamond Decision Gate (3 cols) */}
        <div className="lg:col-span-3 flex items-center justify-center py-4 lg:py-0">
          <div className="relative flex h-32 w-32 items-center justify-center">
            <div className="absolute inset-2 rotate-45 rounded-xl border-2 border-sky-500 bg-sky-500/10 dark:bg-sky-500/15 shadow-sm" />
            <span className="relative z-10 px-3 text-center font-display text-xs font-bold text-slate-900 dark:text-slate-50 leading-tight">
              {t.slide5.gateQuestion}
            </span>
          </div>
        </div>

        {/* Right Split Branches: Upper SOAR + Lower HITL (6 cols) */}
        <div className="lg:col-span-6 space-y-3">
          {/* Upper Branch: SOAR Auto-Containment */}
          <button
            type="button"
            onClick={() => setActiveBranch('soar')}
            aria-pressed={activeBranch === 'soar'}
            className={`w-full text-start rounded-xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              activeBranch === 'soar'
                ? 'border-sky-500 bg-sky-500/10 dark:bg-sky-500/15 shadow-sm'
                : 'border-slate-300/80 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/75'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-sky-700 dark:text-sky-300">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                {t.slide5.soarBranch.condition}
              </span>
              <span dir="ltr" className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                {t.slide5.soarBranch.latency}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <ArrowRight className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0 rtl:rotate-180" aria-hidden="true" />
              <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                {t.slide5.soarBranch.action}
              </span>
              {t.slide5.soarBranch.examples.map((ex) => (
                <span
                  key={ex}
                  className="rounded-md border border-sky-500/35 bg-white dark:bg-obsidian-900 px-2 py-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200"
                >
                  {ex}
                </span>
              ))}
            </div>

            <div
              dir="ltr"
              className="mt-2.5 rounded bg-[#0B1120] px-3 py-1.5 font-mono text-[11px] font-medium text-emerald-300 text-left overflow-x-auto"
            >
              $ {t.slide5.soarBranch.command}
            </div>
          </button>

          {/* Lower Branch: HITL Analyst Approval Gate */}
          <button
            type="button"
            onClick={() => setActiveBranch('hitl')}
            aria-pressed={activeBranch === 'hitl'}
            className={`w-full text-start rounded-xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              activeBranch === 'hitl'
                ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/15 shadow-sm'
                : 'border-slate-300/80 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/75'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-amber-800 dark:text-amber-300">
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {t.slide5.hitlBranch.condition}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  {t.slide5.hitlBranch.outcomes[0]}
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
                  <XCircle className="h-3 w-3" aria-hidden="true" />
                  {t.slide5.hitlBranch.outcomes[1]}
                </span>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <ArrowRight className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 rtl:rotate-180" aria-hidden="true" />
              <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                {t.slide5.hitlBranch.gate}
              </span>
              {t.slide5.hitlBranch.examples.map((ex) => (
                <span
                  key={ex}
                  className="rounded-md border border-amber-500/35 bg-white dark:bg-obsidian-900 px-2 py-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200"
                >
                  {ex}
                </span>
              ))}
            </div>

            <div
              dir="ltr"
              className="mt-2.5 rounded bg-[#0B1120] px-3 py-1.5 font-mono text-[11px] font-medium text-amber-300 text-left overflow-x-auto"
            >
              $ {t.slide5.hitlBranch.command}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
