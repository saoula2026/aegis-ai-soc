import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Download, Server } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SocSnapshot, SocWorkspace } from '../components/soc/SocWorkspace';

export function StandaloneDashboard() {
  const { t, dir } = useApp();
  const snapshotGetterRef = useRef<(() => SocSnapshot) | null>(null);
  const [exported, setExported] = useState(false);

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;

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
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6">
      {/* Standalone Operator Header */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-2xl">
            {t.soc.headerTitle}
          </h1>
          <p className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Server className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
            <span>{t.soc.headerSubtitle}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <BackArrow className="h-3.5 w-3.5" />
            <span>{t.soc.backToDeck}</span>
          </Link>

          <button
            type="button"
            onClick={handleExportSnapshot}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {exported ? <Check className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
            <span>{exported ? t.soc.exportedToast : t.soc.exportSnapshot}</span>
          </button>
        </div>
      </div>

      <SocWorkspace onSnapshotReady={registerSnapshotGetter} />
    </main>
  );
}
