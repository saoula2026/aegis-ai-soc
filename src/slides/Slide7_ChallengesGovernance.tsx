import { AlertOctagon, ArrowDown, Eye, Info, Shield, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide7_ChallengesGovernance() {
  const { t } = useApp();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1.5">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide7.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide7.title}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200">
          {t.slide7.subtitle}
        </p>
      </div>

      {/* Two-Tier Risk Matrix -> Governance Safeguards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-xs font-semibold text-rose-700 dark:text-rose-400">
            {t.slide7.topTierLabel}
          </span>
        </div>

        {/* Top Tier: 2 Structured Risk-to-Defense Mappings */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {t.slide7.topRisks.map((risk) => (
            <div
              key={risk.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900/95 p-4 sm:p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <span className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                    <span dir="ltr">{risk.id}</span> · {risk.category}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-50 sm:text-lg">
                    {risk.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  {risk.riskLevel}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-rose-500/25 bg-rose-500/6 dark:bg-rose-500/12 p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                    <AlertOctagon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.slide7.attackSurfaceLabel}</span>
                  </p>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                    {risk.threat}
                  </p>
                </div>

                <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/6 dark:bg-emerald-500/12 p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.slide7.countermeasureLabel}</span>
                  </p>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                    {risk.defense}
                  </p>
                </div>
              </div>

              {/* Architectural distinction note (e.g. Poisoning/Evasion vs Prompt Injection) */}
              <div className="flex items-start gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/80 px-3 py-2">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <p className="text-[11px] font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                  {risk.distinctionNote}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Converging Governance Connectors */}
        <div className="hidden lg:grid grid-cols-2 gap-4 px-12">
          {[0, 1].map((col) => (
            <div key={col} className="flex flex-col items-center">
              <div className="h-4 w-px bg-sky-500/60" />
              <ArrowDown className="h-3.5 w-3.5 -mt-1 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            </div>
          ))}
        </div>

        {/* Bottom Foundation Tier: Unified Governance Shield */}
        <section
          aria-label={t.slide7.foundationTitle}
          className="rounded-2xl border border-sky-500/45 bg-sky-500/6 dark:bg-sky-500/12 p-5 shadow-sm"
        >
          <div className="flex flex-col gap-1 border-b border-sky-500/25 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                {t.slide7.foundationLabel}
              </span>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {t.slide7.foundationTitle}
              </h3>
            </div>
            <p className="max-w-md text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
              {t.slide7.foundationSubtitle}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {t.slide7.foundationPillars.map((pillar, idx) => {
              const Icon = idx === 0 ? UserCheck : Eye;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-300/80 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-600/15 text-sky-700 dark:text-sky-300">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                        {pillar.title}
                      </h4>
                      <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        {pillar.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
