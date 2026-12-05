import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Clock,
  Cpu,
  FileCode2,
  Filter,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const VECTOR_ICONS = [ShieldAlert, FileCode2, Activity, Clock, Filter] as const;

export function Slide3_ThreatsTree() {
  const { t } = useApp();

  return (
    <div className="mx-auto flex h-full w-full max-w-[94vw] flex-col justify-center gap-6 px-4 py-5 sm:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full space-y-1.5"
      >
        <p className="font-mono text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400">
          {t.slide3.kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          {t.slide3.title}
        </h2>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 sm:text-base">
          {t.slide3.subtitle}
        </p>
      </motion.div>

      {/* High-Impact Projector Quantitative Comparison Table (5 Rows) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.06 }}
        className="overflow-hidden rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-obsidian-900/95 shadow-md"
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-start">
            <thead>
              <tr className="border-b-2 border-slate-200 dark:border-slate-700/90 bg-porcelain-100/95 dark:bg-obsidian-950/75 text-sm sm:text-base">
                <th className="w-[32%] px-6 py-4 text-start font-display font-bold text-slate-800 dark:text-slate-100">
                  {t.slide3.tableHeaders.vector}
                </th>
                <th className="w-[34%] px-6 py-4 text-start font-display font-bold text-amber-800 dark:text-amber-300">
                  <span className="inline-flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <span>{t.slide3.tableHeaders.legacy}</span>
                  </span>
                </th>
                <th className="w-[34%] px-6 py-4 text-start font-display font-bold text-emerald-800 dark:text-emerald-300">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{t.slide3.tableHeaders.ai}</span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/90 dark:divide-slate-800">
              {t.slide3.rows.map((row, index) => {
                const VectorIcon = VECTOR_ICONS[index] ?? Cpu;
                return (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: 0.1 + index * 0.05 }}
                    className="transition-colors hover:bg-porcelain-50/90 dark:hover:bg-obsidian-850/70"
                  >
                    {/* Threat Vector / Metric Name */}
                    <td className="px-6 py-4 align-middle">
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300/80 dark:border-slate-700 bg-porcelain-100 dark:bg-obsidian-850 text-sky-700 dark:text-sky-400">
                          <VectorIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              dir="ltr"
                              className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 tabular-nums"
                            >
                              {row.id}
                            </span>
                            <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 sm:text-base">
                              {row.vector}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Legacy Static Defense Cell + Numeric Badge */}
                    <td className="px-6 py-4 align-middle">
                      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3.5">
                        <span
                          dir="auto"
                          className="inline-flex shrink-0 items-center rounded-full border border-rose-500/40 bg-rose-500/12 px-3.5 py-1 font-mono text-xs font-bold tabular-nums text-rose-800 dark:text-rose-300 sm:text-sm"
                        >
                          {row.legacyMetric}
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                          {row.legacyNote}
                        </span>
                      </div>
                    </td>

                    {/* AI-Enhanced SOC Cell + Numeric Badge */}
                    <td className="px-6 py-4 align-middle bg-emerald-500/[0.03] dark:bg-emerald-500/[0.04]">
                      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3.5">
                        <span
                          dir="auto"
                          className="inline-flex shrink-0 items-center rounded-full border border-emerald-500/45 bg-emerald-500/15 px-3.5 py-1 font-mono text-xs font-bold tabular-nums text-emerald-800 dark:text-emerald-300 sm:text-sm"
                        >
                          {row.aiMetric}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {row.aiNote}
                        </span>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
