import { ArrowRight, Award } from 'lucide-react';
import type { Session } from '../types/curriculum';
import type { ProgressStats } from '../utils/storage';

interface OverallProgressCardProps {
  overall: ProgressStats;
  completedSessionsCount: number;
  totalSessionsCount: number;
  nextSession: Session;
  onOpenSession: (sessionId: string) => void;
}

export function OverallProgressCard({
  overall,
  completedSessionsCount,
  totalSessionsCount,
  nextSession,
  onOpenSession,
}: OverallProgressCardProps) {
  return (
    <section
      aria-label="Overall progress"
      className="rounded-2xl border border-border-stone bg-pine p-5 text-white shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-white/80 uppercase">
            Overall Progress
          </p>
          <p className="mt-1 text-3xl font-extrabold tracking-tight">
            {overall.percent}%
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          {completedSessionsCount} / {totalSessionsCount} sessions complete
        </span>
      </div>

      <div
        className="mt-4 h-3 w-full overflow-hidden rounded-full bg-white/20"
        role="progressbar"
        aria-valuenow={overall.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Overall curriculum completion"
      >
        <div
          className="h-full rounded-full bg-white transition-all duration-300"
          style={{ width: `${overall.percent}%` }}
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between text-xs text-white/85">
        <span>
          {overall.completed} of {overall.total} goals, drills &amp; checkpoints
        </span>
      </div>

      <button
        type="button"
        onClick={() => onOpenSession(nextSession.id)}
        className="mt-4 flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-white px-4 py-2.5 text-left text-sm font-bold text-pine shadow-xs transition hover:bg-pine-soft active:scale-[0.99]"
      >
        <span className="truncate">
          {overall.percent === 100
            ? `Review Session ${nextSession.number}: ${nextSession.title}`
            : `Continue Session ${nextSession.number}: ${nextSession.title}`}
        </span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    </section>
  );
}
