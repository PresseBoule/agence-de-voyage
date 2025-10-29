import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

interface ModernHeroProps {
  onContactClick: () => void;
}

export function ModernHero({ onContactClick }: ModernHeroProps) {
  const scrollToDestinations = () => {
    const element = document.querySelector('#destinations');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center" style={{ backgroundColor: '#10383A' }}>
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10" style={{ overflow: 'hidden' }}>
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full" style={{ backgroundColor: '#DAA112' }} />
      </div>
      
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 opacity-5" style={{ overflow: 'hidden' }}>
        <div className="absolute bottom-0 left-0 w-full h-full rounded-tr-full" style={{ backgroundColor: '#809276' }} />
      </div>

      <div className="relative z-10 px-8 py-32 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="mb-8"
            >
              <Logo size="large" color="#DAA112" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="mb-12"
            >
              <span className="inline-block px-4 py-2 rounded-full text-sm" style={{ backgroundColor: '#DAA112', color: '#10383A' }}>
                Agence de voyage premium
              </span>
            </motion.div>

            {/* Main Title - Extra Large */}
            <div className="mb-12">
              <div className="mb-4">
                <motion.div
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                  style={{
                    fontSize: 'clamp(3.5rem, 12vw, 9rem)',
                    fontWeight: '300',
                    lineHeight: '1.1',
                    letterSpacing: '-0.03em',
                    color: '#F5F1E8'
                  }}
                >
                  Découvrez
                </motion.div>
              </div>

              <div className="mb-4">
                <motion.div
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
                  style={{
                    fontSize: 'clamp(3.5rem, 12vw, 9rem)',
                    fontWeight: '300',
                    lineHeight: '1.1',
                    letterSpacing: '-0.03em',
                    background: 'linear-gradient(135deg, #F5F1E8 0%, #DAA112 50%, #F5F1E8 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  le monde
                </motion.div>
              </div>

              <div>
                <motion.div
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
                  className="flex items-center gap-6"
                >
                  <motion.div
                    className="h-1 bg-gradient-to-r from-transparent via-[#DAA112] to-transparent"
                    initial={{ width: 0 }}
                    animate={{ width: 120 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
                  />
                  <span
                    style={{
                      fontSize: 'clamp(2rem, 6vw, 4.5rem)',
                      fontWeight: '300',
                      fontStyle: 'italic',
                      color: '#809276',
                      letterSpacing: '0.02em'
                    }}
                  >
                    avec élégance
                  </span>
                </motion.div>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1 }}
              className="mb-10 max-w-xl"
              style={{ color: '#809276', fontSize: '1.125rem', lineHeight: '1.8' }}
            >
              Des expériences de voyage sur mesure, pensées pour les voyageurs exigeants qui recherchent l'authenticité et le raffinement.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToDestinations}
                className="px-8 py-4 rounded-none flex items-center gap-2 cursor-pointer"
                style={{ backgroundColor: '#DAA112', color: '#10383A' }}
              >
                Explorer nos voyages
                <ArrowRight size={20} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onContactClick}
                className="px-8 py-4 rounded-none border-2 cursor-pointer"
                style={{ borderColor: '#809276', color: '#809276' }}
              >
                Nous contacter
              </motion.button>
            </motion.div>
          </div>

          {/* Right decorative panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative h-[600px]">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 w-80 h-80"
                style={{ backgroundColor: '#DAA112' }}
              />
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-0 left-0 w-64 h-64"
                style={{ backgroundColor: '#666E51' }}
              />
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 border-2"
                style={{ borderColor: '#809276' }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ color: '#809276' }}
        >
          <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
            <rect x="1" y="1" width="22" height="38" rx="11" stroke="currentColor" strokeWidth="2"/>
            <motion.circle
              cx="12"
              cy="12"
              r="3"
              fill="currentColor"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
