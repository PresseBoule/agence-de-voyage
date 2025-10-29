import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = ['Destinations', 'Expériences', 'À propos', 'Contact'];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center mix-blend-difference"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-white cursor-pointer"
        >
          VOYAGEUR
        </motion.div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white z-50 relative"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isMenuOpen ? 0 : '100%' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 bg-gradient-to-br from-cyan-950 via-black to-purple-950 z-40 flex items-center justify-center"
      >
        <div className="space-y-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: 50 }}
              animate={{
                opacity: isMenuOpen ? 1 : 0,
                x: isMenuOpen ? 0 : 50,
              }}
              transition={{
                duration: 0.6,
                delay: isMenuOpen ? index * 0.1 : 0,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="overflow-hidden"
            >
              <motion.a
                href={`#${item.toLowerCase()}`}
                className="text-white block cursor-pointer"
                whileHover={{ x: 20 }}
                transition={{ duration: 0.3 }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </motion.a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </>
  );
}
