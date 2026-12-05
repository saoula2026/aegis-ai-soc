import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  GitFork,
  MonitorPlay,
  ShieldAlert,
  UserCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide5_SOAR() {
  const { t } = useApp();

  return (
    <div className="mx-auto flex h-full w-full max-w-[94vw] flex-col justify-center gap-5 px-4 py-5 sm:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full space-y-1.5"
      >
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide5.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide5.title}
        </h2>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 sm:text-base">
          {t.slide5.subtitle}
        </p>
      </motion.div>

      {/* Top Half: Concept Deconstruction (SOAR & HITL) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.05 }}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {/* Card 1: SOAR Breakdown */}
        <div className="flex flex-col justify-between gap-3.5 rounded-2xl border border-sky-500/40 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sky-600 text-white shadow-sm">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </span>
              <span dir="ltr" className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                {t.slide5.concepts.soar.acronym}
              </span>
            </div>
            <span className="rounded-full border border-sky-500/35 bg-sky-500/10 px-3 py-1 font-mono text-xs font-bold text-sky-800 dark:text-sky-300">
              {t.slide5.concepts.soar.badge}
            </span>
          </div>

          <div
            dir="ltr"
            className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/75 px-3.5 py-2.5"
          >
            {t.slide5.concepts.soar.letters.map((item) => (
              <div key={item.word} className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-sky-600 font-mono text-xs font-bold text-white">
                  {item.letter}
                </span>
                <span>{item.word.slice(item.letter.length)}</span>
              </div>
            ))}
          </div>

          <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
            {t.slide5.concepts.soar.whyWhen}
          </p>
        </div>

        {/* Card 2: HITL Breakdown */}
        <div className="flex flex-col justify-between gap-3.5 rounded-2xl border border-amber-500/40 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber-600 text-white shadow-sm">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span dir="ltr" className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                {t.slide5.concepts.hitl.acronym}
              </span>
            </div>
            <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
              {t.slide5.concepts.hitl.badge}
            </span>
          </div>

          <div
            dir="ltr"
            className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/75 px-3.5 py-2.5"
          >
            {t.slide5.concepts.hitl.letters.map((item) => (
              <div key={item.word} className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-amber-600 font-mono text-xs font-bold text-white">
                  {item.letter}
                </span>
                <span>{item.word.slice(item.letter.length)}</span>
              </div>
            ))}
          </div>

          <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
            {t.slide5.concepts.hitl.whyWhen}
          </p>
        </div>
      </motion.div>

      {/* Bottom Half: Visual Decision Flowchart (When SOAR vs When HITL) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
          <GitFork className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          <span className="font-mono text-xs sm:text-sm font-bold tracking-wide text-slate-800 dark:text-slate-100">
            {t.slide5.flowTitle}
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
          {/* Input Node: AI Risk & XAI Score */}
          <div className="lg:col-span-3 flex items-center gap-2.5">
            <div className="flex-1 rounded-xl border border-rose-500/40 bg-rose-500/8 dark:bg-rose-500/12 p-4 text-center">
              <ShieldAlert className="mx-auto h-6 w-6 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <p className="mt-2 font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50">
                {t.slide5.inputNode.label}
              </p>
              <span
                dir="ltr"
                className="mt-1.5 inline-block rounded bg-white/95 dark:bg-obsidian-900 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-700 dark:text-sky-300"
              >
                {t.slide5.inputNode.tag}
              </span>
            </div>
            <ArrowRight className="hidden lg:block h-5 w-5 shrink-0 text-slate-400 rtl:rotate-180" aria-hidden="true" />
          </div>

          {/* Center Diamond Decision Gate */}
          <div className="lg:col-span-3 flex items-center justify-center gap-2 py-3 lg:py-0">
            <div className="relative flex h-36 w-36 items-center justify-center">
              <div className="absolute inset-2 rotate-45 rounded-xl border-2 border-sky-500 bg-sky-500/10 dark:bg-sky-500/15 shadow-sm" />
              <div className="relative z-10 px-3 text-center leading-tight">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  {t.slide5.decisionGate.title}
                </p>
                <p className="mt-1 font-display text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-50">
                  {t.slide5.decisionGate.criteria}
                </p>
              </div>
            </div>
            <ArrowRight className="hidden lg:block h-5 w-5 shrink-0 text-slate-400 rtl:rotate-180" aria-hidden="true" />
          </div>

          {/* Right Split Paths: Path A (SOAR) & Path B (HITL) */}
          <div className="lg:col-span-6 space-y-3">
            {/* Path A: High Confidence / Low Blast Radius -> SOAR */}
            <div className="rounded-xl border border-sky-500/45 bg-sky-500/8 dark:bg-sky-500/12 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-sky-600 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                    <Zap className="h-3 w-3" aria-hidden="true" />
                    {t.slide5.pathA.badge}
                  </span>
                  <span className="font-mono text-xs font-bold text-sky-800 dark:text-sky-300">
                    {t.slide5.pathA.condition}
                  </span>
                </div>
                <span
                  dir="ltr"
                  className="rounded-full border border-emerald-500/40 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums text-emerald-800 dark:text-emerald-300"
                >
                  {t.slide5.pathA.latency}
                </span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                  {t.slide5.pathA.title}
                </span>
                <ArrowRight className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0 rtl:rotate-180" aria-hidden="true" />
                {t.slide5.pathA.examples.map((ex) => (
                  <span
                    key={ex}
                    className="rounded-md border border-sky-500/35 bg-white dark:bg-obsidian-900 px-2.5 py-1 text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>

            {/* Path B: Ambiguous Context / Critical Asset -> HITL -> Transition Bridge */}
            <div className="rounded-xl border border-amber-500/45 bg-amber-500/8 dark:bg-amber-500/12 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-amber-600 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                    <UserCheck className="h-3 w-3" aria-hidden="true" />
                    {t.slide5.pathB.badge}
                  </span>
                  <span className="font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
                    {t.slide5.pathB.condition}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.slide5.pathB.outcomes[0]}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:text-rose-300">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.slide5.pathB.outcomes[1]}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                    {t.slide5.pathB.title}
                  </span>
                  <ArrowRight className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  {t.slide5.pathB.examples.map((ex) => (
                    <span
                      key={ex}
                      className="rounded-md border border-amber-500/35 bg-white dark:bg-obsidian-900 px-2.5 py-1 text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {ex}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/45 bg-white/95 dark:bg-obsidian-900 px-3 py-1 font-mono text-[11px] font-bold text-sky-700 dark:text-sky-300">
                  <MonitorPlay className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.slide5.pathB.bridgeCta}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
