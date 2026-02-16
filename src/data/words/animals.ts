import type { Word } from '../../types/word';

export const animals: Word[] = [
  {
    id: 'cat', text: 'cat', emoji: '🐱', category: 'animals',
    phonemes: ['c', 'a', 't'], initialSound: 'c', finalSound: 't', difficulty: 1,
    sentence: 'The cat sat on the mat.',
    distractors: ['🐶', '🐟', '🐦'],
  },
  {
    id: 'dog', text: 'dog', emoji: '🐶', category: 'animals',
    phonemes: ['d', 'o', 'g'], initialSound: 'd', finalSound: 'g', difficulty: 1,
    sentence: 'The dog ran in the park.',
    distractors: ['🐱', '🐰', '🐸'],
  },
  {
    id: 'fish', text: 'fish', emoji: '🐟', category: 'animals',
    phonemes: ['f', 'i', 'sh'], initialSound: 'f', finalSound: 'sh', difficulty: 1,
    sentence: 'The fish swims in the pond.',
    distractors: ['🐶', '🐦', '🐱'],
  },
  {
    id: 'bird', text: 'bird', emoji: '🐦', category: 'animals',
    phonemes: ['b', 'ir', 'd'], initialSound: 'b', finalSound: 'd', difficulty: 2,
    sentence: 'The bird sings in the tree.',
    distractors: ['🐟', '🐸', '🐛'],
  },
  {
    id: 'frog', text: 'frog', emoji: '🐸', category: 'animals',
    phonemes: ['f', 'r', 'o', 'g'], initialSound: 'f', finalSound: 'g', difficulty: 2,
    sentence: 'The frog jumps into the water.',
    distractors: ['🐢', '🐱', '🐶'],
  },
  {
    id: 'bug', text: 'bug', emoji: '🐛', category: 'animals',
    phonemes: ['b', 'u', 'g'], initialSound: 'b', finalSound: 'g', difficulty: 1,
    sentence: 'The bug is on the leaf.',
    distractors: ['🐦', '🐟', '🐸'],
  },
];
