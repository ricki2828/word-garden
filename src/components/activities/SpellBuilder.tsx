import { useState, useEffect, useRef, useCallback } from 'react';
import type { Word } from '../../types/word';
import type { ActivityConfig } from '../../types/activity';
import { LetterTile } from '../ui/LetterTile';
import { SproutCharacter } from '../ui/SproutCharacter';
import { CelebrationOverlay } from '../ui/CelebrationOverlay';
import { speakWord } from '../../lib/tts';
import { playSound } from '../../lib/sounds';

interface SpellBuilderProps {
  word: Word;
  onComplete: (correct: boolean, responseTimeMs: number) => void;
  config: ActivityConfig;
}

interface TileState {
  letter: string;
  isPlaced: boolean;
  slotIndex: number | null;
}

export function SpellBuilder({ word, onComplete }: SpellBuilderProps) {
  const [tiles, setTiles] = useState<TileState[]>([]);
  const [slots, setSlots] = useState<(string | null)[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    // Generate tiles: correct letters + 2 distractors
    const wordLetters = word.text.toLowerCase().split('');
    const alphabet = 'abcdefghijklmnopqrstuvwxyz';
    const usedLetters = new Set(wordLetters);

    // Get 2 random distractor letters
    const distractors: string[] = [];
    while (distractors.length < 2) {
      const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
      if (!usedLetters.has(randomLetter) && !distractors.includes(randomLetter)) {
        distractors.push(randomLetter);
      }
    }

    // Combine and shuffle
    const allLetters = [...wordLetters, ...distractors];
    const shuffled = allLetters.sort(() => Math.random() - 0.5);

    setTiles(
      shuffled.map((letter) => ({
        letter,
        isPlaced: false,
        slotIndex: null,
      }))
    );

    setSlots(Array(wordLetters.length).fill(null));

    // Speak the word
    speakWord(word.text);
    startTimeRef.current = Date.now();
  }, [word]);

  // Check if spelling is complete and correct
  useEffect(() => {
    const filledSlots = slots.filter((s) => s !== null);
    if (filledSlots.length === slots.length) {
      const userSpelling = slots.join('');
      const correctSpelling = word.text.toLowerCase();

      if (userSpelling === correctSpelling) {
        setFeedback('correct');
        playSound('correct');
        setTimeout(() => {
          setShowCelebration(true);
        }, 400);
      } else {
        setFeedback('incorrect');
        playSound('incorrect');
        setWrongAttempts((prev) => prev + 1);

        // Shake and reset after delay
        setTimeout(() => {
          // Return all letters to tiles
          setTiles((prev) =>
            prev.map((tile) => ({
              ...tile,
              isPlaced: false,
              slotIndex: null,
            }))
          );
          setSlots(Array(slots.length).fill(null));
          setFeedback(null);

          // If too many wrong attempts, mark as incorrect
          if (wrongAttempts >= 1) {
            const responseTime = Date.now() - startTimeRef.current;
            onComplete(false, responseTime);
          }
        }, 1000);
      }
    }
  }, [slots, word, wrongAttempts, onComplete]);

  const handleTileClick = useCallback(
    (tileIndex: number) => {
      const tile = tiles[tileIndex];
      if (tile.isPlaced) return; // Already placed

      // Find next empty slot
      const emptySlotIndex = slots.findIndex((s) => s === null);
      if (emptySlotIndex === -1) return; // No empty slots

      playSound('pop');

      // Update tile state
      setTiles((prev) =>
        prev.map((t, i) =>
          i === tileIndex
            ? { ...t, isPlaced: true, slotIndex: emptySlotIndex }
            : t
        )
      );

      // Update slot
      setSlots((prev) => {
        const newSlots = [...prev];
        newSlots[emptySlotIndex] = tile.letter;
        return newSlots;
      });
    },
    [tiles, slots]
  );

  const handleSlotClick = useCallback(
    (slotIndex: number) => {
      const letter = slots[slotIndex];
      if (!letter) return;

      playSound('pop');

      // Find the tile with this slot index and return it
      setTiles((prev) =>
        prev.map((t) =>
          t.slotIndex === slotIndex
            ? { ...t, isPlaced: false, slotIndex: null }
            : t
        )
      );

      // Clear slot
      setSlots((prev) => {
        const newSlots = [...prev];
        newSlots[slotIndex] = null;
        return newSlots;
      });
    },
    [slots]
  );

  const handleCelebrationComplete = useCallback(() => {
    const responseTime = Date.now() - startTimeRef.current;
    onComplete(true, responseTime);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-garden-100 to-sky-100 p-8">
      {/* Sprout character */}
      <div className="mb-8">
        <SproutCharacter mood="thinking" />
      </div>

      {/* Word emoji */}
      <div className="text-9xl mb-8 select-none">{word.emoji}</div>

      {/* Instruction */}
      <div className="text-3xl font-nunito font-bold text-garden-700 mb-8">
        Spell the word! ✨
      </div>

      {/* Letter slots */}
      <div className="flex gap-3 mb-12">
        {slots.map((letter, index) => (
          <div
            key={index}
            onClick={() => handleSlotClick(index)}
            className={`
              w-20 h-20 rounded-xl border-4 border-dashed
              ${letter ? 'border-garden-500 bg-garden-50' : 'border-garden-300 bg-white'}
              ${feedback === 'incorrect' ? 'animate-shake' : ''}
              flex items-center justify-center cursor-pointer
              transition-colors duration-200
            `}
          >
            {letter && (
              <span className="text-5xl font-nunito font-black text-garden-800 uppercase">
                {letter}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Letter tiles */}
      <div className="flex flex-wrap gap-4 justify-center max-w-md">
        {tiles.map((tile, index) =>
          tile.isPlaced ? (
            <div key={index} className="w-16 h-16" /> // Spacer
          ) : (
            <LetterTile
              key={index}
              letter={tile.letter}
              onClick={() => handleTileClick(index)}
            />
          )
        )}
      </div>

      {/* Celebration overlay */}
      <CelebrationOverlay
        show={showCelebration}
        onComplete={handleCelebrationComplete}
        type="correct"
      />
    </div>
  );
}
