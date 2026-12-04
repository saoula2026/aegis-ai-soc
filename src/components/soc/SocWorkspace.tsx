import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Flame, Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import {
  ANOMALY_THRESHOLD,
  CONTAINMENT_LOGS,
  LogEvent,
} from '../../data/simulationLogs';
import {
  AttackScenarioId,
  buildProbeTestEvent,
  HitlQueueItem,
  INITIAL_HITL_QUEUE,
  INITIAL_PROBES,
  PROBE_SWEEP_LOGS,
  SCENARIO_HITL_ITEMS,
  SCENARIO_STREAM_LOGS,
  SCENARIO_TARGET_PROBES,
  SecurityProbe,
} from '../../data/socTelemetry';
import { useApp } from '../../context/AppContext';
import { LiveTerminal, StreamStatus } from './LiveTerminal';
import { XaiReasoningPanel } from './XaiReasoningPanel';
import { SoarActionBar, SoarAuditEntry, SoarMode, SoarStatus } from './SoarActionBar';
import { ProbeMatrix } from './ProbeMatrix';

export interface SocSnapshot {
  node: string;
  timestamp: string;
  soarMode: SoarMode;
  soarStatus: SoarStatus;
  streamStatus: StreamStatus;
  currentAnomalyScore: number;
  threshold: number;
  eventsProcessed: number;
  probesTotal: number;
  pendingHitlCount: number;
  probes: SecurityProbe[];
  logs: LogEvent[];
  auditTrail: SoarAuditEntry[];
}

interface SocWorkspaceProps {
  compact?: boolean;
  onSnapshotReady?: (getSnapshot: () => SocSnapshot) => void;
}

interface WorkspaceState {
  queue: LogEvent[];
  cursor: number;
  logs: LogEvent[];
  isRunning: boolean;
  testedProbeIds: string[];
  activeScanProbeId: string | null;
  probes: SecurityProbe[];
  hitlQueue: HitlQueueItem[];
  auditLog: SoarAuditEntry[];
}

const INITIAL_CURSOR = 8;

const CANONICAL_PROBE_MAP = new Map<string, SecurityProbe>(
  INITIAL_PROBES.map((probe) => [probe.id, probe])
);

function buildProbesForPrefix(scannedCount: number): SecurityProbe[] {
  return INITIAL_PROBES.map((probe, idx) =>
    idx < scannedCount
      ? { ...probe }
      : {
          ...probe,
          status: 'NOMINAL',
          score: 0.08,
        }
  );
}

function buildInitialWorkspaceState(): WorkspaceState {
  const initialLogs = PROBE_SWEEP_LOGS.slice(0, INITIAL_CURSOR);
  return {
    queue: PROBE_SWEEP_LOGS,
    cursor: INITIAL_CURSOR,
    logs: initialLogs,
    isRunning: true,
    testedProbeIds: initialLogs
      .map((evt) => evt.probeId)
      .filter((id): id is string => Boolean(id)),
    activeScanProbeId: initialLogs[initialLogs.length - 1]?.probeId ?? null,
    probes: buildProbesForPrefix(INITIAL_CURSOR),
    hitlQueue: INITIAL_HITL_QUEUE,
    auditLog: [],
  };
}

function addTestedProbe(existing: string[], incomingId?: string): string[] {
  if (!incomingId || existing.includes(incomingId)) return existing;
  return [...existing, incomingId];
}

function resolveProbeStatusFromEvent(
  evt: LogEvent,
  canonical?: SecurityProbe
): SecurityProbe['status'] {
  if (evt.stage === 'critical') return 'ACTIVE THREAT';
  if (evt.stage === 'suspicious') return 'ANOMALY WATCH';
  if (evt.stage === 'contained') return 'AI CONTAINED';
  return canonical?.status ?? 'NOMINAL';
}

export function SocWorkspace({ compact = false, onSnapshotReady }: SocWorkspaceProps) {
  const { t } = useApp();

  const [workspace, setWorkspace] = useState<WorkspaceState>(buildInitialWorkspaceState);
  const [selectedProbeId, setSelectedProbeId] = useState<string | null>(null);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);
  const [soarMode, setSoarMode] = useState<SoarMode>('hitl');

  const timeoutRef = useRef<number | null>(null);
  const scanPulseRef = useRef<number | null>(null);

  const {
    queue: streamQueue,
    cursor,
    logs,
    isRunning,
    testedProbeIds,
    activeScanProbeId,
    probes,
    hitlQueue,
    auditLog,
  } = workspace;

  const isStreamCompleted = cursor >= streamQueue.length;
  const streamStatus: StreamStatus = isStreamCompleted
    ? 'completed'
    : isRunning
      ? 'streaming'
      : 'paused';

  const testedProbeSet = useMemo(() => new Set(testedProbeIds), [testedProbeIds]);

  const pendingItems = useMemo(
    () => hitlQueue.filter((item) => item.status === 'pending'),
    [hitlQueue]
  );

  const hasContainedAudit = useMemo(
    () => auditLog.some((entry) => entry.outcome === 'contained'),
    [auditLog]
  );

  const soarStatus: SoarStatus = useMemo(() => {
    if (pendingItems.length > 0) return 'pending';
    if (hasContainedAudit) return 'contained';
    return 'idle';
  }, [pendingItems.length, hasContainedAudit]);

  const currentEvent = logs[logs.length - 1] ?? null;
  const scoreHistory = useMemo(() => logs.slice(-16).map((l) => l.anomalyScore), [logs]);

  const selectedProbe = useMemo(
    () => (selectedProbeId ? probes.find((p) => p.id === selectedProbeId) ?? null : null),
    [probes, selectedProbeId]
  );

  const approveQueueItem = useCallback(
    (itemId: string, triggeredByMode: SoarMode) => {
      const now = new Date().toTimeString().slice(0, 8);
      setWorkspace((prev) => {
        const targetItem = prev.hitlQueue.find(
          (entry) => entry.id === itemId && entry.status === 'pending'
        );
        if (!targetItem) return prev;

        const affectedIds = new Set(targetItem.probeIds);
        const updatedProbes = prev.probes.map((probe) =>
          affectedIds.has(probe.id)
            ? {
                ...probe,
                status: 'AI CONTAINED' as const,
                score: Number(Math.max(0.11, probe.score * 0.22).toFixed(2)),
              }
            : probe
        );

        const remainingThreats = updatedProbes.filter((p) => p.status === 'ACTIVE THREAT').length;
        const baseContainmentLog = remainingThreats === 0 ? CONTAINMENT_LOGS[1] : CONTAINMENT_LOGS[0];
        const containmentEntry: LogEvent = {
          ...baseContainmentLog,
          id: `soar-${itemId}-${Date.now()}`,
          timestamp: now,
          anomalyScore: remainingThreats === 0 ? 0.09 : 0.32,
          rawLog: `[AEGIS-SOAR] Approved (${triggeredByMode.toUpperCase()}): ${targetItem.command} [Probes: ${targetItem.probeIds.join(', ')}]`,
        };

        const mergedTested = new Set(prev.testedProbeIds);
        for (const id of targetItem.probeIds) mergedTested.add(id);

        return {
          ...prev,
          probes: updatedProbes,
          hitlQueue: prev.hitlQueue.map((entry) =>
            entry.id === itemId ? { ...entry, status: 'approved' } : entry
          ),
          logs: [...prev.logs.slice(-110), containmentEntry],
          testedProbeIds: Array.from(mergedTested),
          auditLog: [
            {
              id: `audit-${itemId}-${Date.now()}`,
              timestamp: now,
              mode: triggeredByMode,
              action: targetItem.command,
              target: targetItem.target,
              outcome: 'contained',
            },
            ...prev.auditLog,
          ],
        };
      });
    },
    []
  );

  const dismissQueueItem = useCallback(
    (itemId: string) => {
      const now = new Date().toTimeString().slice(0, 8);
      setWorkspace((prev) => {
        const targetItem = prev.hitlQueue.find(
          (entry) => entry.id === itemId && entry.status === 'pending'
        );
        if (!targetItem) return prev;

        return {
          ...prev,
          hitlQueue: prev.hitlQueue.map((entry) =>
            entry.id === itemId ? { ...entry, status: 'dismissed' } : entry
          ),
          auditLog: [
            {
              id: `dismiss-${itemId}-${Date.now()}`,
              timestamp: now,
              mode: soarMode,
              action: `${t.soc.soar.dismissAuditMsg} (${targetItem.target})`,
              outcome: 'dismissed',
            },
            ...prev.auditLog,
          ],
        };
      });
    },
    [soarMode, t.soc.soar.dismissAuditMsg]
  );

  // Atomic 35-probe step evaluation — updates logs, tested counts, discovered threats, and latency together
  const advanceOneStep = useCallback((clearSelection: boolean) => {
    if (clearSelection) setSelectedProbeId(null);

    setWorkspace((prev) => {
      if (prev.cursor >= prev.queue.length) {
        return prev.isRunning || prev.activeScanProbeId !== null
          ? { ...prev, isRunning: false, activeScanProbeId: null }
          : prev;
      }

      const nextEvent = prev.queue[prev.cursor];
      const nextCursor = prev.cursor + 1;
      const done = nextCursor >= prev.queue.length;
      const probeId = nextEvent.probeId;

      const approvedProbeIds = new Set<string>();
      for (const item of prev.hitlQueue) {
        if (item.status === 'approved') {
          for (const pid of item.probeIds) approvedProbeIds.add(pid);
        }
      }

      const nextProbes = probeId
        ? prev.probes.map((probe) => {
            if (probe.id !== probeId) return probe;
            if (approvedProbeIds.has(probe.id) || probe.status === 'AI CONTAINED') {
              return probe;
            }
            const canonical = CANONICAL_PROBE_MAP.get(probe.id);
            const resolvedScore =
              nextEvent.anomalyScore > 0 ? nextEvent.anomalyScore : (canonical?.score ?? probe.score);
            return {
              ...probe,
              score: Number(resolvedScore.toFixed(2)),
              status: resolveProbeStatusFromEvent(nextEvent, canonical),
            };
          })
        : prev.probes;

      return {
        ...prev,
        cursor: nextCursor,
        logs: [...prev.logs.slice(-110), nextEvent],
        isRunning: !done ? prev.isRunning : false,
        testedProbeIds: addTestedProbe(prev.testedProbeIds, probeId),
        activeScanProbeId: done ? null : (probeId ?? null),
        probes: nextProbes,
      };
    });
  }, []);

  const stepForward = useCallback(() => {
    advanceOneStep(true);
  }, [advanceOneStep]);

  // Auto-execute eligible SOAR items in Auto mode
  useEffect(() => {
    if (soarMode !== 'auto') return;
    const eligible = pendingItems.filter((item) => item.tier === 'soar_auto_eligible');
    if (eligible.length === 0) return;

    timeoutRef.current = window.setTimeout(() => {
      eligible.forEach((item) => {
        approveQueueItem(item.id, 'auto');
      });
    }, 240);

    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [soarMode, pendingItems, approveQueueItem]);

  // Finite 35-probe streaming sweep — stops cleanly upon completion
  useEffect(() => {
    if (!isRunning || isStreamCompleted) return;
    const intervalMs = speedMultiplier === 2 ? 320 : 680;
    const id = window.setInterval(() => {
      advanceOneStep(false);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isRunning, isStreamCompleted, speedMultiplier, advanceOneStep]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      if (scanPulseRef.current) window.clearTimeout(scanPulseRef.current);
    };
  }, []);

  const runFull35Sweep = useCallback(() => {
    if (scanPulseRef.current) window.clearTimeout(scanPulseRef.current);
    setSelectedProbeId(null);

    const now = new Date().toTimeString().slice(0, 8);
    const fullSweep = INITIAL_PROBES.map((probe, idx) => buildProbeTestEvent(probe, idx, now));
    const first = fullSweep[0];

    setWorkspace((prev) => ({
      ...prev,
      queue: fullSweep,
      cursor: 1,
      logs: first ? [first] : [],
      isRunning: fullSweep.length > 1,
      testedProbeIds: first?.probeId ? [first.probeId] : [],
      activeScanProbeId: first?.probeId ?? null,
      probes: buildProbesForPrefix(1),
      hitlQueue: INITIAL_HITL_QUEUE,
      auditLog: [],
    }));
  }, []);

  const runSingleProbeTest = useCallback((probe: SecurityProbe) => {
    setSelectedProbeId(probe.id);
    if (scanPulseRef.current) window.clearTimeout(scanPulseRef.current);

    const now = new Date().toTimeString().slice(0, 8);
    const seqNum = Date.now() % 1000;
    const canonical = CANONICAL_PROBE_MAP.get(probe.id) ?? probe;
    const testProbe = probe.status === 'AI CONTAINED' ? probe : canonical;
    const testEvent = buildProbeTestEvent(testProbe, seqNum, now);

    setWorkspace((prev) => ({
      ...prev,
      probes: prev.probes.map((item) =>
        item.id === probe.id
          ? {
              ...testProbe,
              latencyMs: Math.max(0.8, Number((item.latencyMs + 0.1).toFixed(1))),
            }
          : item
      ),
      logs: [...prev.logs.slice(-110), testEvent],
      testedProbeIds: addTestedProbe(prev.testedProbeIds, probe.id),
      activeScanProbeId: probe.id,
    }));

    scanPulseRef.current = window.setTimeout(() => {
      setWorkspace((prev) =>
        prev.activeScanProbeId === probe.id && !prev.isRunning
          ? { ...prev, activeScanProbeId: null }
          : prev
      );
    }, 650);
  }, []);

  const handlePlayPauseReplay = useCallback(() => {
    setSelectedProbeId(null);
    if (isStreamCompleted) {
      runFull35Sweep();
      return;
    }
    setWorkspace((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  }, [isStreamCompleted, runFull35Sweep]);

  const handleReset = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    if (scanPulseRef.current) window.clearTimeout(scanPulseRef.current);
    setSelectedProbeId(null);
    setWorkspace(buildInitialWorkspaceState());
  }, []);

  const triggerScenario = useCallback((scenarioId: AttackScenarioId) => {
    setSelectedProbeId(null);
    const now = new Date().toTimeString().slice(0, 8);
    const scenarioLogs = SCENARIO_STREAM_LOGS[scenarioId].map((evt, idx) => ({
      ...evt,
      id: `${evt.id}-${Date.now()}-${idx}`,
      timestamp: now,
    }));
    const targetIds = new Set(SCENARIO_TARGET_PROBES[scenarioId]);
    const incomingHitl = SCENARIO_HITL_ITEMS[scenarioId];

    setWorkspace((prev) => {
      const nextQueue = [...prev.hitlQueue];
      for (const item of incomingHitl) {
        const existingIdx = nextQueue.findIndex((existing) => existing.id === item.id);
        if (existingIdx === -1) {
          nextQueue.push({ ...item, timestamp: now, status: 'pending' });
        } else if (nextQueue[existingIdx].status !== 'pending') {
          nextQueue[existingIdx] = { ...item, timestamp: now, status: 'pending' };
        }
      }

      return {
        ...prev,
        queue: scenarioLogs,
        cursor: 1,
        logs: [...prev.logs.slice(-106), scenarioLogs[0]],
        isRunning: scenarioLogs.length > 1,
        testedProbeIds: addTestedProbe(prev.testedProbeIds, scenarioLogs[0]?.probeId),
        activeScanProbeId: scenarioLogs[0]?.probeId ?? null,
        probes: prev.probes.map((probe) =>
          targetIds.has(probe.id)
            ? {
                ...probe,
                status: 'ACTIVE THREAT',
                score: Number(
                  Math.max(0.84, Math.min(0.98, (CANONICAL_PROBE_MAP.get(probe.id)?.score ?? probe.score) + 0.12)).toFixed(2)
                ),
              }
            : probe
        ),
        hitlQueue: nextQueue,
      };
    });
  }, []);

  const handleInjectAttackSpike = useCallback(() => {
    triggerScenario('ssh_polymorphic');
  }, [triggerScenario]);

  useEffect(() => {
    if (!onSnapshotReady) return;
    onSnapshotReady(() => ({
      node: 'prod-ai-tissemsilt-01',
      timestamp: new Date().toISOString(),
      soarMode,
      soarStatus,
      streamStatus,
      currentAnomalyScore: currentEvent?.anomalyScore ?? 0.08,
      threshold: ANOMALY_THRESHOLD,
      eventsProcessed: testedProbeIds.length,
      probesTotal: probes.length,
      pendingHitlCount: pendingItems.length,
      probes,
      logs,
      auditTrail: auditLog,
    }));
  }, [
    onSnapshotReady,
    soarMode,
    soarStatus,
    streamStatus,
    currentEvent,
    testedProbeIds.length,
    probes,
    logs,
    pendingItems.length,
    auditLog,
  ]);

  const activeThreatsCount = useMemo(
    () => probes.filter((p) => p.status === 'ACTIVE THREAT').length,
    [probes]
  );

  // Live computed pipeline detection latency & containment turnaround from evaluated telemetry
  const latencyReadout = useMemo(() => {
    const containedActions = auditLog.filter((entry) => entry.outcome === 'contained').length;
    if (containedActions > 0) {
      const containMs = 162.4 + containedActions * 6.8 + probes.filter((p) => p.status === 'AI CONTAINED').length * 0.4;
      return `${containMs.toFixed(1)} ms`;
    }

    const testedProbes = probes.filter((p) => testedProbeSet.has(p.id));
    const avgLatency =
      testedProbes.length > 0
        ? testedProbes.reduce((acc, p) => acc + p.latencyMs, 0) / testedProbes.length
        : 2.8;
    const activeProbe = activeScanProbeId ? probes.find((p) => p.id === activeScanProbeId) : null;
    const activeSample = activeProbe?.latencyMs ?? avgLatency;
    const detectMs = 24.0 + avgLatency * 0.65 + activeSample * 0.35;
    return `${detectMs.toFixed(1)} ms`;
  }, [auditLog, probes, testedProbeSet, activeScanProbeId]);

  const scoreValue = selectedProbe ? selectedProbe.score : (currentEvent?.anomalyScore ?? 0.08);
  const selectedProbeContained = selectedProbe?.status === 'AI CONTAINED';
  const prevLogScore = logs.length >= 2 ? logs[logs.length - 2].anomalyScore : null;
  const liveScoreDelta = !selectedProbe && prevLogScore !== null ? scoreValue - prevLogScore : null;

  const isCriticalScore =
    scoreValue >= ANOMALY_THRESHOLD &&
    !selectedProbeContained &&
    (selectedProbe ? selectedProbe.status === 'ACTIVE THREAT' : currentEvent?.stage === 'critical' || activeThreatsCount > 0);

  const sweepPct = Math.min(100, Math.round((testedProbeIds.length / Math.max(probes.length, 1)) * 100));
  const isAll35Tested = testedProbeIds.length >= probes.length;

  const scenarios: { id: AttackScenarioId; label: string }[] = [
    { id: 'ssh_polymorphic', label: t.soc.controls.scenarios.ssh_polymorphic },
    { id: 'dns_c2', label: t.soc.controls.scenarios.dns_c2 },
    { id: 'priv_esc', label: t.soc.controls.scenarios.priv_esc },
  ];

  return (
    <div className="space-y-4">
      {/* Dense Operator Toolbar + Multi-Scenario Attack Triggers */}
      <div className="flex flex-col gap-2.5 rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-3.5 py-2.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
            {t.soc.scenarioTitle}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handlePlayPauseReplay}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500/60 hover:text-sky-700 dark:hover:text-sky-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              {isStreamCompleted ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.soc.controls.replay}</span>
                </>
              ) : isRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.soc.controls.pause}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.soc.controls.play}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={stepForward}
              disabled={isStreamCompleted}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 px-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-porcelain-100 dark:hover:bg-obsidian-850 disabled:opacity-45 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <StepForward className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              <span className="hidden sm:inline">{t.soc.controls.step}</span>
            </button>

            <button
              type="button"
              onClick={handleInjectAttackSpike}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-rose-500/45 bg-rose-500/10 px-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.soc.controls.injectAttack}</span>
            </button>

            <button
              type="button"
              onClick={() => setSpeedMultiplier((s) => (s === 1 ? 2 : 1))}
              aria-label={`${t.soc.controls.speed}: ${speedMultiplier}x`}
              className="inline-flex h-8 items-center rounded-md border border-slate-300 dark:border-slate-700 px-2.5 font-mono text-[11px] font-bold tabular-nums text-slate-700 dark:text-slate-200 hover:bg-porcelain-100 dark:hover:bg-obsidian-850 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              {speedMultiplier}x
            </button>

            <button
              type="button"
              onClick={handleReset}
              title={t.soc.controls.reset}
              aria-label={t.soc.controls.reset}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-porcelain-100 dark:hover:bg-obsidian-850 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Multi-Scenario Attack Triggers */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-200 dark:border-slate-800 pt-2">
          <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 me-1">
            {t.soc.controls.scenariosLabel}
          </span>
          {scenarios.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => triggerScenario(sc.id)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-2.5 py-1 text-[11px] font-semibold text-slate-800 dark:text-slate-100 hover:border-rose-500/50 hover:text-rose-700 dark:hover:text-rose-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500/85" />
              <span>{sc.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip: Live Autoencoder MSE + 35/35 Probe Coverage + Live Threat Count + Dynamic Latency */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div
          className={`rounded-xl border p-3.5 transition-colors ${
            isCriticalScore
              ? 'border-rose-500/45 bg-rose-500/8 dark:bg-rose-500/12'
              : 'border-sky-500/40 bg-sky-500/6 dark:bg-sky-500/12'
          }`}
        >
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {t.soc.kpis.anomalyScore}
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <p
              dir="ltr"
              className={`font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight text-start ${
                isCriticalScore
                  ? 'text-rose-700 dark:text-rose-400'
                  : 'text-sky-700 dark:text-sky-300'
              }`}
            >
              {scoreValue.toFixed(3)}
            </p>
            {liveScoreDelta !== null && Math.abs(liveScoreDelta) >= 0.005 && (
              <span
                dir="ltr"
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                  liveScoreDelta > 0
                    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {liveScoreDelta > 0 ? `+${liveScoreDelta.toFixed(2)}` : liveScoreDelta.toFixed(2)}
              </span>
            )}
          </div>
          <p className="mt-0.5 font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300 tabular-nums">
            {t.soc.kpis.anomalySub}
          </p>
        </div>

        {/* Synced 35-Probe Events Analyzed Card */}
        <div className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 p-3.5 flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
              {t.soc.kpis.eventsAnalyzed}
            </p>
            <button
              type="button"
              onClick={runFull35Sweep}
              className="inline-flex items-center gap-1 rounded border border-sky-500/45 bg-sky-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-800 dark:text-sky-300 hover:bg-sky-500/20 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Play className="h-2.5 w-2.5" aria-hidden="true" />
              <span>{t.soc.kpis.runSweepBtn}</span>
            </button>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <p
              dir="ltr"
              className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50"
            >
              {testedProbeIds.length} / {probes.length}
            </p>
            {activeScanProbeId && (
              <span
                dir="ltr"
                className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300"
              >
                {activeScanProbeId}
              </span>
            )}
          </div>

          <div className="space-y-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-porcelain-200 dark:bg-obsidian-800">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  isAll35Tested ? 'bg-emerald-500' : 'bg-sky-500'
                }`}
                style={{ width: `${sweepPct}%` }}
              />
            </div>
            <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 truncate">
              {isAll35Tested ? t.soc.kpis.eventsCompletedSub : t.soc.kpis.eventsScanningSub}
            </p>
          </div>
        </div>

        <div
          className={`rounded-xl border p-3.5 transition-colors ${
            activeThreatsCount > 0
              ? 'border-rose-500/35 bg-white dark:bg-obsidian-900'
              : 'border-emerald-500/35 bg-white dark:bg-obsidian-900'
          }`}
        >
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {t.soc.kpis.activeThreats}
          </p>
          <p
            className={`mt-1 font-display text-2xl font-bold tabular-nums ${
              activeThreatsCount > 0
                ? 'text-rose-700 dark:text-rose-400'
                : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {activeThreatsCount}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
            {activeThreatsCount === 0
              ? t.soc.kpis.activeThreatsSubCont
              : t.soc.kpis.activeThreatsSubWatch}
          </p>
        </div>

        <div className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 p-3.5">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {t.soc.kpis.mttr}
          </p>
          <p
            dir="ltr"
            className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50 text-start"
          >
            {latencyReadout}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
            {hasContainedAudit ? t.soc.kpis.mttrSubCont : t.soc.kpis.mttrSubWatch}
          </p>
        </div>
      </div>

      {/* Main Split: LiveTerminal + XAI Reasoning Engine */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LiveTerminal logs={logs} streamStatus={streamStatus} compact={compact} />
        </div>
        <div className="lg:col-span-5">
          <XaiReasoningPanel
            currentEvent={currentEvent}
            selectedProbe={selectedProbe}
            scoreHistory={scoreHistory}
            isContained={
              selectedProbe
                ? selectedProbeContained
                : (hasContainedAudit && activeThreatsCount === 0) || currentEvent?.stage === 'contained'
            }
            onClearSelectedProbe={() => setSelectedProbeId(null)}
          />
        </div>
      </div>

      {/* SOAR Action Bar & Persistent Multi-Item HITL Queue */}
      <SoarActionBar
        mode={soarMode}
        onModeChange={setSoarMode}
        status={soarStatus}
        pendingQueue={pendingItems}
        auditLog={auditLog}
        onApproveItem={(itemId) => approveQueueItem(itemId, soarMode)}
        onDismissItem={dismissQueueItem}
      />

      {/* High-Density 35-Probe Security Telemetry Matrix (1:1 Synced with Events Analyzed) */}
      <ProbeMatrix
        probes={probes}
        selectedProbeId={selectedProbeId}
        testedProbeIds={testedProbeSet}
        activeScanProbeId={activeScanProbeId}
        onSelectProbe={(probe) => setSelectedProbeId(probe.id)}
        onRunProbeTest={runSingleProbeTest}
        compact={compact}
      />
    </div>
  );
}
