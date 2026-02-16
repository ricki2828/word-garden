import { useState, useEffect, useRef, useCallback } from 'react';
import type { Word } from '../../types/word';
import type { ActivityConfig } from '../../types/activity';
import { WordCard } from '../ui/WordCard';
import { SproutCharacter } from '../ui/SproutCharacter';
import { CelebrationOverlay } from '../ui/CelebrationOverlay';
import { speakWord } from '../../lib/tts';
import { playSound } from '../../lib/sounds';

interface PicturePickProps {
  word: Word;
  onComplete: (correct: boolean, responseTimeMs: number) => void;
  config: ActivityConfig;
}

export function PicturePick({ word, onComplete, config }: PicturePickProps) {
  const [choices, setChoices] = useState<{ emoji: string; isCorrect: boolean }[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const startTimeRef = useRef<number>(Date.now());
  const debounceRef = useRef<boolean>(false);

  // Initialize choices
  useEffect(() => {
    const choiceCount = config.choiceCount || 3;
    const distractorEmojis = word.distractors.slice(0, choiceCount - 1);

    const allChoices = [
      { emoji: word.emoji, isCorrect: true },
      ...distractorEmojis.map((emoji) => ({ emoji, isCorrect: false })),
    ];

    // Shuffle
    const shuffled = allChoices.sort(() => Math.random() - 0.5);
    setChoices(shuffled);

    // Speak the word
    speakWord(word.text);
    startTimeRef.current = Date.now();
  }, [word, config]);

  const handleChoice = useCallback(
    (index: number) => {
      // Debounce
      if (debounceRef.current) return;
      debounceRef.current = true;
      setTimeout(() => {
        debounceRef.current = false;
      }, 500);

      const choice = choices[index];
      setSelectedIndex(index);

      if (choice.isCorrect) {
        setFeedback('correct');
        playSound('correct');
        setTimeout(() => {
          setShowCelebration(true);
        }, 400);
      } else {
        setFeedback('incorrect');
        playSound('incorrect');
        setWrongAttempts((prev) => prev + 1);

        // Reset after animation
        setTimeout(() => {
          setSelectedIndex(null);
          setFeedback(null);

          // If too many wrong attempts, mark as incorrect
          if (wrongAttempts >= 1) {
            const responseTime = Date.now() - startTimeRef.current;
            onComplete(false, responseTime);
          }
        }, 800);
      }
    },
    [choices, wrongAttempts, onComplete]
  );

  const handleCelebrationComplete = useCallback(() => {
    const responseTime = Date.now() - startTimeRef.current;
    onComplete(true, responseTime);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-sky-200 to-garden-100 p-8">
      {/* Sprout character */}
      <div className="mb-8">
        <SproutCharacter mood="happy" />
      </div>

      {/* Word text */}
      <div className="text-5xl font-nunito font-black text-garden-800 mb-12">
        {word.text}
      </div>

      {/* Choices */}
      <div className="grid grid-cols-2 gap-8">
        {choices.map((choice, index) => (
          <WordCard
            key={index}
            emoji={choice.emoji}
            size="lg"
            onClick={() => handleChoice(index)}
            selected={selectedIndex === index}
            correct={selectedIndex === index && feedback === 'correct'}
            incorrect={selectedIndex === index && feedback === 'incorrect'}
          />
        ))}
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
