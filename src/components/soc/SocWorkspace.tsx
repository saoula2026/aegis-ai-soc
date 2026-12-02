import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Flame, Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import {
  ANOMALY_THRESHOLD,
  CONTAINMENT_LOGS,
  LogEvent,
  SIMULATION_LOGS,
} from '../../data/simulationLogs';
import {
  AttackScenarioId,
  BACKGROUND_HEARTBEAT_LOGS,
  INITIAL_PROBES,
  SCENARIO_STREAM_LOGS,
  SCENARIO_TARGET_PROBES,
  SecurityProbe,
} from '../../data/socTelemetry';
import { useApp } from '../../context/AppContext';
import { LiveTerminal } from './LiveTerminal';
import { XaiReasoningPanel } from './XaiReasoningPanel';
import { SoarActionBar, SoarAuditEntry, SoarMode, SoarStatus } from './SoarActionBar';
import { ProbeMatrix } from './ProbeMatrix';

export interface SocSnapshot {
  node: string;
  timestamp: string;
  soarMode: SoarMode;
  soarStatus: SoarStatus;
  currentAnomalyScore: number;
  threshold: number;
  eventsProcessed: number;
  probesTotal: number;
  probes: SecurityProbe[];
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
  const [heartbeatIdx, setHeartbeatIdx] = useState<number>(0);
  const [logs, setLogs] = useState<LogEvent[]>(() => SIMULATION_LOGS.slice(0, 2));
  const [probes, setProbes] = useState<SecurityProbe[]>(() => INITIAL_PROBES);
  const [selectedProbeId, setSelectedProbeId] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);
  const [soarMode, setSoarMode] = useState<SoarMode>('hitl');
  const [soarStatus, setSoarStatus] = useState<SoarStatus>('idle');
  const [auditLog, setAuditLog] = useState<SoarAuditEntry[]>([]);

  const timeoutRef = useRef<number | null>(null);

  const currentEvent = logs[logs.length - 1] ?? null;
  const scoreHistory = useMemo(() => logs.slice(-16).map((l) => l.anomalyScore), [logs]);

  const selectedProbe = useMemo(
    () => (selectedProbeId ? probes.find((p) => p.id === selectedProbeId) ?? null : null),
    [probes, selectedProbeId]
  );

  const stagedPlaybookEvent = useMemo(() => {
    if (selectedProbe?.playbook) {
      return {
        id: selectedProbe.id,
        timestamp: new Date().toTimeString().slice(0, 8),
        source: 'auditd' as const,
        severity: 'critical' as const,
        rawLog: '',
        anomalyScore: selectedProbe.score,
        stage: 'critical' as const,
        mitreTags: [selectedProbe.mitre],
        shapFeatures: selectedProbe.shapFeatures,
        reasoning: selectedProbe.reasoning,
        playbook: selectedProbe.playbook,
      };
    }
    for (let i = logs.length - 1; i >= 0; i -= 1) {
      if (logs[i].playbook) return logs[i];
    }
    return null;
  }, [logs, selectedProbe]);

  const executeContainment = useCallback(
    (triggeredByMode: SoarMode) => {
      if (soarStatus === 'contained' || soarStatus === 'executing') return;
      setSoarStatus('executing');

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
        setLogs((prev) => [...prev.slice(-110), ...stamped]);
        setProbes((prev) =>
          prev.map((probe) =>
            probe.status === 'ACTIVE THREAT'
              ? {
                  ...probe,
                  status: 'AI CONTAINED',
                  score: Number(Math.max(0.11, probe.score * 0.22).toFixed(2)),
                }
              : probe
          )
        );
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

  // Advance simulation stream + continuous lab heartbeat + live micro-jitter on nominal probes
  const stepForward = useCallback(() => {
    const now = new Date().toTimeString().slice(0, 8);

    if (cursor < SIMULATION_LOGS.length && soarStatus !== 'contained') {
      const nextEvent = SIMULATION_LOGS[cursor];
      setLogs((prev) => [...prev.slice(-110), nextEvent]);
      setCursor((c) => c + 1);
    } else {
      const template =
        BACKGROUND_HEARTBEAT_LOGS[heartbeatIdx % BACKGROUND_HEARTBEAT_LOGS.length];
      setLogs((prev) => [
        ...prev.slice(-110),
        {
          ...template,
          id: `hb-${Date.now()}-${heartbeatIdx}`,
          timestamp: now,
        },
      ]);
      setHeartbeatIdx((h) => h + 1);
    }

    // Subtle real-time latency/score telemetry fluctuation on probes
    setProbes((prev) =>
      prev.map((probe, idx) => {
        if (probe.status === 'ACTIVE THREAT') return probe;
        const delta = ((heartbeatIdx + idx) % 3 === 0 ? 0.01 : -0.01);
        const nextScore = Math.min(0.68, Math.max(0.03, Number((probe.score + delta).toFixed(2))));
        const nextLat = Math.max(1.1, Number((probe.latencyMs + ((idx % 2 === 0 ? 0.1 : -0.1))).toFixed(1)));
        return { ...probe, score: nextScore, latencyMs: nextLat };
      })
    );
  }, [cursor, heartbeatIdx, soarStatus]);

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

  // Continuous streaming interval
  useEffect(() => {
    if (!isRunning) return;
    const intervalMs = speedMultiplier === 2 ? 850 : 1650;
    const id = window.setInterval(() => {
      stepForward();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isRunning, speedMultiplier, stepForward]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleReset = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setCursor(2);
    setHeartbeatIdx(0);
    setLogs(SIMULATION_LOGS.slice(0, 2));
    setProbes(INITIAL_PROBES);
    setSelectedProbeId(null);
    setSoarStatus('idle');
    setAuditLog([]);
    setIsRunning(true);
  }, []);

  const triggerScenario = useCallback((scenarioId: AttackScenarioId) => {
    const now = new Date().toTimeString().slice(0, 8);
    const scenarioLogs = SCENARIO_STREAM_LOGS[scenarioId].map((evt, idx) => ({
      ...evt,
      id: `${evt.id}-${Date.now()}-${idx}`,
      timestamp: now,
    }));
    const targetIds = new Set(SCENARIO_TARGET_PROBES[scenarioId]);

    setSoarStatus('pending');
    setSelectedProbeId(null);
    setLogs((prev) => [...prev.slice(-108), ...scenarioLogs]);
    setProbes((prev) =>
      prev.map((probe) =>
        targetIds.has(probe.id)
          ? {
              ...probe,
              status: 'ACTIVE THREAT',
              score: Number(Math.max(0.84, Math.min(0.98, probe.score + 0.35)).toFixed(2)),
            }
          : probe
      )
    );
  }, []);

  const handleInjectAttackSpike = useCallback(() => {
    triggerScenario('ssh_cryptojack');
    setCursor(SIMULATION_LOGS.length);
  }, [triggerScenario]);

  const handleDismiss = useCallback(() => {
    const now = new Date().toTimeString().slice(0, 8);
    setSoarStatus('idle');
    setAuditLog((prev) => [
      {
        id: `dismiss-${Date.now()}`,
        timestamp: now,
        mode: soarMode,
        action: t.soc.soar.dismissAuditMsg,
        outcome: 'dismissed',
      },
      ...prev,
    ]);
  }, [soarMode, t.soc.soar.dismissAuditMsg]);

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
      probesTotal: probes.length,
      probes,
      logs,
      auditTrail: auditLog,
    }));
  }, [onSnapshotReady, soarMode, soarStatus, currentEvent, logs, probes, auditLog]);

  const activeThreatsCount = useMemo(
    () => probes.filter((p) => p.status === 'ACTIVE THREAT').length,
    [probes]
  );

  const scoreValue = selectedProbe ? selectedProbe.score : (currentEvent?.anomalyScore ?? 0.08);
  const isCriticalScore = scoreValue >= ANOMALY_THRESHOLD && soarStatus !== 'contained';

  const scenarios: { id: AttackScenarioId; label: string }[] = [
    { id: 'ssh_cryptojack', label: t.soc.controls.scenarios.ssh_cryptojack },
    { id: 'dns_c2', label: t.soc.controls.scenarios.dns_c2 },
    { id: 'priv_esc', label: t.soc.controls.scenarios.priv_esc },
  ];

  return (
    <div className="space-y-4">
      {/* Dense Operator Toolbar + Multi-Scenario Attack Triggers */}
      <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 px-3.5 py-2.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
            {t.soc.scenarioTitle}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-2.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isRunning ? t.soc.controls.pause : t.soc.controls.play}</span>
            </button>

            <button
              type="button"
              onClick={stepForward}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 px-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-porcelain-100 dark:hover:bg-obsidian-850 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <StepForward className="h-3.5 w-3.5 rtl:rotate-180" />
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

        {/* Multi-Scenario Attack Triggers */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 dark:border-slate-800 pt-2">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 me-1">
            {t.soc.controls.scenariosLabel}
          </span>
          {scenarios.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => triggerScenario(sc.id)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700/80 bg-porcelain-50 dark:bg-obsidian-850 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-rose-500/50 hover:text-rose-600 dark:hover:text-rose-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500/80" />
              <span>{sc.label}</span>
            </button>
          ))}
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
            className={`mt-1 font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight text-start ${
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
            {t.soc.kpis.eventsSub}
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
            {activeThreatsCount === 0
              ? t.soc.kpis.activeThreatsSubCont
              : t.soc.kpis.activeThreatsSubWatch}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.soc.kpis.mttr}
          </p>
          <p dir="ltr" className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50 text-start">
            {soarStatus === 'contained' ? '176 ms' : '28.4 ms'}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {soarStatus === 'contained' ? t.soc.kpis.mttrSubCont : t.soc.kpis.mttrSubWatch}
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
            selectedProbe={selectedProbe}
            scoreHistory={scoreHistory}
            isContained={soarStatus === 'contained'}
          />
        </div>
      </div>

      {/* SOAR Action Bar */}
      <SoarActionBar
        mode={soarMode}
        onModeChange={setSoarMode}
        status={soarStatus}
        stagedEvent={stagedPlaybookEvent}
        auditLog={auditLog}
        onApproveContainment={() => executeContainment(soarMode)}
        onDismissAlert={handleDismiss}
      />

      {/* High-Density 36-Probe Security Telemetry Matrix */}
      <ProbeMatrix
        probes={probes}
        selectedProbeId={selectedProbeId}
        onSelectProbe={(probe) => setSelectedProbeId(probe.id)}
        compact={compact}
      />
    </div>
  );
}
