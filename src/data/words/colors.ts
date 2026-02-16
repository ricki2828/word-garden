import type { Word } from '../../types/word';

export const colors: Word[] = [
  {
    id: 'red', text: 'red', emoji: '🔴', category: 'colors',
    phonemes: ['r', 'e', 'd'], initialSound: 'r', finalSound: 'd', difficulty: 1,
    sentence: 'The apple is red.',
    distractors: ['🔵', '🟢', '🟡'],
  },
  {
    id: 'blue', text: 'blue', emoji: '🔵', category: 'colors',
    phonemes: ['b', 'l', 'ue'], initialSound: 'b', finalSound: 'ue', difficulty: 1,
    sentence: 'The sky is blue.',
    distractors: ['🔴', '🟢', '🟡'],
  },
  {
    id: 'green', text: 'green', emoji: '🟢', category: 'colors',
    phonemes: ['g', 'r', 'ee', 'n'], initialSound: 'g', finalSound: 'n', difficulty: 2,
    sentence: 'The grass is green.',
    distractors: ['🔴', '🔵', '🟡'],
  },
  {
    id: 'yellow', text: 'yellow', emoji: '🟡', category: 'colors',
    phonemes: ['y', 'e', 'll', 'ow'], initialSound: 'y', finalSound: 'ow', difficulty: 2,
    sentence: 'The sun is yellow.',
    distractors: ['🔴', '🔵', '🟢'],
  },
  {
    id: 'pink', text: 'pink', emoji: '🩷', category: 'colors',
    phonemes: ['p', 'i', 'n', 'k'], initialSound: 'p', finalSound: 'k', difficulty: 1,
    sentence: 'The flower is pink.',
    distractors: ['🔴', '🟣', '🟡'],
  },
  {
    id: 'purple', text: 'purple', emoji: '🟣', category: 'colors',
    phonemes: ['p', 'ur', 'p', 'le'], initialSound: 'p', finalSound: 'le', difficulty: 2,
    sentence: 'The grape is purple.',
    distractors: ['🔵', '🩷', '🔴'],
  },
];
