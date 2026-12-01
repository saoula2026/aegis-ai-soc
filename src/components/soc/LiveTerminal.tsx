import { useEffect, useRef } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { LogEvent } from '../../data/simulationLogs';
import { useApp } from '../../context/AppContext';

interface LiveTerminalProps {
  logs: LogEvent[];
  isRunning: boolean;
  compact?: boolean;
}

export function LiveTerminal({ logs, isRunning, compact = false }: LiveTerminalProps) {
  const { t } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs.length]);

  return (
    <section
      aria-label={t.soc.terminal.title}
      className="flex flex-col rounded-xl border border-slate-800 bg-[#0B1120] text-slate-200 shadow-sm overflow-hidden"
    >
      {/* Terminal header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-800/90 bg-[#070C17] px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <TerminalIcon className="h-3.5 w-3.5 shrink-0 text-sky-400" />
          <span className="truncate text-xs font-semibold text-slate-200">
            {t.soc.terminal.title}
          </span>
          <span
            dir="ltr"
            className="hidden sm:inline-block rounded bg-slate-800/80 px-2 py-0.5 font-mono text-[11px] text-slate-400"
          >
            {t.soc.terminal.source}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-[11px] tabular-nums text-slate-400">
            {logs.length} {t.soc.terminal.linesUnit}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium">
            <span
              className={`h-2 w-2 rounded-full ${
                isRunning ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'
              }`}
            />
            <span className={isRunning ? 'text-emerald-400' : 'text-slate-400'}>
              {isRunning ? t.soc.terminal.liveBadge : t.soc.terminal.pausedBadge}
            </span>
          </span>
        </div>
      </div>

      {/* Strictly LTR & Always-Dark (#0B1120) terminal body */}
      <div
        ref={scrollRef}
        dir="ltr"
        className={`aegis-scroll overflow-y-auto overflow-x-auto bg-[#0B1120] p-3.5 font-mono text-[12px] leading-relaxed text-left ${
          compact ? 'h-[260px]' : 'h-[340px] lg:h-[400px]'
        }`}
      >
        {logs.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-500">
            {t.soc.terminal.waiting}
          </div>
        ) : (
          <ul className="space-y-1.5">
            {logs.map((entry) => {
              const lineColor =
                entry.severity === 'critical'
                  ? 'text-rose-300 bg-rose-950/30 border-l-2 border-rose-500'
                  : entry.severity === 'warn'
                    ? 'text-amber-200 bg-amber-950/20 border-l-2 border-amber-500'
                    : entry.severity === 'action'
                      ? 'text-emerald-300 bg-emerald-950/25 border-l-2 border-emerald-500'
                      : 'text-slate-300 border-l-2 border-transparent';

              return (
                <li
                  key={entry.id}
                  className={`rounded-r px-2.5 py-1 break-all sm:break-words ${lineColor}`}
                >
                  <span className="mr-2 select-none text-slate-500 tabular-nums">
                    [{entry.timestamp}]
                  </span>
                  <span className="mr-2 inline-block min-w-[54px] font-semibold text-sky-400">
                    {entry.source}
                  </span>
                  <span>{entry.rawLog}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
