export type ActivityType =
  | 'picture-pick'
  | 'say-and-show'
  | 'spell-builder'
  | 'sound-stomp'
  | 'missing-letter'
  | 'story-time';

export interface ActivityStep {
  type: ActivityType;
  wordId: string;
  config: ActivityConfig;
}

export interface ActivityConfig {
  choiceCount?: number;       // PicturePick: 2-4 choices
  soundPosition?: 'initial' | 'final' | 'medial';  // SoundStomp
  missingIndex?: number;      // MissingLetter: which letter is blank
}

export interface SessionPlan {
  reviewWords: string[];      // From Leitner review queue
  newWords: string[];         // New words to introduce
  steps: ActivityStep[];
}

export interface ActivityResult {
  wordId: string;
  activityType: ActivityType;
  correct: boolean;
  responseTimeMs: number;
}
