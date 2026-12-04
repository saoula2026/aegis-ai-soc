import { useMemo, useState } from 'react';
import { Activity, CheckCircle2, Play, Search, ShieldCheck, UserCheck, Zap } from 'lucide-react';
import {
  getProbeSeverity,
  ProbeDomain,
  ProbeSeverity,
  ProbeStatus,
  SecurityProbe,
} from '../../data/socTelemetry';
import { useApp } from '../../context/AppContext';

type StatusFilter = 'ALL' | ProbeStatus;
type DomainFilter = 'ALL' | ProbeDomain;

interface ProbeMatrixProps {
  probes: SecurityProbe[];
  selectedProbeId: string | null;
  testedProbeIds: Set<string>;
  activeScanProbeId: string | null;
  onSelectProbe: (probe: SecurityProbe) => void;
  onRunProbeTest: (probe: SecurityProbe) => void;
  compact?: boolean;
}

export function ProbeMatrix({
  probes,
  selectedProbeId,
  testedProbeIds,
  activeScanProbeId,
  onSelectProbe,
  onRunProbeTest,
  compact = false,
}: ProbeMatrixProps) {
  const { t, language } = useApp();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('ALL');
  const [query, setQuery] = useState<string>('');

  const counts = useMemo(() => {
    const res = {
      ALL: probes.length,
      'ACTIVE THREAT': 0,
      'AI CONTAINED': 0,
      'ANOMALY WATCH': 0,
      NOMINAL: 0,
    };
    for (const p of probes) {
      res[p.status] += 1;
    }
    return res;
  }, [probes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return probes.filter((probe) => {
      if (statusFilter !== 'ALL' && probe.status !== statusFilter) return false;
      if (domainFilter !== 'ALL' && probe.domain !== domainFilter) return false;
      if (!q) return true;
      return (
        probe.id.toLowerCase().includes(q) ||
        probe.name[language].toLowerCase().includes(q) ||
        probe.target.toLowerCase().includes(q) ||
        probe.mitre.toLowerCase().includes(q) ||
        (probe.governanceTag?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [probes, statusFilter, domainFilter, query, language]);

  const hasActiveFilters = statusFilter !== 'ALL' || domainFilter !== 'ALL' || query.trim() !== '';

  const resetFilters = () => {
    setStatusFilter('ALL');
    setDomainFilter('ALL');
    setQuery('');
  };

  const statusMeta = (status: ProbeStatus) => {
    switch (status) {
      case 'ACTIVE THREAT':
        return {
          label: t.soc.matrix.statuses.activeThreat,
          dot: 'bg-rose-500 animate-pulse',
          text: 'text-rose-700 dark:text-rose-400',
          contained: false,
        };
      case 'AI CONTAINED':
        return {
          label: t.soc.matrix.statuses.contained,
          dot: 'bg-emerald-500',
          text: 'text-emerald-700 dark:text-emerald-300',
          contained: true,
        };
      case 'ANOMALY WATCH':
        return {
          label: t.soc.matrix.statuses.watch,
          dot: 'bg-amber-500',
          text: 'text-amber-700 dark:text-amber-300',
          contained: false,
        };
      default:
        return {
          label: t.soc.matrix.statuses.nominal,
          dot: 'bg-emerald-500',
          text: 'text-emerald-700 dark:text-emerald-400',
          contained: false,
        };
    }
  };

  const severityMeta = (sev: ProbeSeverity) => {
    switch (sev) {
      case 'critical':
        return {
          label: t.soc.matrix.severities.critical,
          cls: 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300',
        };
      case 'high':
        return {
          label: t.soc.matrix.severities.high,
          cls: 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300',
        };
      case 'medium':
        return {
          label: t.soc.matrix.severities.medium,
          cls: 'border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-300',
        };
      default:
        return {
          label: t.soc.matrix.severities.low,
          cls: 'border-slate-300 dark:border-slate-700 bg-porcelain-100 dark:bg-obsidian-850 text-slate-700 dark:text-slate-300',
        };
    }
  };

  const domainLabel = (domain: ProbeDomain) => t.soc.matrix.domains[domain];

  const filterPills: { key: StatusFilter; label: string; count: number }[] = [
    { key: 'ALL', label: t.soc.matrix.filters.all, count: counts.ALL },
    { key: 'ACTIVE THREAT', label: t.soc.matrix.filters.activeThreat, count: counts['ACTIVE THREAT'] },
    { key: 'AI CONTAINED', label: t.soc.matrix.filters.contained, count: counts['AI CONTAINED'] },
    { key: 'ANOMALY WATCH', label: t.soc.matrix.filters.watch, count: counts['ANOMALY WATCH'] },
    { key: 'NOMINAL', label: t.soc.matrix.filters.nominal, count: counts.NOMINAL },
  ];

  const domainKeys: DomainFilter[] = [
    'ALL',
    'nlp_logs',
    'entropy_auth',
    'dl_malware',
    'lstm_chains',
    'soar_governance',
  ];

  return (
    <section
      aria-label={t.soc.matrix.title}
      className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900 shadow-sm overflow-hidden"
    >
      {/* Matrix Header, Synced Tested/Lab Counters & Search */}
      <div className="border-b border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <Activity className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span>{t.soc.matrix.title}</span>
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                {t.soc.matrix.subtitle}
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-500/45 bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-sky-800 dark:text-sky-300">
              <span dir="ltr">
                {filtered.length} / {probes.length}
              </span>
              <span>{t.soc.matrix.probeCounterUnit}</span>
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                testedProbeIds.size >= probes.length
                  ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-800 dark:text-emerald-300'
                  : 'border-amber-500/45 bg-amber-500/10 text-amber-800 dark:text-amber-300'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span dir="ltr">
                {testedProbeIds.size} / {probes.length}
              </span>
              <span>{t.soc.matrix.testedCounterUnit}</span>
            </span>
          </div>

          {/* Search & Reset */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search
                className="pointer-events-none absolute top-1/2 start-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.soc.matrix.searchPlaceholder}
                aria-label={t.soc.matrix.searchPlaceholder}
                className="h-8 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 ps-8 pe-3 text-xs font-medium text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline px-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
              >
                {t.soc.matrix.resetFilters}
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs (5 Report-Aligned Domains) */}
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={t.soc.matrix.columns.domain}>
          {domainKeys.map((dk) => {
            const active = domainFilter === dk;
            const label = dk === 'ALL' ? t.soc.matrix.domains.all : domainLabel(dk);
            return (
              <button
                key={dk}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDomainFilter(dk)}
                className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                    : 'border-slate-300/80 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 text-slate-700 dark:text-slate-200 hover:border-sky-500/50'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Status Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {filterPills.map((pill) => {
            const active = statusFilter === pill.key;
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => setStatusFilter(pill.key)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? 'border-sky-500/60 bg-sky-500/12 text-sky-800 dark:text-sky-300'
                    : 'border-slate-300/80 dark:border-slate-800 bg-transparent text-slate-700 dark:text-slate-300 hover:bg-porcelain-100 dark:hover:bg-obsidian-850'
                }`}
              >
                <span>{pill.label}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-90">
                  ({pill.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dense Scrollable Probe Table */}
      <div
        className={`aegis-scroll overflow-x-auto overflow-y-auto ${
          compact ? 'max-h-[250px]' : 'max-h-[420px]'
        }`}
      >
        {filtered.length === 0 ? (
          <div className="py-10 text-center text-xs font-medium text-slate-600 dark:text-slate-300">
            {t.soc.matrix.emptyState}
          </div>
        ) : (
          <table className="w-full text-start text-xs">
            <thead className="sticky top-0 z-10 border-b border-slate-300/90 dark:border-slate-800 bg-porcelain-100/95 dark:bg-obsidian-950/95 backdrop-blur-sm text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2 text-start font-semibold">{t.soc.matrix.columns.id}</th>
                <th className="px-3 py-2 text-start font-semibold">{t.soc.matrix.columns.domain}</th>
                <th className="px-3 py-2 text-start font-semibold">{t.soc.matrix.columns.probe}</th>
                <th className="px-3 py-2 text-start font-semibold">{t.soc.matrix.columns.target}</th>
                <th className="px-3 py-2 text-start font-semibold">{t.soc.matrix.columns.severity}</th>
                <th className="px-3 py-2 text-end font-semibold">{t.soc.matrix.columns.score}</th>
                <th className="px-3 py-2 text-start font-semibold">{t.soc.matrix.columns.status}</th>
                <th className="px-3 py-2 text-end font-semibold">{t.soc.matrix.columns.latency}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
              {filtered.map((probe) => {
                const isSelected = probe.id === selectedProbeId;
                const isTested = testedProbeIds.has(probe.id);
                const isScanning = activeScanProbeId === probe.id;
                const sm = statusMeta(probe.status);
                const sev = severityMeta(getProbeSeverity(probe));
                const highRisk = probe.score >= 0.72 && probe.status !== 'AI CONTAINED';

                return (
                  <tr
                    key={probe.id}
                    onClick={() => onSelectProbe(probe)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProbe(probe);
                      }
                    }}
                    className={`cursor-pointer transition-colors duration-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500 ${
                      isScanning
                        ? 'bg-sky-500/15 dark:bg-sky-500/20 border-s-2 border-s-sky-500'
                        : isSelected
                          ? 'bg-sky-500/10 dark:bg-sky-500/15 border-s-2 border-s-sky-500'
                          : 'hover:bg-porcelain-50 dark:hover:bg-obsidian-850/80 border-s-2 border-s-transparent'
                    }`}
                  >
                    <td className="px-3 py-2 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <span
                          dir="ltr"
                          className="font-mono text-[11px] font-bold slashed-zero text-sky-700 dark:text-sky-400 text-start"
                        >
                          {probe.id}
                        </span>
                        <span
                          title={isScanning ? t.soc.matrix.scanningBadge : isTested ? t.soc.matrix.testedBadge : t.soc.matrix.queuedBadge}
                          className={`inline-flex items-center rounded px-1 py-0.5 font-mono text-[9px] font-bold ${
                            isScanning
                              ? 'bg-sky-600 text-white animate-pulse'
                              : isTested
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-slate-200/80 dark:bg-obsidian-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {isScanning
                            ? t.soc.matrix.scanningBadge
                            : isTested
                              ? t.soc.matrix.testedBadge
                              : t.soc.matrix.queuedBadge}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-2 font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {domainLabel(probe.domain)}
                    </td>
                    <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-50 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <span>{probe.name[language]}</span>
                        {probe.governanceTag && (
                          <span
                            dir="ltr"
                            className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                              probe.governanceTag === 'HITL'
                                ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                                : 'bg-sky-500/15 text-sky-800 dark:text-sky-300'
                            }`}
                          >
                            {probe.governanceTag === 'HITL' ? (
                              <UserCheck className="h-2.5 w-2.5" aria-hidden="true" />
                            ) : (
                              <Zap className="h-2.5 w-2.5" aria-hidden="true" />
                            )}
                            {probe.governanceTag}
                          </span>
                        )}
                      </span>
                    </td>
                    <td
                      dir="ltr"
                      className="px-3 py-2 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap text-start"
                    >
                      {probe.target}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-bold ${sev.cls}`}
                      >
                        {sev.label}
                      </span>
                    </td>
                    <td
                      dir="ltr"
                      className={`px-3 py-2 font-mono text-[11px] font-bold tabular-nums text-end whitespace-nowrap ${
                        highRisk
                          ? 'text-rose-700 dark:text-rose-400'
                          : probe.status === 'ANOMALY WATCH'
                            ? 'text-amber-700 dark:text-amber-300'
                            : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {probe.score.toFixed(2)}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      {sm.contained ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 font-semibold text-[11px] text-emerald-700 dark:text-emerald-300">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{sm.label}</span>
                        </span>
                      ) : (
                        <span className={`inline-flex items-center gap-1.5 font-semibold text-[11px] ${sm.text}`}>
                          <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${sm.dot}`} />
                          <span>{sm.label}</span>
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-end">
                      <div className="inline-flex items-center justify-end gap-2">
                        <span
                          dir="ltr"
                          className="font-mono text-[11px] font-medium tabular-nums text-slate-700 dark:text-slate-300"
                        >
                          {probe.latencyMs.toFixed(1)} ms
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRunProbeTest(probe);
                          }}
                          title={`${t.soc.matrix.runTestTooltip} (${probe.id})`}
                          aria-label={`${t.soc.matrix.runTestTooltip} (${probe.id})`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-300/90 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 text-sky-700 dark:text-sky-400 hover:border-sky-500 hover:bg-sky-500/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                        >
                          <Play className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
