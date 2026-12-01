import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Lightbulb,
  NotebookPen,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getSessionItemIds } from '../data/curriculum';
import type { ItemKind, Session, TrackableItem } from '../types/curriculum';
import { computeProgress } from '../utils/storage';

interface SessionDetailProps {
  session: Session;
  completedSet: ReadonlySet<string>;
  onToggleItem: (id: string) => void;
  onBack: () => void;
  onLogPractice: (sessionId: string) => void;
}

const KIND_LABELS: Record<ItemKind, { label: string; badgeClass: string }> = {
  checkpoint: {
    label: 'Setup',
    badgeClass: 'bg-slate-100 text-slate-800 ring-slate-300',
  },
  drill: {
    label: 'Drill',
    badgeClass: 'bg-pine-soft text-pine ring-pine/30',
  },
  game: {
    label: 'Game',
    badgeClass: 'bg-cue-bg text-cue-ink ring-cue-border/40',
  },
  rule: {
    label: 'Scramble Rule',
    badgeClass: 'bg-pine-soft text-pine ring-pine/30',
  },
  etiquette: {
    label: 'Etiquette',
    badgeClass: 'bg-slate-100 text-slate-800 ring-slate-300',
  },
};

function TrackableChecklistRow({
  item,
  checked,
  onToggle,
}: {
  item: TrackableItem;
  checked: boolean;
  onToggle: (id: string) => void;
}) {
  const kindMeta = KIND_LABELS[item.kind];

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onToggle(item.id)}
      className={`flex min-h-14 w-full items-start gap-3.5 rounded-xl border p-4 text-left transition active:scale-[0.995] ${
        checked
          ? 'border-pine/40 bg-pine-soft/50'
          : 'border-border-stone bg-canvas/60 hover:border-pine/50 hover:bg-surface'
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition ${
          checked
            ? 'border-pine bg-pine text-white'
            : 'border-ink/50 bg-surface text-transparent'
        }`}
      >
        <Check className="h-4.5 w-4.5 stroke-[3]" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ring-1 ${kindMeta.badgeClass}`}
          >
            {kindMeta.label}
          </span>
          {item.targetScore && (
            <span className="inline-flex items-center gap-1 rounded-md bg-cue-bg px-2 py-0.5 text-[11px] font-bold text-cue-ink ring-1 ring-cue-border/40">
              <Target className="h-3 w-3" aria-hidden="true" />
              {item.targetScore}
            </span>
          )}
        </div>

        <p
          className={`mt-1.5 text-base font-bold ${
            checked ? 'text-pine line-through decoration-pine/60' : 'text-ink'
          }`}
        >
          {item.title}
        </p>

        <p className={`mt-1 text-sm leading-relaxed ${checked ? 'text-slate-ink' : 'text-ink/85'}`}>
          {item.summary}
        </p>

        {item.details && item.details.length > 0 && (
          <ul className="mt-2 space-y-1 border-l-2 border-border-stone pl-3 text-sm text-slate-ink">
            {item.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
      </div>
    </button>
  );
}

function getDefaultOpenParts(
  session: Session,
  completedSet: ReadonlySet<string>
): Record<string, boolean> {
  if (session.parts.length <= 1) {
    return Object.fromEntries(session.parts.map((part) => [part.id, true]));
  }
  const hasIncompletePart = session.parts.some((part) =>
    part.items.some((item) => !completedSet.has(item.id))
  );
  const next: Record<string, boolean> = {};
  for (const part of session.parts) {
    const partHasIncomplete = part.items.some((item) => !completedSet.has(item.id));
    next[part.id] = hasIncompletePart ? partHasIncomplete : true;
  }
  return next;
}

export function SessionDetail({
  session,
  completedSet,
  onToggleItem,
  onBack,
  onLogPractice,
}: SessionDetailProps) {
  const [troubleshootingOpen, setTroubleshootingOpen] = useState(false);
  const [openPartIds, setOpenPartIds] = useState<Record<string, boolean>>(() =>
    getDefaultOpenParts(session, completedSet)
  );
  const progress = computeProgress(getSessionItemIds(session), completedSet);
  const hasMultipleParts = session.parts.length > 1;

  useEffect(() => {
    setOpenPartIds(getDefaultOpenParts(session, completedSet));
    setTroubleshootingOpen(false);
    // Reset part expansion only when switching sessions.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.id]);

  const togglePart = (partId: string) => {
    setOpenPartIds((prev) => ({
      ...prev,
      [partId]: !prev[partId],
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border-stone bg-surface px-3.5 text-sm font-semibold text-ink shadow-xs transition hover:bg-pine-soft/40"
        >
          <ArrowLeft className="h-4 w-4 text-pine" aria-hidden="true" />
          All Sessions
        </button>
        <span className="rounded-full bg-pine-soft px-3 py-1 text-xs font-bold text-pine">
          {progress.completed} / {progress.total} ({progress.percent}%)
        </span>
      </div>

      {/* Session header card */}
      <section className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-pine px-2.5 py-0.5 text-xs font-bold text-white">
            Session {session.number}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-ink">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {session.duration}
          </span>
        </div>

        <h2 className="mt-2 text-xl font-extrabold tracking-tight text-ink">
          {session.title}
        </h2>
        <p className="mt-0.5 text-sm text-slate-ink">{session.subtitle}</p>

        <div
          className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-border-stone"
          role="progressbar"
          aria-valuenow={progress.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Session ${session.number} completion`}
        >
          <div
            className="h-full rounded-full bg-pine transition-all duration-300"
            style={{ width: `${progress.percent}%` }}
          />
        </div>

        <div className="mt-3.5">
          <p className="text-[11px] font-bold tracking-wider text-slate-ink uppercase">
            Equipment
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {session.equipment.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-border-stone bg-canvas px-2.5 py-1 text-xs font-semibold text-ink"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Golden Rule Banner */}
        <div className="mt-4 rounded-xl border-l-4 border-cue-border bg-cue-bg p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-cue-ink uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Golden Rule
          </div>
          <p className="mt-1 text-sm font-semibold text-cue-ink">
            {session.goldenRule}
          </p>
        </div>
      </section>

      {/* Focus Parts */}
      {session.parts.map((part) => {
        const partProgress = computeProgress(
          part.items.map((item) => item.id),
          completedSet
        );
        const isPartOpen = !hasMultipleParts || Boolean(openPartIds[part.id]);

        return (
          <section
            key={part.id}
            aria-labelledby={`${part.id}-title`}
            className="rounded-2xl border border-border-stone bg-surface shadow-xs"
          >
            {hasMultipleParts ? (
              <button
                type="button"
                onClick={() => togglePart(part.id)}
                aria-expanded={isPartOpen}
                className="flex min-h-14 w-full items-start justify-between gap-3 rounded-2xl p-4 text-left transition hover:bg-canvas/50"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 id={`${part.id}-title`} className="text-base font-extrabold text-ink">
                      {part.title}
                    </h3>
                    {part.duration && (
                      <span className="rounded-md bg-canvas px-2 py-0.5 text-xs font-semibold text-slate-ink">
                        {part.duration}
                      </span>
                    )}
                    <span className="rounded-md bg-pine-soft px-2 py-0.5 text-xs font-bold text-pine">
                      {partProgress.completed}/{partProgress.total}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-ink">
                    <span className="font-semibold text-ink">Goal:</span> {part.goal}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-canvas text-ink"
                >
                  {isPartOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>
            ) : (
              <div className="p-4 pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 id={`${part.id}-title`} className="text-base font-extrabold text-ink">
                    {part.title}
                  </h3>
                  {part.duration && (
                    <span className="rounded-md bg-canvas px-2 py-0.5 text-xs font-semibold text-slate-ink">
                      {part.duration}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-ink">
                  <span className="font-semibold text-ink">Goal:</span> {part.goal}
                </p>
              </div>
            )}

            {isPartOpen && (
              <div className={hasMultipleParts ? 'border-t border-border-stone p-4' : 'p-4 pt-3.5'}>
                {part.oneCue && (
                  <div className="rounded-xl border border-cue-border/60 bg-cue-bg p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-cue-ink uppercase">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                      The One Cue
                    </div>
                    <p className="mt-1 text-base font-extrabold italic text-cue-ink">
                      {part.oneCue}
                    </p>
                    {part.oneCueDetail && (
                      <p className="mt-1 text-sm text-cue-ink">{part.oneCueDetail}</p>
                    )}
                  </div>
                )}

                <div className={part.oneCue ? 'mt-4 space-y-2.5' : 'space-y-2.5'}>
                  {part.items.map((item) => (
                    <TrackableChecklistRow
                      key={item.id}
                      item={item}
                      checked={completedSet.has(item.id)}
                      onToggle={onToggleItem}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        );
      })}

      {/* Collapsible Troubleshooting Cheat Sheet */}
      <section className="rounded-2xl border border-border-stone bg-surface shadow-xs">
        <button
          type="button"
          onClick={() => setTroubleshootingOpen((open) => !open)}
          aria-expanded={troubleshootingOpen}
          className="flex min-h-14 w-full items-center justify-between gap-3 p-4 text-left"
        >
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 shrink-0 text-cue-border" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-extrabold text-ink">
                {session.troubleshootingTitle}
              </h3>
              <p className="text-xs text-slate-ink">
                Tap to see quick fixes for common misses
              </p>
            </div>
          </div>
          {troubleshootingOpen ? (
            <ChevronUp className="h-5 w-5 shrink-0 text-slate-ink" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-5 w-5 shrink-0 text-slate-ink" aria-hidden="true" />
          )}
        </button>

        {troubleshootingOpen && (
          <div className="space-y-3 border-t border-border-stone p-4">
            {session.troubleshooting.map((row) => (
              <div
                key={row.miss}
                className="rounded-xl border border-border-stone bg-canvas/70 p-3.5"
              >
                <p className="text-sm font-bold text-ink">{row.miss}</p>
                <p className="mt-1 text-xs text-slate-ink">
                  <span className="font-semibold text-ink">Cause:</span> {row.cause}
                </p>
                <p className="mt-2 rounded-lg bg-cue-bg px-3 py-2 text-sm font-semibold italic text-cue-ink">
                  {row.fix}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Jump to Practice Log */}
      <button
        type="button"
        onClick={() => onLogPractice(session.id)}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-pine px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-pine-hover"
      >
        <NotebookPen className="h-4 w-4" aria-hidden="true" />
        Log Range Notes for Session {session.number}
      </button>
    </div>
  );
}
