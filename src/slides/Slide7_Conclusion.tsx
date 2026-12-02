import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Award, FileText, Terminal } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide7_Conclusion() {
  const { t, dir } = useApp();
  const ForwardArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-6 px-4 py-6 sm:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-1.5">
        <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
          {t.slide7.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide7.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.slide7.subtitle}
        </p>
      </div>

      {/* Ascending 3-Stage Strategic Horizon Timeline */}
      <section aria-label={t.slide7.timelineTitle} className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.slide7.timelineTitle}
          </span>
        </div>

        <div className="relative">
          {/* Horizontal progression rail on desktop */}
          <div className="hidden lg:block absolute top-8 left-6 right-6 h-0.5 bg-gradient-to-r from-sky-500/30 via-sky-500/70 to-emerald-500/80 rtl:bg-gradient-to-l" />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-end">
            {t.slide7.stages.map((item, idx) => {
              // Ascending visual elevation across stages on desktop
              const elevationPadding =
                idx === 0 ? 'lg:mt-10' : idx === 1 ? 'lg:mt-5' : 'lg:mt-0';
              const isFinalStage = idx === 2;

              return (
                <motion.div
                  key={item.stage}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.08 }}
                  className={`relative flex flex-col justify-between gap-3 rounded-xl border p-5 shadow-sm ${elevationPadding} ${
                    isFinalStage
                      ? 'border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-500/10'
                      : idx === 1
                        ? 'border-sky-500/45 bg-sky-500/5 dark:bg-sky-500/10'
                        : 'border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900'
                  }`}
                >
                  {/* Stage Header + Milestone Node */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-6 items-center rounded-md px-2 font-mono text-[11px] font-bold ${
                          isFinalStage
                            ? 'bg-emerald-600 text-white'
                            : 'bg-sky-600 text-white'
                        }`}
                      >
                        {item.stage}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {item.tag}
                      </span>
                    </div>

                    {idx < 2 && (
                      <ForwardArrow className="hidden lg:block h-4 w-4 text-sky-500/70 shrink-0" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>

                  <div className="border-t border-slate-200/70 dark:border-slate-800 pt-2.5 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Horizon {idx + 1}/3
                    </span>
                    <span
                      dir="ltr"
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isFinalStage
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-sky-600 dark:text-sky-400'
                      }`}
                    >
                      {item.metric}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Defense Q&A & Live Demo Launch Bar */}
      <footer className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/90 p-4 sm:flex-row sm:items-center sm:justify-between shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1 ring-1 ring-slate-200 dark:ring-slate-700">
            <img
              src="/assets/univ-tissemsilt-logo.png"
              alt={t.meta.university}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
              {t.meta.author}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {t.meta.university} · {t.meta.degree}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <Award className="h-3.5 w-3.5 shrink-0" />
              <span>{t.slide7.defenseBadge}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Terminal className="h-4 w-4" />
            <span>{t.slide7.ctaDashboard}</span>
          </Link>

          <Link
            to="/reports"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-sky-500/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span>{t.slide7.ctaReports}</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
