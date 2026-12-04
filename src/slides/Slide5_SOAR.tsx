import { useState } from 'react';
import { Shield, UserCheck, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide5_SOAR() {
  const { t } = useApp();
  const [selectedTier, setSelectedTier] = useState<number>(2);

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <div className="max-w-4xl space-y-1.5">
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide5.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide5.title}
        </h2>
        <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200">
          {t.slide5.subtitle}
        </p>
      </div>

      {/* Explicit Acronym Definitions Strip (SOAR & HITL) */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {t.slide5.definitions.map((def, idx) => {
          const isHitl = idx === 1;
          return (
            <div
              key={def.acronym}
              className={`rounded-xl border p-3.5 shadow-sm ${
                isHitl
                  ? 'border-amber-500/40 bg-amber-500/6 dark:bg-amber-500/12'
                  : 'border-sky-500/40 bg-sky-500/6 dark:bg-sky-500/12'
              }`}
            >
              <div className="flex items-center gap-2">
                {isHitl ? (
                  <UserCheck className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                ) : (
                  <Zap className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                )}
                <h3 className="font-display text-xs font-bold text-slate-900 dark:text-slate-50 sm:text-sm">
                  {def.fullName}
                </h3>
              </div>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                {def.role}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left 5 cols: Augmented OODA Cybernetic Loop */}
        <div className="lg:col-span-5 rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900/95 p-5 shadow-sm">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 mb-3.5">
            {t.slide5.loopTitle}
          </h3>

          <ol className="space-y-2.5">
            {t.slide5.loopSteps.map((step, idx) => (
              <li
                key={step.phase}
                className="relative flex items-start gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/80 p-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600/15 font-mono text-xs font-bold tabular-nums text-sky-700 dark:text-sky-300">
                  {idx + 1}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-sky-700 dark:text-sky-400">
                      {step.phase}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-50">
                      {step.title}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right 7 cols: Risk-Tiered Autonomy vs HITL Matrix */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-3.5 rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900/95 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
              {t.slide5.policyTitle}
            </h3>
            <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {t.slide5.policyBadge}
            </span>
          </div>

          <div className="space-y-2.5">
            {t.slide5.tiers.map((tier, idx) => {
              const active = selectedTier === idx;
              const isHitl = idx === 2;
              const Icon = isHitl ? UserCheck : idx === 0 ? Zap : Shield;

              return (
                <button
                  key={tier.tier}
                  type="button"
                  onClick={() => setSelectedTier(idx)}
                  aria-pressed={active}
                  className={`w-full text-start rounded-xl border p-3.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    active
                      ? isHitl
                        ? 'border-amber-500 bg-amber-500/8 dark:bg-amber-500/15'
                        : 'border-sky-500 bg-sky-500/8 dark:bg-sky-500/15'
                      : 'border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/60 hover:border-slate-400 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isHitl
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-sky-600 dark:text-sky-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                        {tier.tier}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        isHitl
                          ? 'text-amber-700 dark:text-amber-300'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isHitl ? 'bg-amber-500' : 'bg-emerald-500'
                        }`}
                      />
                      {tier.mode}
                    </span>
                  </div>

                  <div className="mt-2 grid grid-cols-1 gap-1.5 text-xs font-medium sm:grid-cols-2 text-slate-700 dark:text-slate-300">
                    <div className="font-mono tabular-nums">{tier.confidence}</div>
                    <div>{tier.blastRadius}</div>
                  </div>

                  <p className="mt-2 text-xs font-medium text-slate-800 dark:text-slate-100">
                    {tier.example}
                  </p>

                  <div
                    dir="ltr"
                    className="mt-2 rounded-md bg-[#0B1120] px-3 py-1.5 font-mono text-[11px] font-medium text-emerald-300 text-left overflow-x-auto"
                  >
                    $ {tier.command}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
