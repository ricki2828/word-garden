import { motion } from 'framer-motion';
import { useGardenStore } from '../stores/useGardenStore';
import { BigButton } from '../components/ui/BigButton';
import { ProgressRing } from '../components/ui/ProgressRing';
import { worlds } from '../data/worlds';
import { getWord } from '../data/words';
import { useProgressStore } from '../stores/useProgressStore';

interface GardenScreenProps {
  navigate: (screen: 'home' | 'session' | 'garden' | 'parent') => void;
}

export function GardenScreen({ navigate }: GardenScreenProps) {
  const getPlotItems = useGardenStore((s) => s.getPlotItems);
  const getWordMastery = useProgressStore((s) => s.getWordMastery);

  // Count blooms across all plots
  const bloomCount = worlds
    .flatMap((w) => w.plots)
    .flatMap((p) => getPlotItems(p.id))
    .filter((item) => item.state === 'bloom').length;

  const totalWords = worlds
    .flatMap((w) => w.plots)
    .flatMap((p) => p.wordIds).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-green-50 p-8">
      {/* Title */}
      <h1 className="text-6xl font-bold text-green-800 text-center mb-8">
        Your Garden 🌸
      </h1>

      {/* Summary */}
      <div className="text-center mb-8">
        <p className="text-3xl font-semibold text-green-700">
          🌸 {bloomCount} / {totalWords} words blooming!
        </p>
      </div>

      {/* Worlds */}
      <div className="space-y-12 max-w-6xl mx-auto">
        {worlds.map((world) => (
          <div key={world.id} className="bg-white/60 rounded-3xl p-8 shadow-lg">
            {/* World header */}
            <h2 className="text-4xl font-bold text-green-800 mb-6">
              {world.emoji} {world.name}
            </h2>

            {/* Plots */}
            <div className="space-y-8">
              {world.plots.map((plot) => {
                const items = getPlotItems(plot.id);

                return (
                  <div key={plot.id}>
                    <h3 className="text-2xl font-semibold text-green-700 mb-4">
                      {plot.name}
                    </h3>
                    <div className="grid grid-cols-3 gap-6">
                      {items.map((item) => {
                        const word = getWord(item.wordId);
                        const mastery = getWordMastery(item.wordId);

                        let emoji = item.emoji;
                        let animationClass = '';
                        let opacityClass = '';

                        if (item.state === 'locked') {
                          emoji = '🔒';
                          opacityClass = 'opacity-30';
                        } else if (item.state === 'seed') {
                          emoji = item.emoji;
                          opacityClass = 'opacity-40 grayscale';
                        } else if (item.state === 'sprout') {
                          emoji = item.emoji;
                          animationClass = 'animate-bounce';
                        } else if (item.state === 'bloom') {
                          emoji = item.bloomEmoji;
                          animationClass = 'animate-float';
                        }

                        return (
                          <motion.div
                            key={item.wordId}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col items-center gap-3 bg-white rounded-2xl p-6 shadow-md"
                          >
                            <div className={`text-7xl ${opacityClass} ${animationClass}`}>
                              {emoji}
                            </div>
                            {item.state !== 'locked' && (
                              <div className="flex items-center gap-2">
                                <ProgressRing
                                  progress={mastery}
                                  size={40}
                                />
                                <span className="text-sm font-semibold text-green-700">
                                  {word.text}
                                </span>
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Back button */}
      <div className="flex justify-center mt-12">
        <BigButton onClick={() => navigate('home')} variant="primary">
          Keep Playing! 🌱
        </BigButton>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
