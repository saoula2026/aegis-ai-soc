import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Download, Server } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SocSnapshot, SocWorkspace } from '../components/soc/SocWorkspace';

export function StandaloneDashboard() {
  const { t } = useApp();
  const snapshotGetterRef = useRef<(() => SocSnapshot) | null>(null);
  const [exported, setExported] = useState(false);

  const registerSnapshotGetter = useCallback((getter: () => SocSnapshot) => {
    snapshotGetterRef.current = getter;
  }, []);

  const handleExportSnapshot = () => {
    if (!snapshotGetterRef.current) return;
    const payload = snapshotGetterRef.current();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `aegis-soc-snapshot-${Date.now()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setExported(true);
    window.setTimeout(() => setExported(false), 2400);
  };

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-5 sm:px-6">
      {/* Standalone Operator Header */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-300/80 dark:border-slate-800 pb-4">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-2xl">
            {t.soc.headerTitle}
          </h1>
          <p className="mt-1 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <Server className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{t.soc.headerSubtitle}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/presentation"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-700 dark:hover:text-sky-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{t.soc.backToDeck}</span>
          </Link>

          <button
            type="button"
            onClick={handleExportSnapshot}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {exported ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{exported ? t.soc.exportedToast : t.soc.exportSnapshot}</span>
          </button>
        </div>
      </div>

      <SocWorkspace onSnapshotReady={registerSnapshotGetter} />
    </main>
  );
}
