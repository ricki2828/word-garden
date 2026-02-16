import { useState } from 'react';
import { useSessionStore } from '../stores/useSessionStore';
import { useProgressStore } from '../stores/useProgressStore';
import { useGardenStore } from '../stores/useGardenStore';
import { getWord } from '../data/words';
import { PicturePick } from '../components/activities/PicturePick';
import { SayAndShow } from '../components/activities/SayAndShow';
import { SpellBuilder } from '../components/activities/SpellBuilder';
import { CelebrationOverlay } from '../components/ui/CelebrationOverlay';

interface SessionScreenProps {
  navigate: (screen: 'home' | 'session' | 'garden' | 'parent') => void;
}

export function SessionScreen({ navigate }: SessionScreenProps) {
  const plan = useSessionStore((s) => s.plan);
  const currentStepIndex = useSessionStore((s) => s.currentStepIndex);
  const recordResult = useSessionStore((s) => s.recordResult);
  const nextStep = useSessionStore((s) => s.nextStep);
  const isComplete = useSessionStore((s) => s.isComplete);
  const endSession = useSessionStore((s) => s.endSession);
  const getCurrentStep = useSessionStore((s) => s.getCurrentStep);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);
  const flush = useProgressStore((s) => s.flush);
  const refreshFromProgress = useGardenStore((s) => s.refreshFromProgress);
  const progress = useProgressStore((s) => s.progress);

  const [celebration, setCelebration] = useState<'correct' | 'complete' | null>(null);

  if (!plan) {
    navigate('home');
    return null;
  }

  const currentStep = getCurrentStep();
  if (!currentStep) {
    // Session complete
    handleSessionComplete();
    return null;
  }

  const word = getWord(currentStep.wordId);

  const handleActivityComplete = (correct: boolean, responseTimeMs: number) => {
    // Record the result
    recordResult({
      wordId: currentStep.wordId,
      activityType: currentStep.type,
      correct,
      responseTimeMs,
    });

    // Record in progress store
    recordAttempt(currentStep.wordId, currentStep.type, correct, responseTimeMs);

    if (correct) {
      // Show celebration
      setCelebration('correct');
    } else {
      // Brief pause then next
      setTimeout(() => {
        nextStep();
      }, 800);
    }
  };

  const handleCelebrationComplete = () => {
    setCelebration(null);

    if (celebration === 'complete') {
      // Navigate to garden after completion celebration
      handleSessionComplete();
    } else {
      // Move to next step after correct answer celebration
      nextStep();
    }
  };

  function handleSessionComplete() {
    endSession();
    flush(); // Persist progress
    refreshFromProgress(progress);
    navigate('garden');
  }

  // Check if session is complete
  if (isComplete()) {
    if (celebration !== 'complete') {
      setCelebration('complete');
    }
  }

  return (
    <div className="relative h-screen bg-gradient-to-b from-sky-100 to-green-50">
      {/* Top bar with progress dots and sprout */}
      <div className="flex items-center justify-between p-6">
        <div className="text-5xl">🌱</div>
        <div className="flex gap-3">
          {plan.steps.map((_, idx) => (
            <div
              key={idx}
              className={`w-5 h-5 rounded-full transition-all ${
                idx < currentStepIndex
                  ? 'bg-green-600'
                  : idx === currentStepIndex
                  ? 'bg-yellow-400 animate-pulse scale-125'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        <div className="w-12" /> {/* Spacer for symmetry */}
      </div>

      {/* Activity content */}
      <div className="flex items-center justify-center h-[calc(100vh-120px)]">
        {currentStep.type === 'picture-pick' && (
          <PicturePick
            word={word}
            config={currentStep.config}
            onComplete={handleActivityComplete}
          />
        )}
        {currentStep.type === 'say-and-show' && (
          <SayAndShow
            word={word}
            config={currentStep.config}
            onComplete={handleActivityComplete}
          />
        )}
        {currentStep.type === 'spell-builder' && (
          <SpellBuilder
            word={word}
            config={currentStep.config}
            onComplete={handleActivityComplete}
          />
        )}
      </div>

      {/* Celebration overlay */}
      <CelebrationOverlay
        show={celebration !== null}
        type={celebration || 'correct'}
        onComplete={handleCelebrationComplete}
      />
    </div>
  );
}
