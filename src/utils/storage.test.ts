import { describe, expect, it } from 'vitest';
import {
  ALL_MILESTONE_IDS,
  ALL_SESSIONS,
  ALL_TRACKABLE_ITEM_IDS,
  BAG_UNLOCK_MILESTONES,
  STAGES,
  getSessionItemIds,
} from '../data/curriculum';
import {
  buildCompactSnippet,
  buildExportJson,
  computeProgress,
  createEmptyState,
  parseImportJson,
} from './storage';
import type { PersistedState } from '../types/curriculum';

describe('curriculum data integrity', () => {
  it('contains all 6 sessions across 4 stages', () => {
    expect(STAGES).toHaveLength(4);
    expect(ALL_SESSIONS).toHaveLength(6);
    expect(ALL_SESSIONS.map((s) => s.number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('has unique non-empty IDs for every trackable item', () => {
    expect(ALL_TRACKABLE_ITEM_IDS.length).toBeGreaterThan(20);
    const seen = new Set<string>();
    for (const id of ALL_TRACKABLE_ITEM_IDS) {
      expect(id.trim().length).toBeGreaterThan(0);
      expect(seen.has(id)).toBe(false);
      seen.add(id);
    }
  });

  it('has unique non-empty IDs for every bag unlock milestone', () => {
    expect(BAG_UNLOCK_MILESTONES.length).toBe(5);
    expect(new Set(ALL_MILESTONE_IDS).size).toBe(BAG_UNLOCK_MILESTONES.length);
  });
});

describe('computeProgress', () => {
  it('returns 0% for empty item lists', () => {
    expect(computeProgress([], ['a'])).toEqual({
      completed: 0,
      total: 0,
      percent: 0,
    });
  });

  it('counts only IDs belonging to the target list and rounds percentage', () => {
    const s1Ids = getSessionItemIds(ALL_SESSIONS[0]);
    const completed = [s1Ids[0], s1Ids[1], 'unrelated-id-from-other-session'];
    const result = computeProgress(s1Ids, completed);
    expect(result.completed).toBe(2);
    expect(result.total).toBe(s1Ids.length);
    expect(result.percent).toBe(Math.round((2 / s1Ids.length) * 100));
  });

  it('returns 100% when all items are completed', () => {
    const s2Ids = getSessionItemIds(ALL_SESSIONS[1]);
    expect(computeProgress(s2Ids, s2Ids)).toEqual({
      completed: s2Ids.length,
      total: s2Ids.length,
      percent: 100,
    });
  });
});

describe('JSON export & import round-trip', () => {
  const validItems = new Set(ALL_TRACKABLE_ITEM_IDS);
  const validMilestones = new Set(ALL_MILESTONE_IDS);

  it('preserves completed items, milestones, and notes across export/import', () => {
    const state: PersistedState = {
      version: 1,
      completedIds: [ALL_TRACKABLE_ITEM_IDS[0], ALL_TRACKABLE_ITEM_IDS[3]],
      unlockedMilestoneIds: [ALL_MILESTONE_IDS[0]],
      notes: [
        {
          id: 'note-1',
          date: '2026-12-01',
          sessionId: 'session-1',
          venue: 'Dukes Meadows',
          ballsOrScore: '14 pts',
          takeaway: 'Kept weight 60% forward on chips.',
          createdAt: '2026-12-01T10:00:00.000Z',
          updatedAt: '2026-12-01T10:00:00.000Z',
        },
      ],
    };

    const json = buildExportJson(state);
    const parsed = parseImportJson(json, validItems, validMilestones);

    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state).toEqual(state);
      expect(parsed.summary).toEqual({
        completedCount: 2,
        milestoneCount: 1,
        noteCount: 1,
      });
    }
  });

  it('filters unknown item IDs safely without failing import', () => {
    const raw = JSON.stringify({
      version: 1,
      completedIds: [ALL_TRACKABLE_ITEM_IDS[0], 'bogus-id'],
      unlockedMilestoneIds: ['bogus-milestone'],
      notes: [],
    });
    const parsed = parseImportJson(raw, validItems, validMilestones);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.completedIds).toEqual([ALL_TRACKABLE_ITEM_IDS[0]]);
      expect(parsed.state.unlockedMilestoneIds).toEqual([]);
    }
  });

  it('rejects malformed JSON and unsupported versions', () => {
    expect(parseImportJson('{not json', validItems, validMilestones).ok).toBe(false);
    expect(
      parseImportJson(
        JSON.stringify({ version: 99, completedIds: [], notes: [] }),
        validItems,
        validMilestones
      ).ok
    ).toBe(false);
  });

  it('round-trips empty and populated states via compact JSON snippet', () => {
    const emptySnippet = buildCompactSnippet(createEmptyState());
    expect(emptySnippet).toBe('{"v":1}');
    const emptyParsed = parseImportJson(emptySnippet, validItems, validMilestones);
    expect(emptyParsed.ok).toBe(true);
    if (emptyParsed.ok) {
      expect(emptyParsed.state).toEqual(createEmptyState());
    }

    const state: PersistedState = {
      version: 1,
      completedIds: [ALL_TRACKABLE_ITEM_IDS[0], ALL_TRACKABLE_ITEM_IDS[2]],
      unlockedMilestoneIds: [ALL_MILESTONE_IDS[1]],
      notes: [
        {
          id: 'note-compact',
          date: '2026-12-01',
          sessionId: 'session-2',
          venue: 'World of Golf London',
          ballsOrScore: '40 balls',
          takeaway: 'Split-hand drill clicked immediately.',
          createdAt: '2026-12-01T12:00:00.000Z',
          updatedAt: '2026-12-01T12:00:00.000Z',
        },
      ],
    };

    const compact = buildCompactSnippet(state);
    const full = buildExportJson(state);
    expect(compact.includes('\n')).toBe(false);
    expect(compact.length).toBeLessThan(full.length);

    const parsed = parseImportJson(compact, validItems, validMilestones);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.completedIds).toEqual(state.completedIds);
      expect(parsed.state.unlockedMilestoneIds).toEqual(state.unlockedMilestoneIds);
      expect(parsed.state.notes).toHaveLength(1);
      expect(parsed.state.notes[0]).toMatchObject({
        id: 'note-compact',
        date: '2026-12-01',
        sessionId: 'session-2',
        venue: 'World of Golf London',
        ballsOrScore: '40 balls',
        takeaway: 'Split-hand drill clicked immediately.',
      });
    }
  });

  it('strips unknown IDs from compact snippet imports', () => {
    const raw = JSON.stringify({
      v: 1,
      c: [ALL_TRACKABLE_ITEM_IDS[0], 'unknown-item'],
      m: ['unknown-milestone'],
    });
    const parsed = parseImportJson(raw, validItems, validMilestones);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.completedIds).toEqual([ALL_TRACKABLE_ITEM_IDS[0]]);
      expect(parsed.state.unlockedMilestoneIds).toEqual([]);
      expect(parsed.state.notes).toEqual([]);
    }
  });
});
