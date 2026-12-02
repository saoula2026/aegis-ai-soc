import { CheckCircle2, ShieldAlert, ShieldCheck, UserCheck, XCircle, Zap } from 'lucide-react';
import { LogEvent } from '../../data/simulationLogs';
import { useApp } from '../../context/AppContext';

export type SoarMode = 'hitl' | 'auto';
export type SoarStatus = 'idle' | 'pending' | 'executing' | 'contained';

export interface SoarAuditEntry {
  id: string;
  timestamp: string;
  mode: SoarMode;
  action: string;
  outcome: 'contained' | 'dismissed';
}

interface SoarActionBarProps {
  mode: SoarMode;
  onModeChange: (mode: SoarMode) => void;
  status: SoarStatus;
  stagedEvent: LogEvent | null;
  auditLog: SoarAuditEntry[];
  onApproveContainment: () => void;
  onDismissAlert: () => void;
}

export function SoarActionBar({
  mode,
  onModeChange,
  status,
  stagedEvent,
  auditLog,
  onApproveContainment,
  onDismissAlert,
}: SoarActionBarProps) {
  const { t } = useApp();

  const statusText =
    status === 'contained'
      ? t.soc.soar.statusContained
      : status === 'executing'
        ? t.soc.soar.statusExecuting
        : status === 'pending'
          ? t.soc.soar.statusPending
          : t.soc.soar.statusIdle;

  const statusDot =
    status === 'contained'
      ? 'bg-emerald-500'
      : status === 'pending' || status === 'executing'
        ? 'bg-amber-500 animate-pulse'
        : 'bg-slate-400';

  return (
    <section
      aria-label={t.soc.soar.title}
      className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4 shadow-sm space-y-4"
    >
      {/* Top row: Title + Autonomous / HITL Policy Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          {status === 'contained' ? (
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          ) : status === 'pending' ? (
            <ShieldAlert className="h-4 w-4 text-amber-500" />
          ) : (
            <Zap className="h-4 w-4 text-sky-500" />
          )}
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.soc.soar.title}
          </h3>
        </div>

        <div
          role="group"
          aria-label="SOAR governance mode"
          className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-porcelain-100 dark:bg-obsidian-850 p-0.5"
        >
          <button
            type="button"
            onClick={() => onModeChange('hitl')}
            aria-pressed={mode === 'hitl'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              mode === 'hitl'
                ? 'bg-white dark:bg-obsidian-800 text-amber-600 dark:text-amber-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            {t.soc.soar.modeHitl}
          </button>

          <button
            type="button"
            onClick={() => onModeChange('auto')}
            aria-pressed={mode === 'auto'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              mode === 'auto'
                ? 'bg-white dark:bg-obsidian-800 text-sky-600 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            {t.soc.soar.modeAuto}
          </button>
        </div>
      </div>

      {/* Status + Staged Playbook */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
            <span className={`h-2 w-2 rounded-full shrink-0 ${statusDot}`} />
            <span>{statusText}</span>
          </div>

          {stagedEvent?.playbook && (
            <div className="space-y-1.5 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-porcelain-50/70 dark:bg-obsidian-850/60 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span>{t.soc.soar.playbookLabel}</span>
                <span dir="ltr" className="font-mono tabular-nums">
                  IP: {stagedEvent.playbook.targetIp} · PID: {stagedEvent.playbook.targetPid} (
                  {stagedEvent.playbook.targetBinary})
                </span>
              </div>
              <div
                dir="ltr"
                className="rounded bg-[#0B1120] px-3 py-2 font-mono text-xs text-emerald-300 overflow-x-auto"
              >
                $ {stagedEvent.playbook.command}
              </div>
            </div>
          )}
        </div>

        {/* Action Gate Buttons */}
        <div className="lg:col-span-5 flex flex-wrap items-center justify-end gap-2.5">
          {status === 'pending' && (
            <>
              <button
                type="button"
                onClick={onDismissAlert}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-850 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <XCircle className="h-3.5 w-3.5" />
                {t.soc.soar.dismissBtn}
              </button>
              <button
                type="button"
                onClick={onApproveContainment}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-500 active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.soc.soar.approveBtn}
              </button>
            </>
          )}

          {status === 'idle' && stagedEvent?.playbook && (
            <button
              type="button"
              onClick={onApproveContainment}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-500/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              {t.soc.soar.executeManualBtn}
            </button>
          )}
        </div>
      </div>

      {/* Immutable SOAR Audit Trail */}
      {auditLog.length > 0 && (
        <div className="border-t border-slate-200/70 dark:border-slate-800 pt-3">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {t.soc.soar.auditLogTitle}
          </p>
          <ul className="space-y-1.5">
            {auditLog.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-porcelain-50 dark:bg-obsidian-850 px-3 py-1.5 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                      item.outcome === 'contained' ? 'bg-emerald-500' : 'bg-slate-400'
                    }`}
                  />
                  <span dir="ltr" className="font-mono text-[11px] text-slate-700 dark:text-slate-200 truncate">
                    {item.action}
                  </span>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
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
