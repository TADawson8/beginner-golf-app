import { Calendar, MapPin, Pencil, Plus, Target, Trash2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { ALL_SESSIONS, LONDON_VENUES } from '../data/curriculum';
import type { PracticeNoteInput } from '../hooks/useGolfProgress';
import type { PracticeNote } from '../types/curriculum';

interface PracticeLogProps {
  notes: PracticeNote[];
  preselectedSessionId: string;
  onAddNote: (input: PracticeNoteInput) => void;
  onUpdateNote: (id: string, input: PracticeNoteInput) => void;
  onDeleteNote: (id: string) => void;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getSessionLabel(sessionId: string): string {
  if (sessionId === 'general') return 'General Practice';
  const match = ALL_SESSIONS.find((s) => s.id === sessionId);
  return match ? `Session ${match.number}: ${match.title}` : sessionId;
}

export function PracticeLog({
  notes,
  preselectedSessionId,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}: PracticeLogProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [date, setDate] = useState(getTodayIso);
  const [sessionId, setSessionId] = useState(preselectedSessionId || 'session-1');
  const [venue, setVenue] = useState('');
  const [ballsOrScore, setBallsOrScore] = useState('');
  const [takeaway, setTakeaway] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!editingId && preselectedSessionId) {
      setSessionId(preselectedSessionId);
    }
  }, [preselectedSessionId, editingId]);

  const resetForm = () => {
    setEditingId(null);
    setDate(getTodayIso());
    setSessionId(preselectedSessionId || 'session-1');
    setVenue('');
    setBallsOrScore('');
    setTakeaway('');
    setFormError(null);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!takeaway.trim()) {
      setFormError('Write a quick takeaway before saving your session.');
      return;
    }

    const payload: PracticeNoteInput = {
      date: date || getTodayIso(),
      sessionId,
      venue,
      ballsOrScore,
      takeaway,
    };

    if (editingId) {
      onUpdateNote(editingId, payload);
    } else {
      onAddNote(payload);
    }
    resetForm();
  };

  const startEdit = (note: PracticeNote) => {
    setEditingId(note.id);
    setDate(note.date);
    setSessionId(note.sessionId);
    setVenue(note.venue ?? '');
    setBallsOrScore(note.ballsOrScore ?? '');
    setTakeaway(note.takeaway);
    setFormError(null);
  };

  const sortedNotes = [...notes].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.createdAt.localeCompare(a.createdAt);
  });

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-ink">
              {editingId ? 'Edit Practice Note' : 'Log Range Session'}
            </h2>
            <p className="text-xs text-slate-ink">
              Capture one win, ball count, or game score right after practice.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-ink underline underline-offset-2"
            >
              Cancel edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold text-ink">Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 min-h-11 w-full rounded-xl border border-border-stone bg-canvas/60 px-3 text-sm text-ink"
              />
            </label>

            <label className="block">
              <span className="text-xs font-bold text-ink">Session Focus</span>
              <select
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value)}
                className="mt-1 min-h-11 w-full rounded-xl border border-border-stone bg-canvas/60 px-3 text-sm text-ink"
              >
                {ALL_SESSIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    Session {s.number}: {s.title}
                  </option>
                ))}
                <option value="general">General Practice</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold text-ink">Venue (optional)</span>
              <input
                type="text"
                list="london-venues-list"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. Dukes Meadows"
                className="mt-1 min-h-11 w-full rounded-xl border border-border-stone bg-canvas/60 px-3 text-sm text-ink"
              />
              <datalist id="london-venues-list">
                {LONDON_VENUES.map((v) => (
                  <option key={v.name} value={v.name} />
                ))}
              </datalist>
            </label>

            <label className="block">
              <span className="text-xs font-bold text-ink">
                Balls / Score (optional)
              </span>
              <input
                type="text"
                value={ballsOrScore}
                onChange={(e) => setBallsOrScore(e.target.value)}
                placeholder="e.g. 40 balls, 14/20 pts"
                className="mt-1 min-h-11 w-full rounded-xl border border-border-stone bg-canvas/60 px-3 text-sm text-ink"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-bold text-ink">Quick Takeaways</span>
            <textarea
              rows={3}
              value={takeaway}
              onChange={(e) => {
                setTakeaway(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="What felt easy today? Clean contact off the low tee, 8i carry distance, cue to remember next time..."
              className="mt-1 w-full rounded-xl border border-border-stone bg-canvas/60 p-3 text-sm text-ink"
            />
          </label>

          {formError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-800">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-pine px-4 text-sm font-bold text-white shadow-xs transition hover:bg-pine-hover"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {editingId ? 'Save Changes' : 'Save Practice Note'}
          </button>
        </form>
      </section>

      {/* History */}
      <section aria-labelledby="practice-history-heading" className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 id="practice-history-heading" className="text-sm font-extrabold text-ink uppercase tracking-wider">
            Practice History ({sortedNotes.length})
          </h3>
        </div>

        {sortedNotes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-stone bg-surface p-6 text-center">
            <p className="text-sm font-semibold text-ink">No practice sessions logged yet.</p>
            <p className="mt-1 text-xs text-slate-ink">
              After hitting 40–50 balls, jot down one cue or score above.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedNotes.map((note) => (
              <article
                key={note.id}
                className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span className="inline-flex items-center rounded-md bg-pine-soft px-2.5 py-0.5 text-xs font-bold text-pine">
                      {getSessionLabel(note.sessionId)}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-ink">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {note.date}
                      </span>
                      {note.venue && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {note.venue}
                        </span>
                      )}
                      {note.ballsOrScore && (
                        <span className="inline-flex items-center gap-1 font-semibold text-cue-ink">
                          <Target className="h-3.5 w-3.5" aria-hidden="true" />
                          {note.ballsOrScore}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEdit(note)}
                      aria-label={`Edit practice note from ${note.date}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-ink hover:bg-canvas hover:text-ink"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      aria-label={`Delete practice note from ${note.date}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-ink hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-ink">
                  {note.takeaway}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
