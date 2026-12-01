import type { PersistedState, PracticeNote } from '../types/curriculum';

export const STORAGE_KEY = 'beginner-golf-app:v1';

export interface ProgressStats {
  completed: number;
  total: number;
  percent: number;
}

export interface ImportParseResult {
  ok: true;
  state: PersistedState;
  summary: {
    completedCount: number;
    milestoneCount: number;
    noteCount: number;
  };
}

export interface ImportParseError {
  ok: false;
  error: string;
}

export function createEmptyState(): PersistedState {
  return {
    version: 1,
    completedIds: [],
    unlockedMilestoneIds: [],
    notes: [],
  };
}

export function computeProgress(
  itemIds: readonly string[],
  completedIds: readonly string[] | ReadonlySet<string>
): ProgressStats {
  const total = itemIds.length;
  if (total === 0) {
    return { completed: 0, total: 0, percent: 0 };
  }
  const completedSet =
    completedIds instanceof Set ? completedIds : new Set(completedIds);
  let completed = 0;
  for (const id of itemIds) {
    if (completedSet.has(id)) {
      completed += 1;
    }
  }
  const percent = Math.round((completed / total) * 100);
  return { completed, total, percent };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeStringArray(
  value: unknown,
  allowed?: ReadonlySet<string>
): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const entry of value) {
    if (typeof entry !== 'string' || entry.trim() === '') continue;
    if (allowed && !allowed.has(entry)) continue;
    if (!seen.has(entry)) {
      seen.add(entry);
      out.push(entry);
    }
  }
  return out;
}

function sanitizeNotes(value: unknown): PracticeNote[] {
  if (!Array.isArray(value)) return [];
  const notes: PracticeNote[] = [];
  for (const raw of value) {
    if (!isRecord(raw)) continue;
    if (
      typeof raw.id !== 'string' ||
      typeof raw.date !== 'string' ||
      typeof raw.sessionId !== 'string' ||
      typeof raw.takeaway !== 'string'
    ) {
      continue;
    }
    const now = new Date().toISOString();
    notes.push({
      id: raw.id,
      date: raw.date,
      sessionId: raw.sessionId,
      venue: typeof raw.venue === 'string' && raw.venue.trim() ? raw.venue.trim() : undefined,
      ballsOrScore:
        typeof raw.ballsOrScore === 'string' && raw.ballsOrScore.trim()
          ? raw.ballsOrScore.trim()
          : undefined,
      takeaway: raw.takeaway,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : now,
    });
  }
  return notes;
}

export function loadState(): PersistedState {
  if (typeof window === 'undefined') {
    return createEmptyState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== 1) {
      return createEmptyState();
    }
    return {
      version: 1,
      completedIds: sanitizeStringArray(parsed.completedIds),
      unlockedMilestoneIds: sanitizeStringArray(parsed.unlockedMilestoneIds),
      notes: sanitizeNotes(parsed.notes),
    };
  } catch {
    return createEmptyState();
  }
}

export function saveState(state: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing write failures.
  }
}

export interface CompactNote {
  i: string;
  d: string;
  s: string;
  t: string;
  v?: string;
  b?: string;
}

export interface CompactSnippet {
  v: 1;
  c?: string[];
  m?: string[];
  n?: CompactNote[];
}

export function buildCompactSnippet(state: PersistedState): string {
  const payload: CompactSnippet = { v: 1 };
  if (state.completedIds.length > 0) {
    payload.c = state.completedIds;
  }
  if (state.unlockedMilestoneIds.length > 0) {
    payload.m = state.unlockedMilestoneIds;
  }
  if (state.notes.length > 0) {
    payload.n = state.notes.map((note) => {
      const compact: CompactNote = {
        i: note.id,
        d: note.date,
        s: note.sessionId,
        t: note.takeaway,
      };
      if (note.venue) compact.v = note.venue;
      if (note.ballsOrScore) compact.b = note.ballsOrScore;
      return compact;
    });
  }
  return JSON.stringify(payload);
}

export function buildExportJson(state: PersistedState): string {
  const payload = {
    app: 'beginner-golf-app',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: state,
  };
  return JSON.stringify(payload, null, 2);
}

function expandCompactNotes(rawNotes: unknown): PracticeNote[] {
  if (!Array.isArray(rawNotes)) return [];
  const notes: PracticeNote[] = [];
  const now = new Date().toISOString();
  for (const raw of rawNotes) {
    if (!isRecord(raw)) continue;
    if (
      typeof raw.i !== 'string' ||
      typeof raw.d !== 'string' ||
      typeof raw.s !== 'string' ||
      typeof raw.t !== 'string'
    ) {
      continue;
    }
    notes.push({
      id: raw.i,
      date: raw.d,
      sessionId: raw.s,
      venue: typeof raw.v === 'string' && raw.v.trim() ? raw.v.trim() : undefined,
      ballsOrScore:
        typeof raw.b === 'string' && raw.b.trim() ? raw.b.trim() : undefined,
      takeaway: raw.t,
      createdAt: now,
      updatedAt: now,
    });
  }
  return notes;
}

export function parseImportJson(
  rawText: string,
  validItemIds: ReadonlySet<string>,
  validMilestoneIds: ReadonlySet<string>
): ImportParseResult | ImportParseError {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'That is not valid JSON.' };
  }

  if (!isRecord(parsed)) {
    return { ok: false, error: 'Invalid backup format: expected a JSON object.' };
  }

  if (parsed.v === 1) {
    if (
      (parsed.c !== undefined && !Array.isArray(parsed.c)) ||
      (parsed.m !== undefined && !Array.isArray(parsed.m)) ||
      (parsed.n !== undefined && !Array.isArray(parsed.n))
    ) {
      return {
        ok: false,
        error: 'Invalid compact snippet structure.',
      };
    }

    const completedIds = sanitizeStringArray(parsed.c, validItemIds);
    const unlockedMilestoneIds = sanitizeStringArray(parsed.m, validMilestoneIds);
    const notes = expandCompactNotes(parsed.n);

    return {
      ok: true,
      state: {
        version: 1,
        completedIds,
        unlockedMilestoneIds,
        notes,
      },
      summary: {
        completedCount: completedIds.length,
        milestoneCount: unlockedMilestoneIds.length,
        noteCount: notes.length,
      },
    };
  }

  const candidate = isRecord(parsed.data) ? parsed.data : parsed;
  if (candidate.version !== 1) {
    return {
      ok: false,
      error: 'Unsupported backup version. Expected Fairway Start version 1 JSON.',
    };
  }

  if (!Array.isArray(candidate.completedIds) || !Array.isArray(candidate.notes)) {
    return {
      ok: false,
      error: 'Backup file is missing required completedIds or notes fields.',
    };
  }

  const completedIds = sanitizeStringArray(candidate.completedIds, validItemIds);
  const unlockedMilestoneIds = sanitizeStringArray(
    candidate.unlockedMilestoneIds,
    validMilestoneIds
  );
  const notes = sanitizeNotes(candidate.notes);

  return {
    ok: true,
    state: {
      version: 1,
      completedIds,
      unlockedMilestoneIds,
      notes,
    },
    summary: {
      completedCount: completedIds.length,
      milestoneCount: unlockedMilestoneIds.length,
      noteCount: notes.length,
    },
  };
}
