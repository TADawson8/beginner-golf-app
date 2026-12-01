import { CheckCircle2, ChevronDown, ChevronRight, ChevronUp, Clock } from 'lucide-react';
import { useState } from 'react';
import { getSessionItemIds, getStageItemIds } from '../data/curriculum';
import type { Stage } from '../types/curriculum';
import { computeProgress } from '../utils/storage';

interface StageListProps {
  stages: Stage[];
  activeStageId: string;
  completedSet: ReadonlySet<string>;
  onSelectSession: (sessionId: string) => void;
}

export function StageList({
  stages,
  activeStageId,
  completedSet,
  onSelectSession,
}: StageListProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => ({
    [activeStageId]: true,
  }));

  const allExpanded = stages.every((stage) => Boolean(expandedIds[stage.id]));

  const toggleStage = (stageId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [stageId]: !prev[stageId],
    }));
  };

  const handleToggleAll = () => {
    const nextState: Record<string, boolean> = {};
    for (const stage of stages) {
      nextState[stage.id] = !allExpanded;
    }
    setExpandedIds(nextState);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xs font-extrabold tracking-wider text-slate-ink uppercase">
          Curriculum Stages
        </h2>
        <button
          type="button"
          onClick={handleToggleAll}
          className="inline-flex min-h-9 items-center rounded-lg px-2.5 text-xs font-bold text-pine hover:bg-pine-soft/60"
        >
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      <div className="space-y-3.5">
        {stages.map((stage) => {
          const stageProgress = computeProgress(getStageItemIds(stage), completedSet);
          const isExpanded = Boolean(expandedIds[stage.id]);
          const isStageDone =
            stageProgress.total > 0 && stageProgress.completed === stageProgress.total;

          return (
            <section
              key={stage.id}
              aria-labelledby={`${stage.id}-heading`}
              className="rounded-2xl border border-border-stone bg-surface shadow-xs"
            >
              <button
                type="button"
                onClick={() => toggleStage(stage.id)}
                aria-expanded={isExpanded}
                aria-controls={`${stage.id}-sessions`}
                className="flex min-h-16 w-full items-start justify-between gap-3 rounded-2xl p-4 text-left transition hover:bg-canvas/50 active:scale-[0.998]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-extrabold tracking-wider text-pine uppercase">
                      Stage {stage.number}
                    </p>
                    {isStageDone && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-pine-soft px-2 py-0.5 text-[11px] font-bold text-pine">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Complete
                      </span>
                    )}
                  </div>
                  <h3
                    id={`${stage.id}-heading`}
                    className="mt-0.5 text-lg font-extrabold text-ink"
                  >
                    {stage.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-ink">{stage.subtitle}</p>

                  <div className="mt-3 flex items-center gap-2.5">
                    <div
                      className="h-2.5 flex-1 overflow-hidden rounded-full bg-border-stone"
                      role="progressbar"
                      aria-valuenow={stageProgress.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Stage ${stage.number} progress`}
                    >
                      <div
                        className="h-full rounded-full bg-pine transition-all duration-300"
                        style={{ width: `${stageProgress.percent}%` }}
                      />
                    </div>
                    <span className="shrink-0 rounded-md bg-pine-soft px-2 py-0.5 text-xs font-bold text-pine">
                      {stageProgress.completed}/{stageProgress.total} ({stageProgress.percent}%)
                    </span>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-canvas text-ink"
                >
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </span>
              </button>

              {isExpanded && (
                <div
                  id={`${stage.id}-sessions`}
                  className="space-y-2.5 border-t border-border-stone p-4 pt-3.5"
                >
                  {stage.sessions.map((session) => {
                    const sessionProgress = computeProgress(
                      getSessionItemIds(session),
                      completedSet
                    );
                    const isDone =
                      sessionProgress.total > 0 &&
                      sessionProgress.completed === sessionProgress.total;

                    return (
                      <button
                        key={session.id}
                        type="button"
                        onClick={() => onSelectSession(session.id)}
                        className="flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border border-border-stone bg-canvas/70 p-3.5 text-left transition hover:border-pine/50 hover:bg-pine-soft/35 active:scale-[0.99]"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center rounded-md bg-surface px-2 py-0.5 text-xs font-bold text-pine ring-1 ring-border-stone">
                              Session {session.number}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-ink">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {session.duration}
                            </span>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-pine">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Complete
                              </span>
                            )}
                          </div>
                          <h4 className="mt-1.5 text-base font-bold text-ink">
                            {session.title}
                          </h4>
                          <p className="mt-0.5 text-sm text-slate-ink">
                            {session.subtitle}
                          </p>

                          <div className="mt-2.5 flex items-center gap-2.5">
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-border-stone">
                              <div
                                className="h-full rounded-full bg-pine transition-all duration-300"
                                style={{ width: `${sessionProgress.percent}%` }}
                              />
                            </div>
                            <span className="shrink-0 text-xs font-bold text-slate-ink">
                              {sessionProgress.completed}/{sessionProgress.total}
                            </span>
                          </div>
                        </div>

                        <ChevronRight
                          className="h-5 w-5 shrink-0 text-slate-ink"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
