import { ArrowRight, Cpu, GitBranch, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide3_ThreatsTree() {
  const { t } = useApp();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide3.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide3.title}
        </h2>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {t.slide3.subtitle}
        </p>
      </div>

      {/* Top Half: Clean Branching Tree Diagram (Threats -> Legacy Blind Spot vs AI Fix) */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 items-center rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-4 shadow-sm">
        {/* Root Threat Node */}
        <div className="lg:col-span-2 flex items-center justify-center">
          <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/45 bg-rose-500/10 px-3 py-4 text-center">
            <GitBranch className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <span className="font-display text-xs font-bold text-slate-900 dark:text-slate-50">
              {t.slide3.treeRootLabel}
            </span>
          </div>
        </div>

        {/* 3 Causal Branches */}
        <div className="lg:col-span-10 space-y-2">
          {t.slide3.treeBranches.map((branch) => (
            <div
              key={branch.threat}
              className="grid grid-cols-1 items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/75 p-2.5 lg:grid-cols-11"
            >
              <div className="lg:col-span-3 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/8 px-3 py-2">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                <span className="font-display text-xs font-bold text-slate-900 dark:text-slate-50">
                  {branch.threat}
                </span>
              </div>

              <div className="lg:col-span-1 flex justify-center">
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 rtl:rotate-180" aria-hidden="true" />
              </div>

              <div className="lg:col-span-3 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-center">
                <span className="font-mono text-[11px] font-bold text-amber-800 dark:text-amber-300">
                  {branch.legacyGap}
                </span>
              </div>

              <div className="lg:col-span-1 flex justify-center">
                <ArrowRight className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 rtl:rotate-180" aria-hidden="true" />
              </div>

              <div className="lg:col-span-3 flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2">
                <Cpu className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span className="font-display text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  {branch.aiFix}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Half: Minimal 4-Row Numeric Comparison Table */}
      <div className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900/95 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 px-5 py-2.5">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
            {t.slide3.tableTitle}
          </h3>
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-porcelain-100/90 dark:bg-obsidian-950/60 text-xs font-bold text-slate-700 dark:text-slate-200">
                <th className="px-4 py-2 text-start font-bold">{t.slide3.tableHeaders.dimension}</th>
                <th className="px-4 py-2 text-start font-bold">{t.slide3.tableHeaders.legacy}</th>
                <th className="px-4 py-2 text-start font-bold">{t.slide3.tableHeaders.ai}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
              {t.slide3.comparisonRows.map((row) => (
                <tr key={row.dimension} className="hover:bg-porcelain-50 dark:hover:bg-obsidian-850/70">
                  <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-slate-50">
                    {row.dimension}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs font-semibold tabular-nums text-amber-800 dark:text-amber-300">
                    {row.legacy}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs font-bold tabular-nums text-sky-700 dark:text-sky-300">
                    {row.ai}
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
