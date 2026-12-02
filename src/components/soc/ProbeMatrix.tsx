import { useMemo, useState } from 'react';
import { Activity, Search } from 'lucide-react';
import { ProbeDomain, ProbeStatus, SecurityProbe } from '../../data/socTelemetry';
import { useApp } from '../../context/AppContext';

type StatusFilter = 'ALL' | ProbeStatus;
type DomainFilter = 'ALL' | ProbeDomain;

interface ProbeMatrixProps {
  probes: SecurityProbe[];
  selectedProbeId: string | null;
  onSelectProbe: (probe: SecurityProbe) => void;
  compact?: boolean;
}

export function ProbeMatrix({
  probes,
  selectedProbeId,
  onSelectProbe,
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
        probe.mitre.toLowerCase().includes(q)
      );
    });
  }, [probes, statusFilter, domainFilter, query, language]);

  const statusMeta = (status: ProbeStatus) => {
    switch (status) {
      case 'ACTIVE THREAT':
        return {
          label: t.soc.matrix.statuses.activeThreat,
          dot: 'bg-rose-500 animate-pulse',
          text: 'text-rose-600 dark:text-rose-400',
        };
      case 'AI CONTAINED':
        return {
          label: t.soc.matrix.statuses.contained,
          dot: 'bg-sky-500',
          text: 'text-sky-600 dark:text-sky-400',
        };
      case 'ANOMALY WATCH':
        return {
          label: t.soc.matrix.statuses.watch,
          dot: 'bg-amber-500',
          text: 'text-amber-600 dark:text-amber-400',
        };
      default:
        return {
          label: t.soc.matrix.statuses.nominal,
          dot: 'bg-emerald-500',
          text: 'text-emerald-600 dark:text-emerald-400',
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
    'auth',
    'network',
    'process',
    'integrity',
    'ai_sec',
    'cloud',
  ];

  return (
    <section
      aria-label={t.soc.matrix.title}
      className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 shadow-sm overflow-hidden"
    >
      {/* Matrix Header & Filter Bar */}
      <div className="border-b border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Activity className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />
              <span>{t.soc.matrix.title}</span>
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.soc.matrix.subtitle}
            </p>
          </div>

          {/* Search & Domain Select */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 start-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.soc.matrix.searchPlaceholder}
                aria-label={t.soc.matrix.searchPlaceholder}
                className="h-8 w-full rounded-md border border-slate-200 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 ps-8 pe-3 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>

            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as DomainFilter)}
              aria-label={t.soc.matrix.columns.domain}
              className="h-8 rounded-md border border-slate-200 dark:border-slate-700 bg-porcelain-50 dark:bg-obsidian-850 px-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            >
              {domainKeys.map((dk) => (
                <option key={dk} value={dk}>
                  {dk === 'ALL' ? t.soc.matrix.domains.all : domainLabel(dk)}
                </option>
              ))}
            </select>
          </div>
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
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? 'border-sky-500/50 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200/80 dark:border-slate-800 bg-transparent text-slate-600 dark:text-slate-400 hover:bg-porcelain-100 dark:hover:bg-obsidian-850'
                }`}
              >
                <span>{pill.label}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-80">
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
          <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
            {t.soc.matrix.emptyState}
          </div>
        ) : (
          <table className="w-full text-start text-xs">
            <thead className="sticky top-0 z-10 border-b border-slate-200/90 dark:border-slate-800 bg-porcelain-50/95 dark:bg-obsidian-950/95 backdrop-blur-sm text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-3 py-2 text-start font-medium">{t.soc.matrix.columns.id}</th>
                <th className="px-3 py-2 text-start font-medium">{t.soc.matrix.columns.domain}</th>
                <th className="px-3 py-2 text-start font-medium">{t.soc.matrix.columns.probe}</th>
                <th className="px-3 py-2 text-start font-medium">{t.soc.matrix.columns.target}</th>
                <th className="px-3 py-2 text-end font-medium">{t.soc.matrix.columns.score}</th>
                <th className="px-3 py-2 text-start font-medium">{t.soc.matrix.columns.status}</th>
                <th className="px-3 py-2 text-end font-medium">{t.soc.matrix.columns.latency}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
              {filtered.map((probe) => {
                const isSelected = probe.id === selectedProbeId;
                const sm = statusMeta(probe.status);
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
                      isSelected
                        ? 'bg-sky-500/8 dark:bg-sky-500/12 border-s-2 border-s-sky-500'
                        : 'hover:bg-porcelain-50 dark:hover:bg-obsidian-850/70 border-s-2 border-s-transparent'
                    }`}
                  >
                    <td
                      dir="ltr"
                      className="px-3 py-2 font-mono text-[11px] font-semibold slashed-zero text-sky-600 dark:text-sky-400 whitespace-nowrap text-start"
                    >
                      {probe.id}
                    </td>
                    <td className="px-3 py-2 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {domainLabel(probe.domain)}
                    </td>
                    <td className="px-3 py-2 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      {probe.name[language]}
                    </td>
                    <td
                      dir="ltr"
                      className="px-3 py-2 font-mono text-[11px] text-slate-600 dark:text-slate-300 whitespace-nowrap text-start"
                    >
                      {probe.target}
                    </td>
                    <td
                      dir="ltr"
                      className={`px-3 py-2 font-mono text-[11px] font-bold tabular-nums text-end whitespace-nowrap ${
                        highRisk
                          ? 'text-rose-600 dark:text-rose-400'
                          : probe.status === 'ANOMALY WATCH'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {probe.score.toFixed(2)}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 font-semibold text-[11px] ${sm.text}`}>
                        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${sm.dot}`} />
                        {sm.label}
                      </span>
                    </td>
                    <td
                      dir="ltr"
                      className="px-3 py-2 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 text-end whitespace-nowrap"
                    >
                      {probe.latencyMs.toFixed(1)} ms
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
