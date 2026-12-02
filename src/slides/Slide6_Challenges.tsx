import { AlertOctagon, ArrowDown, Eye, Shield, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide6_Challenges() {
  const { t } = useApp();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1.5">
        <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
          {t.slide6.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide6.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.slide6.subtitle}
        </p>
      </div>

      {/* Two-Tier Risk & Human Governance Architecture */}
      <div className="space-y-3">
        {/* Top Tier Label */}
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            {t.slide6.topTierLabel}
          </span>
        </div>

        {/* Top Tier: 2 Adversarial & Dual-Use Nodes */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {t.slide6.topRisks.map((risk) => (
            <div
              key={risk.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/90 p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 dark:border-slate-800 pb-3">
                <div>
                  <span
                    dir="ltr"
                    className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400"
                  >
                    {risk.id} · {risk.category}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-50 sm:text-lg">
                    {risk.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  {risk.riskLevel}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 dark:bg-rose-500/10 p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                    <AlertOctagon className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.slide6.attackSurfaceLabel}</span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {risk.threat}
                  </p>
                </div>

                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10 p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <Shield className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.slide6.countermeasureLabel}</span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {risk.defense}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Structural Anchoring Pillars connecting Top Tier to Governance Foundation */}
        <div className="hidden lg:grid grid-cols-2 gap-4 px-12">
          {[0, 1].map((col) => (
            <div key={col} className="flex flex-col items-center">
              <div className="h-4 w-px bg-sky-500/50" />
              <ArrowDown className="h-3.5 w-3.5 -mt-1 text-sky-500" />
            </div>
          ))}
        </div>

        {/* Bottom Foundation Tier: Unified Governance Shield */}
        <section
          aria-label={t.slide6.foundationTitle}
          className="rounded-2xl border border-sky-500/40 bg-sky-500/5 dark:bg-sky-500/10 p-5 shadow-sm"
        >
          <div className="flex flex-col gap-1 border-b border-sky-500/20 pb-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                {t.slide6.foundationLabel}
              </span>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {t.slide6.foundationTitle}
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t.slide6.foundationSubtitle}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {t.slide6.foundationPillars.map((pillar, idx) => {
              const Icon = idx === 0 ? UserCheck : Eye;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-obsidian-900/90 p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-600/12 text-sky-600 dark:text-sky-400">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                        {pillar.title}
                      </h4>
                      <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {pillar.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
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
