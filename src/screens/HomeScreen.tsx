import { useEffect } from 'react';
import { useProgressStore } from '../stores/useProgressStore';
import { useSessionStore } from '../stores/useSessionStore';
import { BigButton } from '../components/ui/BigButton';
import { SproutCharacter } from '../components/ui/SproutCharacter';
import { buildSession } from '../lib/session-builder';
import { initTTS } from '../lib/tts';
import { getWord } from '../data/words';
import { allPlots } from '../data/worlds';
import { isMastered } from '../lib/mastery';

interface HomeScreenProps {
  navigate: (screen: 'home' | 'session' | 'garden' | 'parent') => void;
}

export function HomeScreen({ navigate }: HomeScreenProps) {
  const progress = useProgressStore((s) => s.progress);
  const loaded = useProgressStore((s) => s.loaded);
  const getMasteredCount = useProgressStore((s) => s.getMasteredCount);
  const sessionCount = useProgressStore((s) => s.sessionCount);
  const startSession = useSessionStore((s) => s.startSession);

  useEffect(() => {
    // Initialize TTS on mount
    initTTS();
  }, []);

  const handlePlayClick = () => {
    // Build a session - convert Map to array and get unlocked plots
    const progressArray = Array.from(progress.values());
    const unlockedPlotIds = allPlots.slice(0, 1).map(p => p.id); // Start with first plot
    const plan = buildSession(progressArray, unlockedPlotIds, sessionCount);
    startSession(plan);
    navigate('session');
  };

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-b from-sky-200 to-green-100">
        <div className="text-4xl">🌱 Loading...</div>
      </div>
    );
  }

  const masteredCount = getMasteredCount();

  // Get first 6 words from the first plot for preview
  const previewWordIds = allPlots[0]?.wordIds.slice(0, 6) || [];
  const previewWords = previewWordIds.map((id) => {
    const word = getWord(id);
    const wordProgress = progress.get(id);
    const mastered = wordProgress ? isMastered(wordProgress.mastery) : false;
    return { word, mastered };
  });

  return (
    <div className="flex flex-col items-center justify-between h-screen bg-gradient-to-b from-sky-200 to-green-100 p-8">
      {/* Settings gear */}
      <div className="absolute top-6 right-6">
        <button
          onClick={() => navigate('parent')}
          className="text-4xl opacity-30 hover:opacity-60 transition-opacity"
          aria-label="Settings"
        >
          ⚙️
        </button>
      </div>

      {/* Top decoration */}
      <div className="flex gap-4 text-6xl mb-4">
        <span>☀️</span>
        <span>☁️</span>
      </div>

      {/* Title */}
      <h1 className="text-7xl font-bold text-green-800 mb-8">Word Garden</h1>

      {/* Character with speech bubble */}
      <div className="flex flex-col items-center gap-6 mb-8">
        <div className="relative">
          <div className="bg-white rounded-3xl px-8 py-4 shadow-lg border-4 border-green-600 mb-4">
            <p className="text-3xl font-semibold text-green-800">
              Let's grow some words!
            </p>
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-0 h-0 border-l-[20px] border-r-[20px] border-t-[20px] border-l-transparent border-r-transparent border-t-white" />
        </div>
        <SproutCharacter mood="happy" />
      </div>

      {/* Stats */}
      <div className="flex gap-8 mb-8 text-2xl font-semibold text-green-800">
        <div className="bg-white rounded-2xl px-6 py-3 shadow-md">
          🌸 {masteredCount} words learned
        </div>
        <div className="bg-white rounded-2xl px-6 py-3 shadow-md">
          📅 Day {sessionCount + 1}
        </div>
      </div>

      {/* Play button */}
      <BigButton onClick={handlePlayClick} variant="primary">
        Let's Play! 🌱
      </BigButton>

      {/* Garden preview */}
      <div className="mt-8">
        <p className="text-xl font-semibold text-green-700 mb-3 text-center">
          Your Garden Preview
        </p>
        <div className="flex gap-4">
          {previewWords.map(({ word, mastered }) => (
            <div
              key={word.id}
              className={`text-5xl transition-all ${
                mastered ? 'opacity-100 scale-110' : 'opacity-30 grayscale'
              }`}
            >
              {word.emoji}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
