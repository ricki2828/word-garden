import type { World, Plot } from '../types/garden';

const flowerPlots: Plot[] = [
  {
    id: 'animals-1', worldId: 'flower-meadow', name: 'Animal Friends',
    wordIds: ['cat', 'dog', 'fish', 'bird', 'frog', 'bug'],
    unlockRequirement: { previousPlotId: null, masteryThreshold: 0, wordsNeeded: 0 },
  },
  {
    id: 'colors-1', worldId: 'flower-meadow', name: 'Rainbow Row',
    wordIds: ['red', 'blue', 'green', 'yellow', 'pink', 'purple'],
    unlockRequirement: { previousPlotId: 'animals-1', masteryThreshold: 70, wordsNeeded: 4 },
  },
  {
    id: 'body-1', worldId: 'flower-meadow', name: 'My Body',
    wordIds: ['hand', 'eye', 'ear', 'nose', 'leg', 'foot'],
    unlockRequirement: { previousPlotId: 'colors-1', masteryThreshold: 70, wordsNeeded: 4 },
  },
];

const starPlots: Plot[] = [
  {
    id: 'cvc-at', worldId: 'starlight-pond', name: '-at Family',
    wordIds: ['bat', 'mat', 'hat', 'cat'],
    unlockRequirement: { previousPlotId: 'body-1', masteryThreshold: 70, wordsNeeded: 4 },
  },
  {
    id: 'cvc-an', worldId: 'starlight-pond', name: '-an Family',
    wordIds: ['can', 'fan', 'man'],
    unlockRequirement: { previousPlotId: 'cvc-at', masteryThreshold: 70, wordsNeeded: 3 },
  },
  {
    id: 'cvc-mix', worldId: 'starlight-pond', name: 'CVC Mix',
    wordIds: ['sun', 'cup', 'bed', 'pig', 'hop', 'net'],
    unlockRequirement: { previousPlotId: 'cvc-an', masteryThreshold: 70, wordsNeeded: 2 },
  },
];

export const worlds: World[] = [
  {
    id: 'flower-meadow',
    name: 'Flower Meadow',
    emoji: '🌸',
    description: 'Learn about animals, colors, and your body!',
    plots: flowerPlots,
    unlocked: true,
  },
  {
    id: 'starlight-pond',
    name: 'Starlight Pond',
    emoji: '✨',
    description: 'Spell words and build with letters!',
    plots: starPlots,
    unlocked: false,
  },
];

export const allPlots: Plot[] = worlds.flatMap((w) => w.plots);

export function getPlot(id: string): Plot {
  const plot = allPlots.find((p) => p.id === id);
  if (!plot) throw new Error(`Unknown plot: ${id}`);
  return plot;
}
