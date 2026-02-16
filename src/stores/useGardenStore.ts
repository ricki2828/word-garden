import { create } from 'zustand';
import type { WordProgress } from '../types/progress';
import type { GardenItem } from '../types/garden';
import { worlds, allPlots, getPlot } from '../data/worlds';
import { getWord } from '../data/words';
import { getGardenState } from '../lib/mastery';

interface GardenState {
  unlockedPlotIds: string[];
  gardenItems: Map<string, GardenItem>;

  // Actions
  init: (progress: Map<string, WordProgress>) => void;
  refreshFromProgress: (progress: Map<string, WordProgress>) => void;
  isPlotUnlocked: (plotId: string) => boolean;
  getPlotItems: (plotId: string) => GardenItem[];
  getUnlockedWordCount: () => number;
}

function calculateUnlockedPlots(progress: Map<string, WordProgress>): string[] {
  const unlocked: string[] = [];

  // Always unlock the first plot of the first world
  const firstPlot = worlds[0].plots[0];
  if (firstPlot) {
    unlocked.push(firstPlot.id);
  }

  // Check each plot's unlock requirements
  for (const plot of allPlots) {
    if (unlocked.includes(plot.id)) continue;

    const { previousPlotId, masteryThreshold, wordsNeeded } = plot.unlockRequirement;

    // If no previous plot required, it's unlocked
    if (!previousPlotId) {
      unlocked.push(plot.id);
      continue;
    }

    // Check if previous plot is unlocked
    if (!unlocked.includes(previousPlotId)) continue;

    // Count how many words in previous plot meet mastery threshold
    const prevPlot = getPlot(previousPlotId);
    const qualifyingWords = prevPlot.wordIds.filter((wordId) => {
      const wp = progress.get(wordId);
      return wp && wp.mastery >= masteryThreshold;
    });

    if (qualifyingWords.length >= wordsNeeded) {
      unlocked.push(plot.id);
    }
  }

  return unlocked;
}

function buildGardenItems(
  progress: Map<string, WordProgress>,
  _unlockedPlotIds: string[]
): Map<string, GardenItem> {
  const items = new Map<string, GardenItem>();

  for (const plot of allPlots) {
    for (const wordId of plot.wordIds) {
      const word = getWord(wordId);
      const wp = progress.get(wordId);
      const mastery = wp?.mastery || 0;

      const state = getGardenState(mastery);

      items.set(wordId, {
        wordId,
        plotId: plot.id,
        state,
        emoji: word.emoji,
        bloomEmoji: word.emoji,
      });
    }
  }

  return items;
}

export const useGardenStore = create<GardenState>((set, get) => ({
  unlockedPlotIds: [],
  gardenItems: new Map(),

  init: (progress) => {
    const unlockedPlotIds = calculateUnlockedPlots(progress);
    const gardenItems = buildGardenItems(progress, unlockedPlotIds);
    set({ unlockedPlotIds, gardenItems });
  },

  refreshFromProgress: (progress) => {
    const unlockedPlotIds = calculateUnlockedPlots(progress);
    const gardenItems = buildGardenItems(progress, unlockedPlotIds);
    set({ unlockedPlotIds, gardenItems });
  },

  isPlotUnlocked: (plotId) => {
    const { unlockedPlotIds } = get();
    return unlockedPlotIds.includes(plotId);
  },

  getPlotItems: (plotId) => {
    const { gardenItems } = get();
    const plot = getPlot(plotId);
    return plot.wordIds
      .map((wordId) => gardenItems.get(wordId))
      .filter((item): item is GardenItem => item !== undefined);
  },

  getUnlockedWordCount: () => {
    const { gardenItems } = get();
    let count = 0;
    gardenItems.forEach((item) => {
      if (item.state !== 'locked') count++;
    });
    return count;
  },
}));
