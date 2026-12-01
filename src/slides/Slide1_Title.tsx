import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, BookOpen, GraduationCap, ShieldCheck, Terminal, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide1_Title() {
  const { t, nextSlide, dir } = useApp();
  const ForwardArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center gap-8 px-4 py-6 sm:px-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left/Start 7 columns: Editorial Academic Thesis Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-5"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
            {t.slide1.kicker}
          </p>

          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-[52px] lg:leading-[1.08] text-balance">
            {t.slide1.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {t.slide1.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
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

        {/* Right/End 5 columns: Academic Credential Dossier */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/90 p-6 shadow-sm"
        >
          <div className="flex items-center gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-slate-200 dark:ring-slate-700 shadow-sm">
              <img
                src="/assets/univ-tissemsilt-logo.png"
                alt={t.meta.university}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.slide1.institutionLabel}
              </p>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {t.meta.university}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {t.meta.faculty}
              </p>
            </div>
          </div>

          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <User className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">{t.slide1.authorLabel}</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">
                  {t.meta.author}
                </dd>
                <dd className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.meta.authorNative}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">{t.meta.degree}</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-200">
                  {t.meta.academicYear}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">{t.slide1.courseLabel}</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-200">{t.meta.course}</dd>
              </div>
            </div>
          </dl>

          <div className="mt-5 flex items-center justify-between rounded-lg bg-porcelain-100 dark:bg-obsidian-850 px-3.5 py-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              AEGIS AI-SOC Engine v1.0
            </span>
            <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
              Ubuntu 24.04 · XAI · SOAR
            </span>
          </div>
        </motion.aside>
      </div>

      {/* Bottom architectural strip: 3 Research Pillars */}
      <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-obsidian-900/70 md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
        {t.slide1.pillars.map((pillar) => (
          <div key={pillar.title} className="p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {pillar.title}
              </h3>
              <span dir="ltr" className="font-mono text-xs font-semibold tabular-nums text-sky-600 dark:text-sky-400">
                {pillar.metric}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
