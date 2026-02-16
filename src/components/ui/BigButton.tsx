import { motion } from 'framer-motion';

interface BigButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success';
  disabled?: boolean;
  size?: 'lg' | 'xl';
}

const variantStyles = {
  primary: 'bg-garden-500 text-white shadow-garden-600',
  secondary: 'bg-sky-400 text-white shadow-sky-500',
  success: 'bg-sun-400 text-white shadow-sun-500',
};

const sizeStyles = {
  lg: 'min-h-[60px] px-8 text-2xl',
  xl: 'min-h-[72px] px-12 text-3xl',
};

export function BigButton({
  onClick,
  children,
  variant = 'primary',
  disabled = false,
  size = 'lg',
}: BigButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? {} : { scale: 0.95 }}
      whileHover={disabled ? {} : { scale: 1.05 }}
      className={`
        rounded-full font-nunito font-bold shadow-lg
        transition-colors duration-200
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      {children}
    </motion.button>
  );
}
