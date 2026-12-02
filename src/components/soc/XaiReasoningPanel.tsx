import { motion } from 'framer-motion';
import { Activity, Brain, Info } from 'lucide-react';
import { ANOMALY_THRESHOLD, LogEvent } from '../../data/simulationLogs';
import { SecurityProbe } from '../../data/socTelemetry';
import { useApp } from '../../context/AppContext';

interface XaiReasoningPanelProps {
  currentEvent: LogEvent | null;
  selectedProbe: SecurityProbe | null;
  scoreHistory: number[];
  isContained: boolean;
}

export function XaiReasoningPanel({
  currentEvent,
  selectedProbe,
  scoreHistory,
  isContained,
}: XaiReasoningPanelProps) {
  const { t, language } = useApp();

  const score = selectedProbe ? selectedProbe.score : (currentEvent?.anomalyScore ?? 0.08);
  const stage: 'nominal' | 'suspicious' | 'critical' | 'contained' = selectedProbe
    ? selectedProbe.status === 'AI CONTAINED'
      ? 'contained'
      : selectedProbe.status === 'ACTIVE THREAT'
        ? 'critical'
        : selectedProbe.status === 'ANOMALY WATCH'
          ? 'suspicious'
          : 'nominal'
    : isContained
      ? 'contained'
      : (currentEvent?.stage ?? 'nominal');

  const statusMeta = {
    nominal: {
      label: t.soc.xai.normalState,
      dotClass: 'bg-emerald-500',
      textClass: 'text-emerald-600 dark:text-emerald-400',
      barClass: 'bg-emerald-500',
    },
    suspicious: {
      label: t.soc.xai.suspiciousState,
      dotClass: 'bg-amber-500',
      textClass: 'text-amber-600 dark:text-amber-400',
      barClass: 'bg-amber-500',
    },
    critical: {
      label: t.soc.xai.criticalState,
      dotClass: 'bg-rose-500',
      textClass: 'text-rose-600 dark:text-rose-400',
      barClass: 'bg-rose-500',
    },
    contained: {
      label: t.soc.xai.containedState,
      dotClass: 'bg-sky-500',
      textClass: 'text-sky-600 dark:text-sky-400',
      barClass: 'bg-sky-500',
    },
  }[stage];

  const points = scoreHistory.length > 0 ? scoreHistory : [0.08];
  const width = 180;
  const height = 36;
  const coords = points.map((val, idx) => {
    const x = points.length === 1 ? width : (idx / Math.max(points.length - 1, 1)) * width;
    const y = height - Math.min(Math.max(val, 0), 1) * (height - 6) - 3;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const polylinePoints = coords.join(' ');
  const areaPoints = `0,${height} ${polylinePoints} ${width},${height}`;

  const shapList =
    selectedProbe?.shapFeatures ??
    currentEvent?.shapFeatures ?? [
      { feature: 'auth_method_ed25519', value: 'nominal', weight: 0.03 },
      { feature: 'cpu_nice_drift', value: '0.4%', weight: 0.02 },
      { feature: 'outbound_stratum_port', value: 'none', weight: 0.01 },
    ];

  const mitreTags = selectedProbe
    ? [`${selectedProbe.id} · ${selectedProbe.mitre}`]
    : (currentEvent?.mitreTags ?? []);

  const diagnostic =
    selectedProbe?.reasoning[language] ??
    currentEvent?.reasoning[language] ??
    (language === 'fr'
      ? 'Système en état nominal. L’autoencodeur analyse chaque événement syslog en temps réel.'
      : language === 'ar'
        ? 'النظام في حالة طبيعية. يقوم نموذج Autoencoder بتحليل كل سجل لحظياً.'
        : 'System operating within nominal baseline. Autoencoder scores every incoming telemetry event.');

  return (
    <section
      aria-label={t.soc.xai.title}
      className="flex h-full flex-col justify-between gap-4 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4 shadow-sm"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 border-b border-slate-200/70 dark:border-slate-800 pb-3">
        <div>
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Brain className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>{t.soc.xai.title}</span>
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {selectedProbe
              ? `${selectedProbe.id} · ${selectedProbe.name[language]}`
              : t.soc.xai.subtitle}
          </p>
        </div>

        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 ${statusMeta.textClass}`}>
          <span className={`h-2 w-2 rounded-full ${statusMeta.dotClass}`} />
          {statusMeta.label}
        </span>
      </div>

      {/* Autoencoder Reconstruction Error Gauge + Sparkline */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-center rounded-lg border border-slate-200/80 dark:border-slate-800/90 bg-porcelain-50/70 dark:bg-obsidian-850/60 p-3.5">
        <div className="sm:col-span-7 space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {t.soc.xai.autoencoderLabel}
            </span>
            <span
              dir="ltr"
              className={`font-mono text-2xl font-bold tabular-nums tracking-tight ${statusMeta.textClass}`}
            >
              {score.toFixed(3)}
            </span>
          </div>

          <div dir="ltr" className="relative h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              animate={{ width: `${Math.min(score * 100, 100)}%` }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`h-full rounded-full ${statusMeta.barClass}`}
            />
            <div
              title={`${t.soc.xai.thresholdLabel} = ${ANOMALY_THRESHOLD}`}
              className="absolute top-0 bottom-0 w-0.5 bg-slate-900 dark:bg-white/80"
              style={{ left: `${ANOMALY_THRESHOLD * 100}%` }}
            />
          </div>

          <div dir="ltr" className="flex items-center justify-between font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
            <span>0.000</span>
            <span>
              {t.soc.xai.thresholdLabel} = {ANOMALY_THRESHOLD.toFixed(2)}
            </span>
            <span>1.000</span>
          </div>
        </div>

        {/* Inline SVG Trajectory Sparkline */}
        <div className="sm:col-span-5 flex flex-col items-end justify-center border-t sm:border-t-0 sm:border-s border-slate-200/80 dark:border-slate-800 pt-2 sm:pt-0 sm:ps-3">
          <span className="mb-1 inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
            <Activity className="h-3 w-3 text-sky-500" />
            {t.soc.xai.sparklineLabel}
          </span>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-9 w-full max-w-[180px] overflow-visible"
            aria-label={t.soc.xai.sparklineLabel}
          >
            <defs>
              <linearGradient id="aegis-spark-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1={height - ANOMALY_THRESHOLD * (height - 6) - 3}
              x2={width}
              y2={height - ANOMALY_THRESHOLD * (height - 6) - 3}
              stroke="currentColor"
              strokeDasharray="3 3"
              className="text-rose-500/45"
              strokeWidth="1"
            />
            <polygon points={areaPoints} fill="url(#aegis-spark-fill)" />
            <polyline
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={polylinePoints}
            />
          </svg>
        </div>
      </div>

      {/* SHAP Feature Attributions (Horizontal Bars) */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            {t.soc.xai.shapTitle}
          </span>
          {mitreTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {mitreTags.map((tag) => (
                <span
                  key={tag}
                  dir="ltr"
                  className="rounded border border-slate-200 dark:border-slate-700 bg-porcelain-100 dark:bg-obsidian-850 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          {shapList.map((item) => {
            const pct = Math.min((item.weight / 0.5) * 100, 100);
            const highImpact = item.weight >= 0.25;
            return (
              <div key={item.feature} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      dir="ltr"
                      className="font-mono text-[11px] font-medium text-slate-800 dark:text-slate-200 truncate"
                    >
                      {item.feature}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate"
                    >
                      ({item.value})
                    </span>
                  </div>
                  <span
                    dir="ltr"
                    className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                      highImpact
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-sky-600 dark:text-sky-400'
                    }`}
                  >
                    +{item.weight.toFixed(2)}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-porcelain-100 dark:bg-obsidian-800 overflow-hidden">
                  <motion.div
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className={`h-full rounded-full ${highImpact ? 'bg-rose-500' : 'bg-sky-500'}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Analyst Reasoning Diagnostic */}
      <div className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-porcelain-50 dark:bg-obsidian-850/70 p-3">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
          <div>
            <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {t.soc.xai.reasoningTitle}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {diagnostic}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
