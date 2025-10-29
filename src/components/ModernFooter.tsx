import { motion } from 'motion/react';
import { Mail, Phone, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Logo } from './Logo';

interface ModernFooterProps {
  onContactClick: () => void;
}

export function ModernFooter({ onContactClick }: ModernFooterProps) {
  const links = {
    destinations: ['Europe', 'Asie', 'Afrique', 'Amérique', 'Océanie'],
    services: ['Voyages sur mesure', 'Voyages de luxe', 'Voyages en groupe', 'Lune de miel'],
    agence: ['À propos', 'Notre équipe', 'Nos valeurs', 'Carrières']
  };

  const socials = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' }
  ];

  return (
    <footer className="relative" style={{ backgroundColor: '#F5F1E8' }}>
      {/* CTA Section */}
      <div className="relative py-24 px-8" style={{ backgroundColor: '#10383A' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6" style={{ color: '#F5F1E8' }}>
              Prêt pour l'aventure ?
            </h2>
            <p className="mb-10 max-w-2xl mx-auto" style={{ color: '#809276', fontSize: '1.125rem', lineHeight: '1.8' }}>
              Nos conseillers voyage sont à votre écoute pour concevoir le voyage qui vous ressemble
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onContactClick}
                className="px-10 py-4 cursor-pointer"
                style={{ backgroundColor: '#DAA112', color: '#10383A' }}
              >
                Demander un devis
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.href = 'tel:+33184259370'}
                className="px-10 py-4 border-2 cursor-pointer"
                style={{ borderColor: '#809276', color: '#809276' }}
              >
                Nous appeler
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <Logo size="medium" color="#10383A" />
              </div>
              <p className="mb-6 max-w-sm" style={{ color: '#666E51', lineHeight: '1.8' }}>
                Créateur de voyages d'exception depuis 2010. Nous transformons vos rêves d'évasion en réalité.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3" style={{ color: '#666E51' }}>
                  <Mail size={18} />
                  <a href="mailto:voyages@ailleurs-agence.com" className="hover:opacity-70 transition-opacity">
                    voyages@ailleurs-agence.com
                  </a>
                </div>
                <div className="flex items-center gap-3" style={{ color: '#666E51' }}>
                  <Phone size={18} />
                  <a href="tel:+33184259370" className="hover:opacity-70 transition-opacity">
                    +33 1 84 25 93 70
                  </a>
                </div>
              </div>
            </div>

            {/* Destinations */}
            <div>
              <h4 className="mb-6" style={{ color: '#10383A' }}>
                Destinations
              </h4>
              <ul className="space-y-3">
                {links.destinations.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        const element = document.querySelector('#destinations');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="hover:opacity-70 transition-opacity cursor-pointer"
                      style={{ color: '#666E51' }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="mb-6" style={{ color: '#10383A' }}>
                Services
              </h4>
              <ul className="space-y-3">
                {links.services.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        const element = document.querySelector('#services');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="hover:opacity-70 transition-opacity cursor-pointer"
                      style={{ color: '#666E51' }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Agence */}
            <div>
              <h4 className="mb-6" style={{ color: '#10383A' }}>
                L'agence
              </h4>
              <ul className="space-y-3">
                {links.agence.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        const element = document.querySelector('#contact');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="hover:opacity-70 transition-opacity cursor-pointer"
                      style={{ color: '#666E51' }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderColor: '#809276' }}>
            <p style={{ color: '#666E51' }}>
              © 2025 AILLEURS. Tous droits réservés.
            </p>

            <div className="flex gap-6">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 flex items-center justify-center cursor-pointer"
                    style={{ backgroundColor: '#10383A' }}
                    aria-label={social.label}
                  >
                    <Icon size={18} style={{ color: '#DAA112' }} />
                  </motion.a>
                );
              })}
            </div>

            <div className="flex gap-6" style={{ color: '#666E51' }}>
              <a href="#" className="hover:opacity-70 transition-opacity text-sm">
                Mentions légales
              </a>
              <a href="#" className="hover:opacity-70 transition-opacity text-sm">
                Confidentialité
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
