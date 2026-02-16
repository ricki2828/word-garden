// Session plan builder: combines spaced repetition, adaptive difficulty, and learning paths

import type { WordProgress } from '../types/progress';
import type { SessionPlan, ActivityStep } from '../types/activity';
import { getReviewQueue } from './spaced-repetition';
import { getChoiceCount } from './adaptive';
import { getPlot } from '../data/worlds';

/**
 * Build a session plan combining review and new words
 * @param allProgress - All word progress records
 * @param currentPlotIds - Plot IDs that are currently unlocked
 * @param sessionCount - Total number of sessions completed
 */
export function buildSession(
  allProgress: WordProgress[],
  currentPlotIds: string[],
  sessionCount: number
): SessionPlan {
  const steps: ActivityStep[] = [];

  // Get 4-6 review words from Leitner queue
  const reviewQueue = getReviewQueue(allProgress, sessionCount);
  const reviewWords = reviewQueue.slice(0, 6);

  // Get 2-3 new words from earliest unlocked plot with unlearned words
  const newWords = getNewWordsToIntroduce(allProgress, currentPlotIds);

  // Build activity steps for new words (full introduction sequence)
  newWords.forEach((wordId) => {
    const progress = allProgress.find((p) => p.wordId === wordId);
    const mastery = progress?.mastery ?? 0;

    // New word sequence: say-and-show → picture-pick → spell-builder
    steps.push({
      type: 'say-and-show',
      wordId,
      config: {},
    });

    steps.push({
      type: 'picture-pick',
      wordId,
      config: {
        choiceCount: getChoiceCount(mastery),
      },
    });

    steps.push({
      type: 'spell-builder',
      wordId,
      config: {},
    });
  });

  // Build activity steps for review words
  reviewWords.forEach((wordId) => {
    const progress = allProgress.find((p) => p.wordId === wordId);
    const mastery = progress?.mastery ?? 0;

    // If struggling (mastery < 70), add say-and-show
    if (mastery < 70) {
      steps.push({
        type: 'say-and-show',
        wordId,
        config: {},
      });
    }

    // Always include picture-pick
    steps.push({
      type: 'picture-pick',
      wordId,
      config: {
        choiceCount: getChoiceCount(mastery),
      },
    });

    // Always include spell-builder
    steps.push({
      type: 'spell-builder',
      wordId,
      config: {},
    });
  });

  return {
    reviewWords,
    newWords,
    steps,
  };
}

/**
 * Find 2-3 new words from the earliest unlocked plot that has unlearned words
 */
function getNewWordsToIntroduce(
  allProgress: WordProgress[],
  currentPlotIds: string[]
): string[] {
  const learnedWordIds = new Set(
    allProgress.filter((p) => p.mastery > 0).map((p) => p.wordId)
  );

  // Check each unlocked plot in order
  for (const plotId of currentPlotIds) {
    const plot = getPlot(plotId);
    const unlearnedWords = plot.wordIds.filter(
      (wordId) => !learnedWordIds.has(wordId)
    );

    if (unlearnedWords.length > 0) {
      // Return 2-3 new words from this plot
      const count = Math.min(3, unlearnedWords.length);
      return unlearnedWords.slice(0, count);
    }
  }

  // No new words available in current plots
  return [];
}
