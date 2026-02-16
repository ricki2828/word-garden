import { useState, useEffect } from 'react';
import type { Word } from '../../types/word';
import type { ActivityConfig } from '../../types/activity';
import { BigButton } from '../ui/BigButton';
import { SproutCharacter } from '../ui/SproutCharacter';
import { speakWord, speakInstruction } from '../../lib/tts';

interface SayAndShowProps {
  word: Word;
  onComplete: (correct: boolean, responseTimeMs: number) => void;
  config: ActivityConfig;
}

export function SayAndShow({ word, onComplete }: SayAndShowProps) {
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);
  const [showNext, setShowNext] = useState(false);
  const [speaking, setSpeaking] = useState(true);

  useEffect(() => {
    async function runAnimation() {
      // Speak the word slowly
      setSpeaking(true);
      await speakWord(word.text);
      setSpeaking(false);

      // Wait a moment
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Highlight letters one by one
      const letters = word.text.split('');
      for (let i = 0; i < letters.length; i++) {
        setHighlightIndex(i);
        await new Promise((resolve) => setTimeout(resolve, 300));
      }

      // Reset highlighting
      setHighlightIndex(-1);

      // Say "Say it with me!"
      await speakInstruction('Say it with me!');

      // Wait 3 seconds, then show Next button
      await new Promise((resolve) => setTimeout(resolve, 3000));
      setShowNext(true);
    }

    runAnimation();
  }, [word]);

  const handleNext = () => {
    onComplete(true, 0);
  };

  const colorClasses = [
    'text-petal-500',
    'text-sky-500',
    'text-sun-500',
    'text-garden-500',
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-sun-100 to-sky-100 p-8">
      {/* Sprout character */}
      <div className="mb-12">
        <SproutCharacter mood="thinking" speaking={speaking} />
      </div>

      {/* Large emoji */}
      <div className="text-9xl mb-8 select-none">{word.emoji}</div>

      {/* Word with colored letters */}
      <div className="flex gap-2 mb-8">
        {word.text.split('').map((letter, index) => (
          <span
            key={index}
            className={`
              text-7xl font-nunito font-black uppercase transition-all duration-300
              ${
                highlightIndex === index
                  ? `${colorClasses[index % colorClasses.length]} scale-125`
                  : 'text-garden-800 scale-100'
              }
            `}
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Instruction */}
      <div className="text-3xl font-nunito font-bold text-garden-700 mb-8">
        Say it with me! 🗣️
      </div>

      {/* Next button */}
      {showNext && (
        <BigButton onClick={handleNext} variant="success" size="xl">
          Next →
        </BigButton>
      )}
    </div>
  );
}
