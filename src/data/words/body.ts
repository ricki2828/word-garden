import type { Word } from '../../types/word';

export const body: Word[] = [
  {
    id: 'hand', text: 'hand', emoji: '✋', category: 'body',
    phonemes: ['h', 'a', 'n', 'd'], initialSound: 'h', finalSound: 'd', difficulty: 1,
    sentence: 'Wave your hand to say hello!',
    distractors: ['👁️', '👂', '👃'],
  },
  {
    id: 'eye', text: 'eye', emoji: '👁️', category: 'body',
    phonemes: ['eye'], initialSound: 'eye', finalSound: 'eye', difficulty: 2,
    sentence: 'I can see with my eye.',
    distractors: ['✋', '👂', '👃'],
  },
  {
    id: 'ear', text: 'ear', emoji: '👂', category: 'body',
    phonemes: ['ear'], initialSound: 'ear', finalSound: 'r', difficulty: 2,
    sentence: 'I hear with my ear.',
    distractors: ['👁️', '✋', '👃'],
  },
  {
    id: 'nose', text: 'nose', emoji: '👃', category: 'body',
    phonemes: ['n', 'o', 'se'], initialSound: 'n', finalSound: 'se', difficulty: 1,
    sentence: 'I smell with my nose.',
    distractors: ['👁️', '👂', '✋'],
  },
  {
    id: 'leg', text: 'leg', emoji: '🦵', category: 'body',
    phonemes: ['l', 'e', 'g'], initialSound: 'l', finalSound: 'g', difficulty: 1,
    sentence: 'I run with my legs.',
    distractors: ['✋', '👂', '🦶'],
  },
  {
    id: 'foot', text: 'foot', emoji: '🦶', category: 'body',
    phonemes: ['f', 'oo', 't'], initialSound: 'f', finalSound: 't', difficulty: 1,
    sentence: 'I kick the ball with my foot.',
    distractors: ['✋', '🦵', '👃'],
  },
];
