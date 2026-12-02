import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Cpu,
  Database,
  HelpCircle,
  ShieldCheck,
  Terminal,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const LAYER_ICONS = [Database, Cpu, ShieldCheck] as const;

export function Slide1_Title() {
  const { t, nextSlide, dir } = useApp();
  const ForwardArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center px-4 py-6 sm:px-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left/Main Zone (~65% = 8 columns): Executive Cover */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 space-y-5"
        >
          {/* University Header + Prominent w-20 h-20 Crest */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2 ring-1 ring-slate-200 dark:ring-slate-700/80 shadow-sm">
              <img
                src="/assets/univ-tissemsilt-logo.png"
                alt={t.meta.university}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="space-y-0.5 min-w-0">
              <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
                {t.slide1.kicker}
              </p>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
                {t.meta.university}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t.meta.faculty} · {t.meta.academicYear}
              </p>
            </div>
          </div>

          {/* Bold Thesis Headline & Subtitle */}
          <div className="space-y-3">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-[50px] lg:leading-[1.08] text-balance">
              {t.slide1.title}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.slide1.subtitle}
            </p>
          </div>

          {/* Single-Language Author & Course Metadata Strip */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 px-3.5 py-2 shadow-sm">
              <User className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
              <span className="text-slate-500 dark:text-slate-400">{t.slide1.authorLabel}:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {t.meta.author}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 px-3.5 py-2 shadow-sm">
              <BookOpen className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {t.meta.course}
              </span>
            </div>
          </div>

          {/* Core Problématique Callout */}
          <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-obsidian-900/85 p-4 border-s-4 border-s-sky-500 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
              <HelpCircle className="h-4 w-4 shrink-0" />
              <span>{t.slide1.problematiqueLabel}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
              {t.slide1.problematiqueText}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={nextSlide}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-500 active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian-950"
            >
              <span>{t.slide1.startDeckBtn}</span>
              <ForwardArrow className="h-4 w-4" />
            </button>

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Terminal className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>{t.slide1.openSocBtn}</span>
            </Link>
          </div>
        </motion.div>

        {/* Right/Visual Zone (~35% = 4 columns): Vertical 3-Layer System Architecture Stack */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-obsidian-900/90 p-5 shadow-sm"
        >
          <div className="border-b border-slate-200/80 dark:border-slate-800 pb-3.5">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              {t.slide1.archStackTitle}
            </h3>
            <p dir="ltr" className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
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
                    className={`w-full rounded-xl border p-4 transition-colors ${
                      isMiddle
                        ? 'border-sky-500/45 bg-sky-500/8 dark:bg-sky-500/12'
                        : 'border-slate-200/80 dark:border-slate-800 bg-porcelain-50/75 dark:bg-obsidian-850/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          dir="ltr"
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                            isMiddle
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-200 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {layer.layer}
                        </span>
                        <Icon
                          className={`h-4 w-4 ${
                            idx === 2
                              ? 'text-emerald-500'
                              : 'text-sky-600 dark:text-sky-400'
                          }`}
                        />
                        <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                          {layer.title}
                        </span>
                      </div>
                      <span
                        dir="ltr"
                        className="font-mono text-[11px] font-semibold tabular-nums text-sky-600 dark:text-sky-400"
                      >
                        {layer.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {layer.detail}
                    </p>
                  </div>

                  {/* Animated vertical connector line between layers */}
                  {idx < t.slide1.archLayers.length - 1 && (
                    <div className="relative flex h-7 w-full items-center justify-center">
                      <div className="h-full w-px bg-slate-300 dark:bg-slate-700" />
                      <motion.span
                        animate={{ y: [-8, 8], opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.35,
                        }}
                        className="absolute h-2 w-2 rounded-full bg-sky-500"
                      />
                      <ArrowDown className="absolute -bottom-1 h-3 w-3 text-slate-400 dark:text-slate-500" />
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
