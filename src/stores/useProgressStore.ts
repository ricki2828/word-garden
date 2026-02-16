import { create } from 'zustand';
import type { WordProgress, AttemptRecord } from '../types/progress';
import { saveProgress, loadAllProgress } from '../lib/db';
import { calculateMastery, isMastered } from '../lib/mastery';
import { getNextBox } from '../lib/spaced-repetition';

interface ProgressState {
  progress: Map<string, WordProgress>;
  sessionCount: number;
  loaded: boolean;
  dirtyWordIds: Set<string>;

  // Actions
  init: () => Promise<void>;
  recordAttempt: (
    wordId: string,
    activityType: string,
    correct: boolean,
    responseTimeMs: number
  ) => void;
  getWordMastery: (wordId: string) => number;
  getMasteredCount: () => number;
  flush: () => Promise<void>;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  progress: new Map(),
  sessionCount: 0,
  loaded: false,
  dirtyWordIds: new Set(),

  init: async () => {
    const progressArray = await loadAllProgress();
    const progressMap = new Map<string, WordProgress>();
    progressArray.forEach((wp) => {
      progressMap.set(wp.wordId, wp);
    });
    set({
      progress: progressMap,
      sessionCount: 0,
      loaded: true,
    });
  },

  recordAttempt: (wordId, activityType, correct, responseTimeMs) => {
    const { progress, dirtyWordIds } = get();
    const now = Date.now();

    const existing = progress.get(wordId);
    const newAttempt: AttemptRecord = {
      timestamp: now,
      activityType,
      correct,
      responseTimeMs,
    };

    const attempts = existing ? [...existing.attempts, newAttempt] : [newAttempt];
    const mastery = calculateMastery(attempts);
    const leitnerBox = getNextBox(
      existing?.leitnerBox || 1,
      correct,
      isMastered(mastery)
    );

    const updated: WordProgress = {
      wordId,
      mastery,
      leitnerBox,
      lastSeen: now,
      sessionsSinceReview: 0,
      attempts,
    };

    const newProgress = new Map(progress);
    newProgress.set(wordId, updated);

    const newDirty = new Set(dirtyWordIds);
    newDirty.add(wordId);

    set({ progress: newProgress, dirtyWordIds: newDirty });
  },

  getWordMastery: (wordId) => {
    const { progress } = get();
    return progress.get(wordId)?.mastery || 0;
  },

  getMasteredCount: () => {
    const { progress } = get();
    let count = 0;
    progress.forEach((wp) => {
      if (isMastered(wp.mastery)) count++;
    });
    return count;
  },

  flush: async () => {
    const { progress, dirtyWordIds } = get();
    const saves: Promise<void>[] = [];

    dirtyWordIds.forEach((wordId) => {
      const wp = progress.get(wordId);
      if (wp) {
        saves.push(saveProgress(wp));
      }
    });

    await Promise.all(saves);
    set({ dirtyWordIds: new Set() });
  },
}));
