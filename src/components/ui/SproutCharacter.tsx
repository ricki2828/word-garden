import { motion, AnimatePresence } from 'framer-motion';

interface SproutCharacterProps {
  mood?: 'happy' | 'thinking' | 'celebrating' | 'sleeping';
  speaking?: boolean;
}

const moodEmojis = {
  happy: '🐛',
  thinking: '🐛',
  celebrating: '🐛',
  sleeping: '🐛',
};

const moodAnimations = {
  happy: {
    y: [0, -8, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      repeatType: 'loop' as const,
    },
  },
  thinking: {
    rotate: [-2, 2, -2],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      repeatType: 'loop' as const,
    },
  },
  celebrating: {
    rotate: [-10, 10, -10, 10, 0],
    y: [0, -20, -10, -20, 0],
    transition: {
      duration: 0.8,
      repeat: Infinity,
      repeatType: 'loop' as const,
    },
  },
  sleeping: {
    y: [0, 2, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatType: 'loop' as const,
    },
  },
};

export function SproutCharacter({
  mood = 'happy',
  speaking = false,
}: SproutCharacterProps) {
  return (
    <div className="relative inline-flex flex-col items-center">
      {/* Character */}
      <motion.div
        animate={moodAnimations[mood]}
        className="text-8xl select-none"
      >
        {moodEmojis[mood]}
      </motion.div>

      {/* Extra mood indicators */}
      {mood === 'sleeping' && (
        <motion.div
          initial={{ opacity: 0, x: 20, y: -60 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [20, 30, 40],
            y: [-60, -70, -80],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'loop' as const,
          }}
          className="absolute text-3xl select-none"
        >
          💤
        </motion.div>
      )}

      {/* Speech bubble */}
      <AnimatePresence>
        {speaking && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="absolute -top-16 bg-white rounded-2xl px-6 py-3 shadow-lg border-2 border-garden-200"
          >
            <div className="flex gap-1">
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: 0,
                }}
                className="text-2xl text-garden-600"
              >
                •
              </motion.span>
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: 0.2,
                }}
                className="text-2xl text-garden-600"
              >
                •
              </motion.span>
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: 0.4,
                }}
                className="text-2xl text-garden-600"
              >
                •
              </motion.span>
            </div>
            {/* Speech bubble tail */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full">
              <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
