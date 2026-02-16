export interface World {
  id: string;
  name: string;
  emoji: string;
  description: string;
  plots: Plot[];
  unlocked: boolean;
}

export interface Plot {
  id: string;
  worldId: string;
  name: string;
  wordIds: string[];
  unlockRequirement: {
    previousPlotId: string | null;
    masteryThreshold: number;  // e.g. 70
    wordsNeeded: number;       // e.g. 4 of 6
  };
}

export type GardenItemState = 'locked' | 'seed' | 'sprout' | 'bloom';

export interface GardenItem {
  wordId: string;
  plotId: string;
  state: GardenItemState;
  emoji: string;
  bloomEmoji: string;
}
