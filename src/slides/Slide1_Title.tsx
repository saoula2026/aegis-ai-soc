import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Cpu,
  Database,
  GraduationCap,
  ShieldCheck,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const LAYER_ICONS = [Database, Cpu, ShieldCheck] as const;

export function Slide1_Title() {
  const { t, nextSlide } = useApp();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex h-full w-full max-w-[94vw] flex-col justify-center px-4 py-6 sm:px-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left/Start Academic Cover (8 cols) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 space-y-5"
        >
          {/* University Header + Official Logo */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-2xl bg-white p-2 ring-1 ring-slate-300 dark:ring-slate-600 shadow-sm">
              <img
                src="/assets/univ-tissemsilt-logo.png"
                alt={t.meta.university}
                width={72}
                height={62}
                fetchPriority="high"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="space-y-1 min-w-0">
              <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
                {t.slide1.kicker}
              </p>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50 sm:text-lg">
                {t.meta.university}
              </h2>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.meta.faculty} · {t.meta.academicYear}
              </p>
            </div>
          </div>

          {/* Title & Concise Tagline */}
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-[48px] lg:leading-[1.1] text-balance">
              {t.slide1.title}
            </h1>
            <p className="text-sm font-semibold text-sky-700 dark:text-sky-300 sm:text-base">
              {t.slide1.subtitle}
            </p>
          </div>

          {/* Spacious 3-Column Student Cards (No Squished Text) */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                {t.slide1.teamLabel}
              </span>
              <div className="inline-flex items-center gap-2 rounded-lg border border-sky-500/45 bg-sky-500/10 px-3 py-1.5 text-xs shadow-sm">
                <GraduationCap className="h-4 w-4 text-sky-700 dark:text-sky-300 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {t.meta.professorLabel}:
                </span>
                <span className="font-bold text-sky-800 dark:text-sky-300">
                  {t.meta.professorName}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {t.meta.teamMembers.map((member, idx) => (
                <div
                  key={member}
                  className="flex items-center gap-3 rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-4 py-3.5 shadow-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-600/12 text-sky-700 dark:text-sky-300">
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      0{idx + 1}
                    </p>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 sm:text-base leading-snug">
                      {member}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={nextSlide}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-500 active:scale-[0.99] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian-950"
            >
              <span>{t.slide1.startDeckBtn}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500/60 hover:text-sky-700 dark:hover:text-sky-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Terminal className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>{t.slide1.openSocBtn}</span>
            </Link>
          </div>
        </motion.div>

        {/* Right/End Visual 3-Tier Flow (4 cols) */}
        <motion.aside
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-obsidian-900/95 p-6 lg:p-7 shadow-sm"
        >
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3.5">
            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50">
              {t.slide1.archStackTitle}
            </h3>
            <p className="mt-0.5 font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
              {t.slide1.archStackSubtitle}
            </p>
          </div>

          <div className="mt-4 flex flex-col">
            {t.slide1.archLayers.map((layer, idx) => {
              const Icon = LAYER_ICONS[idx] ?? Cpu;
              const isMiddle = idx === 1;
              return (
                <div key={layer.layer} className="flex flex-col items-center">
                  <div
                    className={`w-full rounded-xl border p-4 ${
                      isMiddle
                        ? 'border-sky-500/50 bg-sky-500/10 dark:bg-sky-500/15'
                        : 'border-slate-300/80 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/85'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          dir="ltr"
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                            isMiddle
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-200 dark:bg-obsidian-800 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {layer.layer}
                        </span>
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            idx === 2
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-sky-600 dark:text-sky-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50 truncate">
                          {layer.title}
                        </span>
                      </div>
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-bold tabular-nums text-sky-700 dark:text-sky-300 shrink-0"
                      >
                        {layer.metricValue}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {layer.signalTag}
                    </p>
                  </div>

                  {idx < t.slide1.archLayers.length - 1 && (
                    <div className="relative flex h-6 w-full items-center justify-center">
                      <div className="h-full w-px bg-slate-300 dark:bg-slate-700" />
                      {!shouldReduceMotion && (
                        <motion.span
                          animate={{ y: [-7, 7], opacity: [0.35, 1, 0.35] }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.35,
                          }}
                          className="absolute h-2 w-2 rounded-full bg-sky-500"
                        />
                      )}
                      <ArrowDown
                        className="absolute -bottom-1 h-3 w-3 text-slate-500 dark:text-slate-400"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
