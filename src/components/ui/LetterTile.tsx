import { motion } from 'framer-motion';

interface LetterTileProps {
  letter: string;
  onClick?: () => void;
  isDragging?: boolean;
  isPlaced?: boolean;
  isCorrect?: boolean | null;
}

export function LetterTile({
  letter,
  onClick,
  isDragging = false,
  isPlaced = false,
  isCorrect = null,
}: LetterTileProps) {
  // Determine background and border based on state
  let bgClass = 'bg-white';
  let borderClass = 'border-garden-300';

  if (isPlaced) {
    bgClass = 'bg-garden-50';
    borderClass = 'border-garden-400';
  }

  if (isCorrect === true) {
    bgClass = 'bg-garden-100';
    borderClass = 'border-garden-500';
  }

  if (isCorrect === false) {
    bgClass = 'bg-petal-100';
    borderClass = 'border-petal-500';
  }

  return (
    <motion.div
      onClick={onClick}
      whileTap={onClick ? { scale: 0.9 } : {}}
      whileHover={onClick ? { scale: 1.05 } : {}}
      animate={{
        scale: isDragging ? 1.1 : 1,
        rotate: isDragging ? 5 : 0,
      }}
      className={`
        w-16 h-16 rounded-xl shadow-md border-2
        ${bgClass} ${borderClass}
        flex items-center justify-center
        ${onClick ? 'cursor-pointer' : ''}
        transition-colors duration-200
      `}
    >
      <span className="text-4xl font-nunito font-black text-garden-800 uppercase select-none">
        {letter}
      </span>
    </motion.div>
  );
}
