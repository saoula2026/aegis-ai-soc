import { CheckCircle2, ShieldAlert, ShieldCheck, UserCheck, XCircle, Zap } from 'lucide-react';
import { HitlQueueItem } from '../../data/socTelemetry';
import { useApp } from '../../context/AppContext';

export type SoarMode = 'hitl' | 'auto';
export type SoarStatus = 'idle' | 'pending' | 'executing' | 'contained';

export interface SoarAuditEntry {
  id: string;
  timestamp: string;
  mode: SoarMode;
  action: string;
  target?: string;
  outcome: 'contained' | 'dismissed';
}

interface SoarActionBarProps {
  mode: SoarMode;
  onModeChange: (mode: SoarMode) => void;
  status: SoarStatus;
  pendingQueue: HitlQueueItem[];
  auditLog: SoarAuditEntry[];
  onApproveItem: (itemId: string) => void;
  onDismissItem: (itemId: string) => void;
}

export function SoarActionBar({
  mode,
  onModeChange,
  status,
  pendingQueue,
  auditLog,
  onApproveItem,
  onDismissItem,
}: SoarActionBarProps) {
  const { t, language } = useApp();

  const statusText =
    pendingQueue.length > 0
      ? t.soc.soar.statusPending
      : status === 'contained'
        ? t.soc.soar.statusContained
        : status === 'executing'
          ? t.soc.soar.statusExecuting
          : t.soc.soar.statusIdle;

  const statusDot =
    pendingQueue.length > 0
      ? 'bg-amber-500 animate-pulse'
      : status === 'contained'
        ? 'bg-emerald-500'
        : 'bg-slate-400';

  return (
    <section
      aria-label={t.soc.soar.title}
      className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 p-4 shadow-sm space-y-4"
    >
      {/* Top row: Title + SOAR / HITL Policy Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          {pendingQueue.length > 0 ? (
            <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          ) : status === 'contained' ? (
            <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          ) : (
            <Zap className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          )}
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
            {t.soc.soar.title}
          </h3>
          {pendingQueue.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/12 px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums text-amber-800 dark:text-amber-300">
              {pendingQueue.length} {t.soc.soar.pendingBadge}
            </span>
          )}
        </div>

        <div
          role="group"
          aria-label={t.soc.soar.governanceAriaLabel}
          className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 bg-porcelain-100 dark:bg-obsidian-850 p-0.5"
        >
          <button
            type="button"
            onClick={() => onModeChange('hitl')}
            aria-pressed={mode === 'hitl'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              mode === 'hitl'
                ? 'bg-white dark:bg-obsidian-800 text-amber-700 dark:text-amber-300 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-50'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.soc.soar.modeHitl}</span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange('auto')}
            aria-pressed={mode === 'auto'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              mode === 'auto'
                ? 'bg-white dark:bg-obsidian-800 text-sky-700 dark:text-sky-300 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-50'
            }`}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.soc.soar.modeAuto}</span>
          </button>
        </div>
      </div>

      {/* Status Line */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
        <span className={`h-2 w-2 rounded-full shrink-0 ${statusDot}`} />
        <span>{statusText}</span>
      </div>

      {/* Persistent Pending HITL Queue (Each item acts independently; unapproved items stay visible) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
            {t.soc.soar.queueTitle}
          </span>
        </div>

        {pendingQueue.length === 0 ? (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/60 px-3.5 py-3 text-xs font-medium text-slate-600 dark:text-slate-300">
            {t.soc.soar.queueEmpty}
          </div>
        ) : (
          <ul className="space-y-2.5">
            {pendingQueue.map((item) => (
              <li
                key={item.id}
                className="rounded-xl border border-amber-500/35 bg-amber-500/6 dark:bg-amber-500/10 p-3.5 space-y-2.5"
              >
                <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold ${
                          item.severity === 'critical'
                            ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                            : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {t.soc.matrix.severities[item.severity]}
                      </span>
                      <span className="rounded border border-amber-500/40 bg-white/80 dark:bg-obsidian-900 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800 dark:text-amber-300">
                        {item.tier === 'hitl_mandatory'
                          ? t.soc.soar.hitlGateTag
                          : t.soc.soar.soarAutoTag}
                      </span>
                      <span dir="ltr" className="font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {item.timestamp}
                      </span>
                    </div>

                    <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                      {item.title[language]}
                    </p>
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      {item.riskReason[language]}
                    </p>
                    <p dir="ltr" className="font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300 text-start">
                      {item.target} · [{item.probeIds.join(', ')}]
                    </p>
                  </div>

                  {/* Per-item Approve / Dismiss controls */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onDismissItem(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.soc.soar.dismissBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onApproveItem(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-500 active:scale-[0.99] transition-[background-color,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.soc.soar.approveBtn}</span>
                    </button>
                  </div>
                </div>

                <div
                  dir="ltr"
                  className="rounded-md bg-[#0B1120] px-3 py-1.5 font-mono text-[11px] font-medium text-emerald-300 overflow-x-auto text-left"
                >
                  $ {item.command}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Immutable SOAR / HITL Audit Trail */}
      {auditLog.length > 0 && (
        <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
          <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-2">
            {t.soc.soar.auditLogTitle}
          </p>
          <ul className="space-y-1.5">
            {auditLog.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200/80 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850 px-3 py-1.5 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {item.outcome === 'contained' ? (
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full shrink-0 bg-slate-400" />
                  )}
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold shrink-0 ${
                      item.outcome === 'contained'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {item.outcome === 'contained'
                      ? t.soc.soar.approvedOutcome
                      : t.soc.soar.dismissedOutcome}
                  </span>
                  <span dir="ltr" className="font-mono text-[11px] font-medium text-slate-800 dark:text-slate-100 truncate">
                    {item.action}
                  </span>
                </div>
                <span className="font-mono text-[11px] font-medium tabular-nums text-slate-600 dark:text-slate-300">
                  <span dir="ltr">{item.timestamp}</span> ·{' '}
                  {item.mode === 'hitl' ? t.soc.soar.modeHitl : t.soc.soar.modeAuto}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
