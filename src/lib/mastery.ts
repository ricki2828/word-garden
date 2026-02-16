// Mastery score calculation and garden state logic

import type { AttemptRecord } from '../types/progress';
import type { GardenItemState } from '../types/garden';

/**
 * Calculate mastery score (0-100) from attempt history
 * Uses weighted average of last 5 attempts, with more recent attempts weighted higher
 */
export function calculateMastery(attempts: AttemptRecord[]): number {
  if (attempts.length === 0) return 0;

  // Take last 5 attempts
  const recent = attempts.slice(-5);

  // Weight factors: most recent = highest weight
  const weights = [1, 1.2, 1.5, 2, 3]; // oldest → newest
  const relevantWeights = weights.slice(-recent.length);

  let weightedSum = 0;
  let totalWeight = 0;

  recent.forEach((attempt, index) => {
    const weight = relevantWeights[index];
    weightedSum += (attempt.correct ? 100 : 0) * weight;
    totalWeight += weight;
  });

  return Math.round(weightedSum / totalWeight);
}

/**
 * Determine garden item visual state based on mastery score
 */
export function getGardenState(mastery: number): GardenItemState {
  if (mastery < 1) return 'locked';
  if (mastery < 40) return 'seed';
  if (mastery < 90) return 'sprout';
  return 'bloom';
}

/**
 * Check if a word has reached mastery threshold
 */
export function isMastered(mastery: number): boolean {
  return mastery >= 90;
}
