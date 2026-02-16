export interface WordProgress {
  wordId: string;
  mastery: number;          // 0-100
  leitnerBox: 1 | 2 | 3 | 4;
  lastSeen: number;         // timestamp
  sessionsSinceReview: number;
  attempts: AttemptRecord[];
}

export interface AttemptRecord {
  timestamp: number;
  activityType: string;
  correct: boolean;
  responseTimeMs: number;
}

export interface SessionRecord {
  id: string;
  startedAt: number;
  endedAt: number;
  wordsReviewed: string[];
  wordsNew: string[];
  correctCount: number;
  totalCount: number;
}

export interface UserProfile {
  name: string;
  createdAt: number;
  totalSessions: number;
  totalWordsLearned: number;
  currentStreak: number;
  lastPlayedAt: number;
}
