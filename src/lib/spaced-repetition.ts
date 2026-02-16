// Leitner box spaced repetition system

import type { WordProgress } from '../types/progress';

/**
 * Calculate next Leitner box based on answer correctness
 * Correct: move up one box (max 4)
 * Incorrect: drop to box 1
 */
export function getNextBox(
  currentBox: 1 | 2 | 3 | 4,
  correct: boolean,
  _isMastered: boolean
): 1 | 2 | 3 | 4 {
  if (!correct) return 1;

  const nextBox = currentBox + 1;
  return Math.min(nextBox, 4) as 1 | 2 | 3 | 4;
}

/**
 * Check if a word is due for review based on its Leitner box
 * Box 1: every session
 * Box 2: every 2 sessions
 * Box 3: every 5 sessions
 * Box 4: every 15 sessions
 */
export function isDueForReview(
  progress: WordProgress,
  _currentSession: number
): boolean {
  const sessionGaps: Record<1 | 2 | 3 | 4, number> = {
    1: 1,
    2: 2,
    3: 5,
    4: 15,
  };

  const gap = sessionGaps[progress.leitnerBox];
  return progress.sessionsSinceReview >= gap;
}

/**
 * Build a review queue of word IDs due for review
 * Sorted by lowest mastery first (prioritize struggling words)
 */
export function getReviewQueue(
  allProgress: WordProgress[],
  sessionCount: number
): string[] {
  return allProgress
    .filter((p) => isDueForReview(p, sessionCount))
    .sort((a, b) => a.mastery - b.mastery) // Lowest mastery first
    .map((p) => p.wordId);
}
