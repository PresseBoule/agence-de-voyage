import { motion } from 'motion/react';

export function Footer() {
  const socialLinks = ['Instagram', 'Facebook', 'Pinterest', 'TikTok'];

  return (
    <footer className="relative bg-black py-24 px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-black to-black" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-white mb-4">Prêt pour votre prochaine aventure ?</h2>
          <p className="text-zinc-400 mb-8 max-w-2xl">
            Nos conseillers voyage sont à votre écoute pour créer l'expérience qui vous ressemble
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-full cursor-pointer shadow-lg shadow-orange-500/30"
          >
            Planifier mon voyage
          </motion.button>
        </motion.div>

        <div className="border-t border-zinc-800 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <p className="text-zinc-600 mb-2">Contact</p>
              <a href="mailto:contact@voyageur.com" className="text-white hover:text-zinc-400 transition-colors block mb-2">
                contact@voyageur.com
              </a>
              <a href="tel:+33142857693" className="text-white hover:text-zinc-400 transition-colors">
                +33 1 42 85 76 93
              </a>
            </div>

            <div>
              <p className="text-zinc-600 mb-2">Suivez-nous</p>
              <div className="space-y-2">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link}
                    href="#"
                    className="block text-white hover:text-zinc-400 transition-colors"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link}
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-zinc-600 mb-2">Agences</p>
              <p className="text-white mb-2">Paris - 12 Rue de la Paix</p>
              <p className="text-white mb-2">Lyon - 45 Rue de la République</p>
              <p className="text-white">Marseille - 8 Cours Julien</p>
            </div>
          </div>

          <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600">
            <p>© 2025 Voyageur. Tous droits réservés.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-zinc-400 transition-colors">Mentions légales</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Conditions générales</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Confidentialité</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
