import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Logo } from './Logo';

interface ModernNavigationProps {
  onContactClick: () => void;
}

export function ModernNavigation({ onContactClick }: ModernNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Nos services', href: '#services' },
    { label: 'Témoignages', href: '#temoignages' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleMenuClick = (href: string) => {
    setIsMenuOpen(false);
    if (href === '#contact') {
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-8 py-6"
        style={{ backgroundColor: 'rgba(16, 56, 58, 0.95)', backdropFilter: 'blur(10px)', overflow: 'visible' }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center" style={{ overflow: 'visible' }}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="cursor-pointer"
          >
            <Logo size="small" />
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8" style={{ overflow: 'visible' }}>
            {menuItems.map((item) => (
              <motion.button
                key={item.label}
                onClick={() => handleMenuClick(item.href)}
                className="relative cursor-pointer"
                style={{ color: '#F5F1E8', whiteSpace: 'nowrap', overflow: 'visible' }}
                whileHover={{ y: -2 }}
              >
                {item.label}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 w-0"
                  style={{ backgroundColor: '#DAA112' }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            ))}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onContactClick}
              className="px-6 py-2.5 cursor-pointer"
              style={{ backgroundColor: '#DAA112', color: '#10383A', whiteSpace: 'nowrap' }}
            >
              Devis gratuit
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden z-50 relative cursor-pointer"
            style={{ color: '#F5F1E8' }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden"
            style={{ backgroundColor: '#10383A' }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  onClick={() => handleMenuClick(item.href)}
                  className="cursor-pointer"
                  style={{ color: '#F5F1E8', fontSize: '2rem' }}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{
                  duration: 0.5,
                  delay: menuItems.length * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="px-8 py-4 mt-4 cursor-pointer"
                style={{ backgroundColor: '#DAA112', color: '#10383A' }}
                onClick={() => {
                  setIsMenuOpen(false);
                  onContactClick();
                }}
              >
                Devis gratuit
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
