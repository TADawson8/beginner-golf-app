import { useCallback, useEffect, useMemo, useState } from 'react';
import type { PersistedState, PracticeNote } from '../types/curriculum';
import { createEmptyState, loadState, saveState } from '../utils/storage';

export interface PracticeNoteInput {
  date: string;
  sessionId: string;
  venue?: string;
  ballsOrScore?: string;
  takeaway: string;
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function useGolfProgress() {
  const [state, setState] = useState<PersistedState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const completedSet = useMemo(
    () => new Set(state.completedIds),
    [state.completedIds]
  );

  const milestoneSet = useMemo(
    () => new Set(state.unlockedMilestoneIds),
    [state.unlockedMilestoneIds]
  );

  const toggleItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      completedIds: toggleInList(prev.completedIds, id),
    }));
  }, []);

  const toggleMilestone = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      unlockedMilestoneIds: toggleInList(prev.unlockedMilestoneIds, id),
    }));
  }, []);

  const addNote = useCallback((input: PracticeNoteInput) => {
    const now = new Date().toISOString();
    const newNote: PracticeNote = {
      id: createId(),
      date: input.date,
      sessionId: input.sessionId,
      venue: input.venue?.trim() ? input.venue.trim() : undefined,
      ballsOrScore: input.ballsOrScore?.trim()
        ? input.ballsOrScore.trim()
        : undefined,
      takeaway: input.takeaway.trim(),
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      notes: [newNote, ...prev.notes],
    }));
  }, []);

  const updateNote = useCallback((id: string, input: PracticeNoteInput) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((note) =>
        note.id === id
          ? {
              ...note,
              date: input.date,
              sessionId: input.sessionId,
              venue: input.venue?.trim() ? input.venue.trim() : undefined,
              ballsOrScore: input.ballsOrScore?.trim()
                ? input.ballsOrScore.trim()
                : undefined,
              takeaway: input.takeaway.trim(),
              updatedAt: now,
            }
          : note
      ),
    }));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((note) => note.id !== id),
    }));
  }, []);

  const replaceState = useCallback((nextState: PersistedState) => {
    setState(nextState);
  }, []);

  const resetAll = useCallback(() => {
    setState(createEmptyState());
  }, []);

  return {
    state,
    completedSet,
    milestoneSet,
    toggleItem,
    toggleMilestone,
    addNote,
    updateNote,
    deleteNote,
    replaceState,
    resetAll,
  };
}
