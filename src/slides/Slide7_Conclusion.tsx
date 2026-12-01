import { Link } from 'react-router-dom';
import { Award, Compass, FileText, Terminal } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Slide7_Conclusion() {
  const { t } = useApp();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center gap-6 px-4 py-6 sm:px-8">
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
          {t.slide7.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide7.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {t.slide7.subtitle}
        </p>
      </div>

      {/* Key Takeaways Strip */}
      <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse shadow-sm">
        {t.slide7.takeaways.map((item, idx) => (
          <div key={item.title} className="p-5">
            <span className="font-mono text-xs font-semibold tabular-nums text-sky-600 dark:text-sky-400">
              0{idx + 1}
            </span>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
              {item.body}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Asymmetric Split: Research Roadmap + Defense CTA Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900/90 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.slide7.roadmapTitle}
            </h3>
          </div>

          <div className="space-y-3">
            {t.slide7.roadmap.map((step) => (
              <div
                key={step.horizon}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-slate-200/70 dark:border-slate-800 bg-porcelain-50/70 dark:bg-obsidian-850/60 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    dir="ltr"
                    className="rounded bg-sky-600/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400 shrink-0"
                  >
                    {step.horizon}
                  </span>
                  <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {step.item}
                  </span>
                </div>
                <span className="text-xs text-slate-600 dark:text-slate-400">{step.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-sky-500/30 bg-sky-500/5 dark:bg-sky-500/10 p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1 ring-1 ring-slate-200 dark:ring-slate-700">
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
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Award className="h-4 w-4 shrink-0" />
            <span>{t.slide7.defenseBadge}</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/dashboard"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Terminal className="h-4 w-4" />
              <span>{t.slide7.ctaDashboard}</span>
            </Link>
            <Link
              to="/reports"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-sky-500/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>{t.slide7.ctaReports}</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
