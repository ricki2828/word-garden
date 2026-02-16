import { create } from 'zustand';
import type { SessionPlan, ActivityStep, ActivityResult } from '../types/activity';
import type { SessionRecord } from '../types/progress';

type SessionPhase = 'idle' | 'greeting' | 'activity' | 'celebration' | 'garden-reward';

interface SessionState {
  phase: SessionPhase;
  plan: SessionPlan | null;
  currentStepIndex: number;
  results: ActivityResult[];
  startedAt: number | null;

  // Actions
  startSession: (plan: SessionPlan) => void;
  getCurrentStep: () => ActivityStep | null;
  recordResult: (result: ActivityResult) => void;
  nextStep: () => void;
  isComplete: () => boolean;
  endSession: () => SessionRecord;
  reset: () => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  phase: 'idle',
  plan: null,
  currentStepIndex: 0,
  results: [],
  startedAt: null,

  startSession: (plan) => {
    set({
      phase: 'greeting',
      plan,
      currentStepIndex: 0,
      results: [],
      startedAt: Date.now(),
    });
  },

  getCurrentStep: () => {
    const { plan, currentStepIndex } = get();
    if (!plan || currentStepIndex >= plan.steps.length) return null;
    return plan.steps[currentStepIndex];
  },

  recordResult: (result) => {
    const { results } = get();
    set({ results: [...results, result] });
  },

  nextStep: () => {
    const { plan, currentStepIndex, results } = get();
    if (!plan) return;

    const lastResult = results[results.length - 1];

    // If just completed a step correctly, briefly show celebration
    if (lastResult?.correct) {
      set({ phase: 'celebration' });
      setTimeout(() => {
        const { currentStepIndex: idx, plan: p } = get();
        if (!p) return;

        const nextIndex = idx + 1;
        if (nextIndex >= p.steps.length) {
          set({ phase: 'garden-reward' });
        } else {
          set({
            phase: 'activity',
            currentStepIndex: nextIndex,
          });
        }
      }, 1500);
    } else {
      // Incorrect or just advancing — go to next step
      const nextIndex = currentStepIndex + 1;
      if (nextIndex >= plan.steps.length) {
        set({ phase: 'garden-reward' });
      } else {
        set({
          phase: 'activity',
          currentStepIndex: nextIndex,
        });
      }
    }
  },

  isComplete: () => {
    const { plan, currentStepIndex } = get();
    if (!plan) return false;
    return currentStepIndex >= plan.steps.length;
  },

  endSession: () => {
    const { plan, results, startedAt } = get();
    if (!plan || !startedAt) {
      throw new Error('Cannot end session: not started');
    }

    const wordsReviewed = plan.reviewWords;
    const wordsNew = plan.newWords;
    const correctCount = results.filter((r) => r.correct).length;
    const totalCount = results.length;

    const record: SessionRecord = {
      id: `session-${startedAt}`,
      startedAt,
      endedAt: Date.now(),
      wordsReviewed,
      wordsNew,
      correctCount,
      totalCount,
    };

    // Reset state
    set({
      phase: 'idle',
      plan: null,
      currentStepIndex: 0,
      results: [],
      startedAt: null,
    });

    return record;
  },

  reset: () => {
    set({
      phase: 'idle',
      plan: null,
      currentStepIndex: 0,
      results: [],
      startedAt: null,
    });
  },
}));
