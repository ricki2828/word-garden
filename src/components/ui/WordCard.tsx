import { motion } from 'framer-motion';

interface WordCardProps {
  emoji: string;
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  selected?: boolean;
  correct?: boolean;
  incorrect?: boolean;
}

const sizeStyles = {
  sm: 'w-20 h-20 text-5xl',
  md: 'w-30 h-30 text-7xl',
  lg: 'w-40 h-40 text-8xl',
};

export function WordCard({
  emoji,
  text,
  size = 'md',
  onClick,
  selected = false,
  correct = false,
  incorrect = false,
}: WordCardProps) {
  // Determine border color based on state
  let borderClass = 'border-garden-200';
  if (selected) borderClass = 'border-sky-500';
  if (correct) borderClass = 'border-garden-500';
  if (incorrect) borderClass = 'border-petal-600';

  // Animation variants
  const variants = {
    idle: { scale: 1, x: 0 },
    selected: { scale: 1.05 },
    correct: {
      scale: [1, 1.1, 1],
      borderColor: ['#1AB793', '#90E0CE', '#1AB793'],
      transition: { duration: 0.6, repeat: 2 },
    },
    incorrect: {
      x: [-5, 5, -5, 5, 0],
      transition: { duration: 0.4 },
    },
  };

  // Determine current animation state
  let animate = 'idle';
  if (correct) animate = 'correct';
  else if (incorrect) animate = 'incorrect';
  else if (selected) animate = 'selected';

  return (
    <motion.div
      onClick={onClick}
      variants={variants}
      animate={animate}
      whileTap={onClick ? { scale: 0.95 } : {}}
      className={`
        ${sizeStyles[size]}
        bg-white rounded-3xl shadow-lg border-4 ${borderClass}
        flex flex-col items-center justify-center
        ${onClick ? 'cursor-pointer' : ''}
        transition-colors duration-200
      `}
    >
      <div className="select-none">{emoji}</div>
      {text && (
        <div className="text-lg font-nunito font-bold text-garden-700 mt-2">
          {text}
        </div>
      )}
    </motion.div>
  );
}
