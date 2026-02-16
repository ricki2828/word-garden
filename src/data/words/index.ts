import type { Word } from '../../types/word';
import { animals } from './animals';
import { colors } from './colors';
import { body } from './body';
import { cvc } from './cvc';

export const allWords: Word[] = [...animals, ...colors, ...body, ...cvc];

export const wordMap = new Map<string, Word>(
  allWords.map((w) => [w.id, w])
);

export function getWord(id: string): Word {
  const word = wordMap.get(id);
  if (!word) throw new Error(`Unknown word: ${id}`);
  return word;
}

export { animals, colors, body, cvc };
