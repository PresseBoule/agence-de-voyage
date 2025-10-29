import { motion } from 'motion/react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  color?: string;
  className?: string;
}

export function Logo({ size = 'medium', color = '#DAA112', className = '' }: LogoProps) {
  const sizes = {
    small: { text: '1.25rem', icon: 20, letterSpacing: '0.15em' },
    medium: { text: '1.5rem', icon: 24, letterSpacing: '0.15em' },
    large: { text: '2rem', icon: 32, letterSpacing: '0.1em' }
  };

  return (
    <div className={`flex items-center gap-3 ${className}`} style={{ minWidth: 'fit-content', overflow: 'visible', padding: '8px 0' }}>
      {/* Icon */}
      <motion.svg
        width={sizes[size].icon}
        height={sizes[size].icon}
        viewBox="0 0 24 24"
        fill="none"
        whileHover={{ rotate: 90 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ flexShrink: 0, overflow: 'visible' }}
      >
        <path
          d="M12 2L2 7L12 12L22 7L12 2Z"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2 17L12 22L22 17"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2 12L12 17L22 12"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Text */}
      <div style={{ 
        fontSize: sizes[size].text, 
        color, 
        letterSpacing: sizes[size].letterSpacing, 
        fontWeight: '300', 
        whiteSpace: 'nowrap',
        overflow: 'visible',
        lineHeight: '1.5'
      }}>
        AILLEURS
      </div>
    </div>
  );
}
