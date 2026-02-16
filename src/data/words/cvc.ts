import type { Word } from '../../types/word';

export const cvc: Word[] = [
  {
    id: 'bat', text: 'bat', emoji: '🦇', category: 'cvc',
    phonemes: ['b', 'a', 't'], initialSound: 'b', finalSound: 't', difficulty: 1,
    sentence: 'The bat flies at night.',
    distractors: ['🐱', '🎩', '🏏'],
  },
  {
    id: 'mat', text: 'mat', emoji: '🧹', category: 'cvc',
    phonemes: ['m', 'a', 't'], initialSound: 'm', finalSound: 't', difficulty: 1,
    sentence: 'Wipe your feet on the mat.',
    distractors: ['🦇', '🎩', '🐱'],
  },
  {
    id: 'hat', text: 'hat', emoji: '🎩', category: 'cvc',
    phonemes: ['h', 'a', 't'], initialSound: 'h', finalSound: 't', difficulty: 1,
    sentence: 'Put the hat on your head.',
    distractors: ['🦇', '🧹', '🧤'],
  },
  {
    id: 'can', text: 'can', emoji: '🥫', category: 'cvc',
    phonemes: ['c', 'a', 'n'], initialSound: 'c', finalSound: 'n', difficulty: 1,
    sentence: 'Open the can of soup.',
    distractors: ['🧴', '🎩', '🦇'],
  },
  {
    id: 'fan', text: 'fan', emoji: '🪭', category: 'cvc',
    phonemes: ['f', 'a', 'n'], initialSound: 'f', finalSound: 'n', difficulty: 1,
    sentence: 'The fan keeps us cool.',
    distractors: ['🥫', '🧹', '🎩'],
  },
  {
    id: 'man', text: 'man', emoji: '👨', category: 'cvc',
    phonemes: ['m', 'a', 'n'], initialSound: 'm', finalSound: 'n', difficulty: 1,
    sentence: 'The man walks down the street.',
    distractors: ['👩', '👧', '🧒'],
  },
  {
    id: 'sun', text: 'sun', emoji: '☀️', category: 'cvc',
    phonemes: ['s', 'u', 'n'], initialSound: 's', finalSound: 'n', difficulty: 1,
    sentence: 'The sun is bright and warm.',
    distractors: ['🌙', '⭐', '🌧️'],
  },
  {
    id: 'cup', text: 'cup', emoji: '🥤', category: 'cvc',
    phonemes: ['c', 'u', 'p'], initialSound: 'c', finalSound: 'p', difficulty: 1,
    sentence: 'Drink water from the cup.',
    distractors: ['🍽️', '🥫', '☀️'],
  },
  {
    id: 'bed', text: 'bed', emoji: '🛏️', category: 'cvc',
    phonemes: ['b', 'e', 'd'], initialSound: 'b', finalSound: 'd', difficulty: 1,
    sentence: 'I sleep in my bed.',
    distractors: ['🪑', '🛋️', '🚿'],
  },
  {
    id: 'pig', text: 'pig', emoji: '🐷', category: 'cvc',
    phonemes: ['p', 'i', 'g'], initialSound: 'p', finalSound: 'g', difficulty: 1,
    sentence: 'The pig rolls in the mud.',
    distractors: ['🐶', '🐱', '🐸'],
  },
  {
    id: 'hop', text: 'hop', emoji: '🐰', category: 'cvc',
    phonemes: ['h', 'o', 'p'], initialSound: 'h', finalSound: 'p', difficulty: 1,
    sentence: 'The rabbit likes to hop.',
    distractors: ['🐸', '🦘', '🐶'],
  },
  {
    id: 'net', text: 'net', emoji: '🥅', category: 'cvc',
    phonemes: ['n', 'e', 't'], initialSound: 'n', finalSound: 't', difficulty: 1,
    sentence: 'Kick the ball into the net.',
    distractors: ['⚽', '🏀', '🎾'],
  },
];
