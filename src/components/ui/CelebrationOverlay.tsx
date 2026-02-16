import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

interface CelebrationOverlayProps {
  show: boolean;
  onComplete: () => void;
  type?: 'correct' | 'complete';
}

const messages = {
  correct: 'Great job!',
  complete: 'Amazing!',
};

const emojis = {
  correct: ['⭐'],
  complete: ['🎉', '🌟', '✨', '🎊', '💫'],
};

const durations = {
  correct: 1000,
  complete: 2000,
};

export function CelebrationOverlay({
  show,
  onComplete,
  type = 'correct',
}: CelebrationOverlayProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onComplete();
      }, durations[type]);
      return () => clearTimeout(timer);
    }
  }, [show, type, onComplete]);

  const emojiSet = emojis[type];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
        >
          {/* Falling emoji confetti */}
          {type === 'complete' &&
            Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: -100,
                  x: Math.random() * window.innerWidth,
                  rotate: 0,
                }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: window.innerHeight + 100,
                  rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
                }}
                transition={{
                  duration: 2,
                  delay: Math.random() * 0.5,
                  ease: 'easeIn',
                }}
                className="absolute text-6xl select-none pointer-events-none"
              >
                {emojiSet[i % emojiSet.length]}
              </motion.div>
            ))}

          {/* Central message */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            {type === 'correct' && (
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                }}
                className="text-9xl select-none"
              >
                {emojiSet[0]}
              </motion.div>
            )}
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
              }}
              className="text-6xl font-nunito font-black text-white text-center drop-shadow-lg"
            >
              {messages[type]}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
