// Adaptive difficulty based on mastery level

/**
 * Determine number of choices for picture-pick activity
 * Low mastery: fewer choices (easier)
 * High mastery: more choices (harder)
 */
export function getChoiceCount(mastery: number): 2 | 3 | 4 {
  if (mastery < 50) return 2;
  if (mastery < 80) return 3;
  return 4;
}

/**
 * Determine sound position for sound-stomp activity
 * Progressively harder as mastery increases
 */
export function getSoundPosition(
  mastery: number
): 'initial' | 'final' | 'medial' {
  if (mastery < 60) return 'initial'; // Easiest: first sound
  if (mastery < 85) return 'final'; // Harder: last sound
  return 'medial'; // Hardest: middle sound
}

/**
 * Determine which letter to hide in missing-letter activity
 * Low mastery: hide first or last letter (easier)
 * High mastery: hide middle letter (harder)
 */
export function getMissingLetterIndex(word: string, mastery: number): number {
  if (word.length < 2) return 0;

  if (mastery < 50) {
    // Easy: first or last letter
    return Math.random() < 0.5 ? 0 : word.length - 1;
  } else if (mastery < 75) {
    // Medium: first, middle, or last
    const midIndex = Math.floor(word.length / 2);
    const choices = [0, midIndex, word.length - 1];
    return choices[Math.floor(Math.random() * choices.length)];
  } else {
    // Hard: any middle letter
    const minIndex = 1;
    const maxIndex = word.length - 2;
    if (maxIndex < minIndex) return 0;
    return Math.floor(Math.random() * (maxIndex - minIndex + 1)) + minIndex;
  }
}
