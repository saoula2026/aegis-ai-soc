import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, FileCode2, FileText, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ReportsPlaceholder() {
  const { t, dir } = useApp();
  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200/80 dark:border-slate-800 pb-6">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium tracking-wider text-sky-600 dark:text-sky-400">
            {t.reports.kicker}
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            {t.reports.title}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.reports.subtitle}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 self-start rounded-md border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
          <Clock className="h-3.5 w-3.5" />
          {t.reports.statusBadge}
        </span>
      </div>

      {/* Planned Export Pipelines */}
      <section className="space-y-3">
        <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
          {t.reports.plannedTitle}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.reports.formats.map((fmt) => (
            <div
              key={fmt.ext}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="rounded bg-porcelain-100 dark:bg-obsidian-850 px-2 py-0.5 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400"
                  >
                    {fmt.ext}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {fmt.eta}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {fmt.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {fmt.desc}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                <FileCode2 className="h-3.5 w-3.5" />
                <span>Schema Ready</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Audit Manifest Preview */}
      <section className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            {t.reports.previewTitle}
          </h2>
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
        </div>

        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
          {t.reports.previewMeta.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <pre
          dir="ltr"
          className="overflow-x-auto rounded-lg bg-[#0B1120] p-4 font-mono text-xs text-slate-300 leading-relaxed"
        >
{`{
  "manifest_version": "aegis-audit/1.0",
  "institution": "University of Tissemsilt — Master 1 AI",
  "author": "Saoula Youcef Abderrazak",
  "incident_id": "INC-2026-1201-XMRIG",
  "mitre_techniques": ["T1110", "T1059.004", "T1496"],
  "integrity_sha256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
}`}
        </pre>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span>{t.reports.backDashboard}</span>
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <BackArrow className="h-3.5 w-3.5" />
          <span>{t.reports.backDeck}</span>
        </Link>
      </div>
    </main>
  );
}
