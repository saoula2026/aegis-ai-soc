import { motion } from 'framer-motion';
import {
  AlertOctagon,
  ArrowDown,
  ArrowUpDown,
  CheckCircle2,
  Eye,
  Filter,
  Lock,
  Plus,
  Scale,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide7_ChallengesGovernance() {
  const { t } = useApp();
  const triadIcons = [Zap, Eye, UserCheck] as const;

  return (
    <div className="mx-auto flex h-full w-full max-w-[94vw] flex-col justify-center gap-6 px-4 py-5 sm:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full space-y-1.5"
      >
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide7.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide7.title}
        </h2>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 sm:text-base">
          {t.slide7.subtitle}
        </p>
      </motion.div>

      {/* 3-Pillar Visual Governance Architecture */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 items-stretch">
        {/* PILLAR 1: Dual-Use Asymmetry (Opposing Shields + Poisoning/Evasion + Prompt Note) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.05 }}
          className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm"
        >
          <div className="space-y-1.5">
            <span className="inline-block rounded-full border border-rose-500/35 bg-rose-500/10 px-3 py-0.5 font-mono text-[11px] font-bold text-rose-800 dark:text-rose-300">
              {t.slide7.pillar1.tag}
            </span>
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug">
              {t.slide7.pillar1.title}
            </h3>
          </div>

          {/* Opposing Shields Visual Diagram */}
          <div className="flex flex-1 flex-col justify-center gap-2.5">
            {/* Offensive AI Shield */}
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/8 dark:bg-rose-500/12 p-3.5">
              <div className="flex items-center gap-2 font-display text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-300">
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.slide7.pillar1.offensiveLabel}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {t.slide7.pillar1.offensiveItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-rose-500/30 bg-white/95 dark:bg-obsidian-900 px-2.5 py-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Opposing Confrontation Axis + Integrity Tags */}
            <div className="flex items-center justify-center gap-2 py-0.5">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-porcelain-100 dark:bg-obsidian-850 text-slate-700 dark:text-slate-300">
                <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="flex flex-wrap justify-center gap-1.5">
                {t.slide7.pillar1.integrityTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-sky-500/40 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-800 dark:text-sky-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Defensive AI Shield */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/8 dark:bg-emerald-500/12 p-3.5">
              <div className="flex items-center gap-2 font-display text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.slide7.pillar1.defensiveLabel}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {t.slide7.pillar1.defensiveItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-emerald-500/30 bg-white/95 dark:bg-obsidian-900 px-2.5 py-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Isolated Prompt Injection Note */}
          <div className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-xs font-semibold text-amber-900 dark:text-amber-200">
            <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <span>{t.slide7.pillar1.promptNote}</span>
          </div>
        </motion.div>

        {/* PILLAR 2: Privacy & Data Minimization Visual Filter Funnel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.1 }}
          className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm"
        >
          <div className="space-y-1.5">
            <span className="inline-block rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
              {t.slide7.pillar2.tag}
            </span>
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug">
              {t.slide7.pillar2.title}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
              {t.slide7.pillar2.subtitle}
            </p>
          </div>

          {/* Visual Filter Funnel Diagram */}
          <div className="flex flex-1 flex-col items-center justify-center gap-2.5 py-1">
            {/* Stage 1: Raw Telemetry */}
            <div className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-3.5 py-2.5 text-center">
              <span className="font-display text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                {t.slide7.pillar2.rawLabel}
              </span>
            </div>

            <ArrowDown className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />

            {/* Stage 2: Privacy Stripping Filter */}
            <div className="w-full rounded-xl border-2 border-dashed border-sky-500/60 bg-sky-500/8 dark:bg-sky-500/12 p-3.5">
              <div className="flex items-center justify-center gap-1.5 font-mono text-xs font-bold text-sky-800 dark:text-sky-300">
                <Filter className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.slide7.pillar2.filterLabel}</span>
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                {t.slide7.pillar2.droppedItems.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded-md border border-rose-500/35 bg-white/95 dark:bg-obsidian-900 px-2.5 py-0.5 text-xs font-semibold text-rose-800 dark:text-rose-300"
                  >
                    <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <ArrowDown className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />

            {/* Stage 3: Security-Only Output */}
            <div className="w-full rounded-xl border border-emerald-500/45 bg-emerald-500/10 dark:bg-emerald-500/15 p-3.5">
              <div className="flex items-center justify-center gap-1.5 font-display text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300">
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.slide7.pillar2.cleanLabel}</span>
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                {t.slide7.pillar2.keptItems.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-white/95 dark:bg-obsidian-900 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* PILLAR 3: Accountable Autonomy Triad (XAI + HITL) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.15 }}
          className="flex flex-col justify-between gap-4 rounded-2xl border border-sky-500/40 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm"
        >
          <div className="space-y-1.5">
            <span className="inline-block rounded-full border border-sky-500/35 bg-sky-500/10 px-3 py-0.5 font-mono text-[11px] font-bold text-sky-800 dark:text-sky-300">
              {t.slide7.pillar3.tag}
            </span>
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug">
              {t.slide7.pillar3.title}
            </h3>
          </div>

          {/* Closing Triad Flow */}
          <div className="flex flex-1 flex-col justify-center gap-2">
            {t.slide7.pillar3.triad.map((node, idx) => {
              const Icon = triadIcons[idx] ?? Zap;
              const isHumanNode = idx === 2;
              return (
                <div key={node.step} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-3 ${
                      isHumanNode
                        ? 'border-amber-500/45 bg-amber-500/10 dark:bg-amber-500/15'
                        : 'border-sky-500/35 bg-porcelain-50 dark:bg-obsidian-850/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white ${
                          isHumanNode ? 'bg-amber-600' : 'bg-sky-600'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
                        {node.label}
                      </span>
                    </div>
                    <span
                      dir="auto"
                      className={`shrink-0 rounded-md px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        isHumanNode
                          ? 'bg-amber-500/20 text-amber-900 dark:text-amber-200'
                          : 'bg-sky-500/15 text-sky-800 dark:text-sky-300'
                      }`}
                    >
                      {node.sub}
                    </span>
                  </div>
                  {idx < t.slide7.pillar3.triad.length - 1 && (
                    <Plus className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Closing Keystone Principle */}
          <div className="flex items-center gap-2.5 rounded-xl border border-sky-500/45 bg-sky-500/10 dark:bg-sky-500/15 px-3.5 py-3">
            <Scale className="h-5 w-5 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
            <p className="font-display text-xs sm:text-sm font-bold leading-snug text-sky-900 dark:text-sky-100">
              {t.slide7.pillar3.principle}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
