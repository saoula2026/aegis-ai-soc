import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SocWorkspace } from '../components/soc/SocWorkspace';

export function Slide6_SOCDashboard() {
  const { t } = useApp();

  return (
    <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col justify-center gap-4 px-4 py-4 sm:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl space-y-1">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
            {t.slide6.kicker}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            {t.slide6.title}
          </h2>
          <p className="text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
            {t.slide6.subtitle}
          </p>
        </div>

        <Link
          to="/dashboard"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-sky-500/50 bg-sky-500/12 px-3.5 py-2 text-xs font-semibold text-sky-800 dark:text-sky-300 hover:bg-sky-500/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span>{t.slide6.expandBtn}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <SocWorkspace compact />
    </div>
  );
}
