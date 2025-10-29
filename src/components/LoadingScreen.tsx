import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const duration = 3000; // 3 seconds
    const steps = 60;
    const increment = 100 / steps;
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsComplete(true);
          setTimeout(onLoadingComplete, 800);
        }, 500);
      }
      setProgress(Math.floor(currentProgress));
    }, duration / steps);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ backgroundColor: '#10383A' }}
        >
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Decorative circles */}
            <motion.div
              className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-5"
              style={{ backgroundColor: '#DAA112' }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.05, 0.1, 0.05],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-5"
              style={{ backgroundColor: '#809276' }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.05, 0.08, 0.05],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1,
              }}
            />

            {/* Flight paths */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${i % 2 === 0 ? '#DAA112' : '#809276'}, transparent)`,
                  width: '40%',
                  top: `${20 + i * 15}%`,
                  left: '-40%',
                }}
                animate={{
                  left: ['−40%', '100%'],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: 'linear',
                }}
              />
            ))}

            {/* Compass points */}
            <svg
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
              width="400"
              height="400"
              viewBox="0 0 400 400"
            >
              <motion.circle
                cx="200"
                cy="200"
                r="150"
                stroke="#DAA112"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.3 }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="200"
                cy="200"
                r="100"
                stroke="#809276"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.2 }}
                transition={{ duration: 2, delay: 0.3, ease: 'easeInOut' }}
              />
              <motion.line
                x1="200"
                y1="50"
                x2="200"
                y2="350"
                stroke="#F5F1E8"
                strokeWidth="1"
                opacity="0.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              <motion.line
                x1="50"
                y1="200"
                x2="350"
                y2="200"
                stroke="#F5F1E8"
                strokeWidth="1"
                opacity="0.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            </svg>
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center gap-12">
            {/* Logo with animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Logo size="large" color="#DAA112" />
            </motion.div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{
                color: '#F5F1E8',
                fontSize: '1.25rem',
                letterSpacing: '0.3em',
                fontWeight: '300',
                textTransform: 'uppercase',
              }}
            >
              Voyagez Autrement
            </motion.div>

            {/* Progress bar */}
            <div className="w-64">
              <div className="relative h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(245, 241, 232, 0.1)' }}>
                <motion.div
                  className="absolute top-0 left-0 h-full rounded-full"
                  style={{ backgroundColor: '#DAA112' }}
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>

              {/* Progress percentage */}
              <motion.div
                className="text-center mt-4"
                style={{
                  color: '#809276',
                  fontSize: '0.875rem',
                  letterSpacing: '0.1em',
                  fontWeight: '300',
                }}
              >
                {progress}%
              </motion.div>
            </div>

            {/* Plane icon animation */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [-50, 0, 50, 100],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#DAA112"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </motion.div>

            {/* Bottom text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              style={{
                color: '#666E51',
                fontSize: '0.875rem',
                letterSpacing: '0.05em',
                fontWeight: '300',
              }}
            >
              Préparez votre prochaine aventure
            </motion.div>
          </div>

          {/* Corner decorations */}
          <motion.div
            className="absolute top-8 left-8"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40">
              <line x1="0" y1="0" x2="40" y2="0" stroke="#DAA112" strokeWidth="1" />
              <line x1="0" y1="0" x2="0" y2="40" stroke="#DAA112" strokeWidth="1" />
            </svg>
          </motion.div>

          <motion.div
            className="absolute bottom-8 right-8"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40">
              <line x1="0" y1="40" x2="40" y2="40" stroke="#DAA112" strokeWidth="1" />
              <line x1="40" y1="0" x2="40" y2="40" stroke="#DAA112" strokeWidth="1" />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
