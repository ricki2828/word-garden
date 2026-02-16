export type WordCategory =
  | 'animals'
  | 'colors'
  | 'body'
  | 'food'
  | 'family'
  | 'kitchen'
  | 'actions'
  | 'feelings'
  | 'weather'
  | 'sight-words'
  | 'cvc'
  | 'cvce';

export interface Word {
  id: string;
  text: string;
  emoji: string;
  category: WordCategory;
  phonemes: string[];       // e.g. ['c', 'a', 't']
  initialSound: string;     // e.g. 'c'
  finalSound: string;       // e.g. 't'
  difficulty: 1 | 2 | 3;
  sentence: string;         // For story time context
  distractors: string[];    // Wrong emoji choices for PicturePick
}
