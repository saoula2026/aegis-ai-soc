import { useState } from 'react';
import { Shield, UserCheck, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide4_SOAR() {
  const { t } = useApp();
  const [selectedTier, setSelectedTier] = useState<number>(2);

  return (
    <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center gap-6 px-4 py-6 sm:px-8">
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
          {t.slide4.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide4.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {t.slide4.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left/Start 5 cols: Augmented OODA Cybernetic Loop */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/85 p-5">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
            {t.slide4.loopTitle}
          </h3>

          <ol className="space-y-3">
            {t.slide4.loopSteps.map((step, idx) => (
              <li
                key={step.phase}
                className="relative flex items-start gap-3 rounded-lg border border-slate-200/70 dark:border-slate-800/80 bg-porcelain-50/70 dark:bg-obsidian-850/60 p-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600/15 font-mono text-xs font-bold tabular-nums text-sky-600 dark:text-sky-400">
                  {idx + 1}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                      {step.phase}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {step.title}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right/End 7 cols: Risk-Tiered Autonomy vs HITL Matrix */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/85 p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.slide4.policyTitle}
            </h3>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {t.slide4.policyBadge}
            </span>
          </div>

          <div className="space-y-3">
            {t.slide4.tiers.map((tier, idx) => {
              const active = selectedTier === idx;
              const isHitl = idx === 2;
              const Icon = isHitl ? UserCheck : idx === 0 ? Zap : Shield;

              return (
                <button
                  key={tier.tier}
                  type="button"
                  onClick={() => setSelectedTier(idx)}
                  aria-pressed={active}
                  className={`w-full text-start rounded-xl border p-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    active
                      ? isHitl
                        ? 'border-amber-500/50 bg-amber-500/5 dark:bg-amber-500/10'
                        : 'border-sky-500/50 bg-sky-500/5 dark:bg-sky-500/10'
                      : 'border-slate-200/80 dark:border-slate-800 bg-porcelain-50/50 dark:bg-obsidian-850/40 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isHitl
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-sky-600 dark:text-sky-400'
                        }`}
                      />
                      <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                        {tier.tier}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isHitl
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400'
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

                  <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                    <div className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                      {tier.confidence}
                    </div>
                    <div className="text-slate-600 dark:text-slate-400">{tier.blastRadius}</div>
                  </div>

                  <div
                    dir="ltr"
                    className="mt-2.5 rounded-md bg-obsidian-900/95 px-3 py-2 font-mono text-[11px] text-slate-200"
                  >
                    $ {tier.example}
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
