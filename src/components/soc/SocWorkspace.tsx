import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Flame, Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import {
  ANOMALY_THRESHOLD,
  CONTAINMENT_LOGS,
  LogEvent,
  SIMULATION_LOGS,
} from '../../data/simulationLogs';
import { useApp } from '../../context/AppContext';
import { LiveTerminal } from './LiveTerminal';
import { XaiReasoningPanel } from './XaiReasoningPanel';
import { SoarActionBar, SoarAuditEntry, SoarMode, SoarStatus } from './SoarActionBar';

export interface SocSnapshot {
  node: string;
  timestamp: string;
  soarMode: SoarMode;
  soarStatus: SoarStatus;
  currentAnomalyScore: number;
  threshold: number;
  eventsProcessed: number;
  logs: LogEvent[];
  auditTrail: SoarAuditEntry[];
}

interface SocWorkspaceProps {
  compact?: boolean;
  onSnapshotReady?: (getSnapshot: () => SocSnapshot) => void;
}

export function SocWorkspace({ compact = false, onSnapshotReady }: SocWorkspaceProps) {
  const { t } = useApp();

  const [cursor, setCursor] = useState<number>(2);
  const [logs, setLogs] = useState<LogEvent[]>(() => SIMULATION_LOGS.slice(0, 2));
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);
  const [soarMode, setSoarMode] = useState<SoarMode>('hitl');
  const [soarStatus, setSoarStatus] = useState<SoarStatus>('idle');
  const [auditLog, setAuditLog] = useState<SoarAuditEntry[]>([]);

  const timeoutRef = useRef<number | null>(null);

  const currentEvent = logs[logs.length - 1] ?? null;
  const scoreHistory = useMemo(() => logs.map((l) => l.anomalyScore), [logs]);

  const stagedPlaybookEvent = useMemo(() => {
    for (let i = logs.length - 1; i >= 0; i -= 1) {
      if (logs[i].playbook) return logs[i];
    }
    return null;
  }, [logs]);

  const executeContainment = useCallback(
    (triggeredByMode: SoarMode) => {
      if (soarStatus === 'contained' || soarStatus === 'executing') return;
      setSoarStatus('executing');
      setIsRunning(false);

      const now = new Date().toTimeString().slice(0, 8);
      const commandSummary =
        stagedPlaybookEvent?.playbook?.command ??
        'iptables -I INPUT -s 185.220.101.47 -j DROP && kill -9 48219';

      timeoutRef.current = window.setTimeout(() => {
        const stamped: LogEvent[] = CONTAINMENT_LOGS.map((entry, idx) => ({
          ...entry,
          id: `soar-${Date.now()}-${idx}`,
          timestamp: now,
        }));
        setLogs((prev) => [...prev, ...stamped]);
        setSoarStatus('contained');
        setAuditLog((prev) => [
          {
            id: `audit-${Date.now()}`,
            timestamp: now,
            mode: triggeredByMode,
            action: commandSummary,
            outcome: 'contained',
          },
          ...prev,
        ]);
      }, 220);
    },
    [soarStatus, stagedPlaybookEvent]
  );

  // Advance simulation stream
  const stepForward = useCallback(() => {
    if (soarStatus === 'contained') return;
    setCursor((prevCursor) => {
      if (prevCursor >= SIMULATION_LOGS.length) {
        setIsRunning(false);
        return prevCursor;
      }
      const nextEvent = SIMULATION_LOGS[prevCursor];
      setLogs((prevLogs) => {
        if (prevLogs.some((item) => item.id === nextEvent.id)) return prevLogs;
        return [...prevLogs, nextEvent];
      });
      return prevCursor + 1;
    });
  }, [soarStatus]);

  // Monitor latest event against threshold and SOAR policy
  useEffect(() => {
    if (!currentEvent || soarStatus === 'contained' || soarStatus === 'executing') return;

    if (currentEvent.anomalyScore >= ANOMALY_THRESHOLD) {
      if (soarMode === 'auto' && currentEvent.anomalyScore >= 0.85) {
        executeContainment('auto');
      } else if (soarStatus === 'idle') {
        setSoarStatus('pending');
      }
    }
  }, [currentEvent, soarMode, soarStatus, executeContainment]);

  // Streaming interval
  useEffect(() => {
    if (!isRunning || soarStatus === 'contained') return;
    const intervalMs = speedMultiplier === 2 ? 850 : 1650;
    const id = window.setInterval(() => {
      stepForward();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isRunning, speedMultiplier, stepForward, soarStatus]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleReset = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setCursor(2);
    setLogs(SIMULATION_LOGS.slice(0, 2));
    setSoarStatus('idle');
    setAuditLog([]);
    setIsRunning(true);
  }, []);

  const handleInjectAttackSpike = useCallback(() => {
    if (soarStatus === 'contained') {
      setSoarStatus('idle');
    }
    const targetEnd = SIMULATION_LOGS.length;
    setLogs(SIMULATION_LOGS.slice(0, targetEnd));
    setCursor(targetEnd);
    setIsRunning(false);
  }, [soarStatus]);

  const handleDismiss = useCallback(() => {
    const now = new Date().toTimeString().slice(0, 8);
    setSoarStatus('idle');
    setAuditLog((prev) => [
      {
        id: `dismiss-${Date.now()}`,
        timestamp: now,
        mode: soarMode,
        action: 'Analyst marked anomaly alert as dismissed / suppressed',
        outcome: 'dismissed',
      },
      ...prev,
    ]);
  }, [soarMode]);

  useEffect(() => {
    if (!onSnapshotReady) return;
    onSnapshotReady(() => ({
      node: 'prod-ai-tissemsilt-01',
      timestamp: new Date().toISOString(),
      soarMode,
      soarStatus,
      currentAnomalyScore: currentEvent?.anomalyScore ?? 0.08,
      threshold: ANOMALY_THRESHOLD,
      eventsProcessed: logs.length,
      logs,
      auditTrail: auditLog,
    }));
  }, [onSnapshotReady, soarMode, soarStatus, currentEvent, logs, auditLog]);

  const activeThreatsCount = useMemo(() => {
    if (soarStatus === 'contained') return 0;
    return logs.filter((l) => l.anomalyScore >= ANOMALY_THRESHOLD).length;
  }, [logs, soarStatus]);

  const scoreValue = currentEvent?.anomalyScore ?? 0.08;
  const isCriticalScore = scoreValue >= ANOMALY_THRESHOLD && soarStatus !== 'contained';

  return (
    <div className="space-y-4">
      {/* Dense Operator Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 px-3.5 py-2.5 shadow-sm">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
          {t.soc.scenarioTitle}
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsRunning((prev) => !prev)}
            disabled={cursor >= SIMULATION_LOGS.length && soarStatus !== 'contained'}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-2.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isRunning ? t.soc.controls.pause : t.soc.controls.play}</span>
          </button>

          <button
            type="button"
            onClick={stepForward}
            disabled={cursor >= SIMULATION_LOGS.length || soarStatus === 'contained'}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 px-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-porcelain-100 dark:hover:bg-obsidian-850 disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.soc.controls.step}</span>
          </button>

          <button
            type="button"
            onClick={handleInjectAttackSpike}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-rose-500/40 bg-rose-500/10 px-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <Flame className="h-3.5 w-3.5" />
            <span>{t.soc.controls.injectAttack}</span>
          </button>

          <button
            type="button"
            onClick={() => setSpeedMultiplier((s) => (s === 1 ? 2 : 1))}
            className="inline-flex h-8 items-center rounded-md border border-slate-200 dark:border-slate-700 px-2.5 font-mono text-[11px] font-semibold tabular-nums text-slate-600 dark:text-slate-300 hover:bg-porcelain-100 dark:hover:bg-obsidian-850 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {speedMultiplier}x
          </button>

          <button
            type="button"
            onClick={handleReset}
            title={t.soc.controls.reset}
            aria-label={t.soc.controls.reset}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-porcelain-100 dark:hover:bg-obsidian-850 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Strip: 1 Primary Hero + 3 Neutral Supporting Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div
          className={`rounded-xl border p-3.5 transition-colors ${
            isCriticalScore
              ? 'border-rose-500/40 bg-rose-500/8 dark:bg-rose-500/10'
              : 'border-sky-500/35 bg-sky-500/5 dark:bg-sky-500/10'
          }`}
        >
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            {t.soc.kpis.anomalyScore}
          </p>
          <p
            dir="ltr"
            className={`mt-1 font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight ${
              isCriticalScore
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-sky-600 dark:text-sky-400'
            }`}
          >
            {scoreValue.toFixed(3)}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {t.soc.kpis.anomalySub}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.soc.kpis.eventsAnalyzed}
          </p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {logs.length}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            /var/log/auth.log · auditd
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.soc.kpis.activeThreats}
          </p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {activeThreatsCount}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {soarStatus === 'contained' ? 'Mitigated via SOAR' : 'MITRE T1110 / T1496'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.soc.kpis.mttr}
          </p>
          <p dir="ltr" className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {soarStatus === 'contained' ? '176 ms' : '28.4 ms'}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {soarStatus === 'contained' ? 'Playbook #PB-1496' : 'Inference SLA < 50 ms'}
          </p>
        </div>
      </div>

      {/* Main Split: LiveTerminal + XAI Reasoning Engine */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LiveTerminal logs={logs} isRunning={isRunning} compact={compact} />
        </div>
        <div className="lg:col-span-5">
          <XaiReasoningPanel
            currentEvent={currentEvent}
            scoreHistory={scoreHistory}
            isContained={soarStatus === 'contained'}
          />
        </div>
      </div>

      {/* Bottom SOAR Action Bar */}
      <SoarActionBar
        mode={soarMode}
        onModeChange={setSoarMode}
        status={soarStatus}
        stagedEvent={stagedPlaybookEvent}
        auditLog={auditLog}
        onApproveContainment={() => executeContainment(soarMode)}
        onDismissAlert={handleDismiss}
      />
    </div>
  );
}
