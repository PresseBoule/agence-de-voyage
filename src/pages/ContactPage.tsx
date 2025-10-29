import { motion } from 'motion/react';
import { ArrowLeft, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { Logo } from '../components/Logo';

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    destination: '',
    dates: '',
    budget: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Merci pour votre demande ! Notre équipe vous contactera dans les 24h.');
    onBack();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F1E8' }}>
      {/* Header */}
      <div className="py-8 px-8" style={{ backgroundColor: '#10383A' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.button
            onClick={onBack}
            className="flex items-center gap-2 cursor-pointer"
            style={{ color: '#DAA112' }}
            whileHover={{ x: -5 }}
          >
            <ArrowLeft size={20} />
            Retour
          </motion.button>

          <Logo size="small" />

          <div style={{ width: '100px' }} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="mb-6" style={{ color: '#10383A' }}>
              Contactez-nous
            </h1>
            <p className="mb-12" style={{ color: '#666E51', fontSize: '1.125rem', lineHeight: '1.8' }}>
              Notre équipe d'experts voyage est à votre écoute pour créer l'expérience qui vous ressemble.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#DAA112' }}>
                  <Phone size={20} style={{ color: '#10383A' }} />
                </div>
                <div>
                  <h3 className="mb-2" style={{ color: '#10383A' }}>Téléphone</h3>
                  <p style={{ color: '#666E51' }}>+33 1 84 25 93 70</p>
                  <p style={{ color: '#809276', fontSize: '0.875rem' }}>Lun-Ven 9h-19h, Sam 10h-18h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#809276' }}>
                  <Mail size={20} style={{ color: '#F5F1E8' }} />
                </div>
                <div>
                  <h3 className="mb-2" style={{ color: '#10383A' }}>Email</h3>
                  <p style={{ color: '#666E51' }}>voyages@ailleurs-agence.com</p>
                  <p style={{ color: '#809276', fontSize: '0.875rem' }}>Réponse sous 24h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#666E51' }}>
                  <MapPin size={20} style={{ color: '#F5F1E8' }} />
                </div>
                <div>
                  <h3 className="mb-2" style={{ color: '#10383A' }}>Agences</h3>
                  <p style={{ color: '#666E51' }}>12 Rue de la Paix, 75002 Paris</p>
                  <p style={{ color: '#666E51' }}>45 Rue de la République, 69002 Lyon</p>
                  <p style={{ color: '#666E51' }}>8 Cours Julien, 13006 Marseille</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="p-10"
            style={{ backgroundColor: '#10383A' }}
          >
            <h2 className="mb-8" style={{ color: '#F5F1E8' }}>
              Demander un devis
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2" style={{ color: '#809276' }}>
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="nom"
                  required
                  value={formData.nom}
                  onChange={handleChange}
                  className="w-full px-4 py-3 outline-none"
                  style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
                  placeholder="Jean Dupont"
                />
              </div>

              <div>
                <label className="block mb-2" style={{ color: '#809276' }}>
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 outline-none"
                  style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
                  placeholder="jean.dupont@email.com"
                />
              </div>

              <div>
                <label className="block mb-2" style={{ color: '#809276' }}>
                  Téléphone
                </label>
                <input
                  type="tel"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 outline-none"
                  style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
                  placeholder="+33 6 12 34 56 78"
                />
              </div>

              <div>
                <label className="block mb-2" style={{ color: '#809276' }}>
                  Destination souhaitée
                </label>
                <select
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full px-4 py-3 outline-none"
                  style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
                >
                  <option value="">Sélectionnez une destination</option>
                  <option value="santorin">Santorin</option>
                  <option value="bali">Bali</option>
                  <option value="maldives">Maldives</option>
                  <option value="tokyo">Tokyo</option>
                  <option value="safari">Safari Tanzanie</option>
                  <option value="islande">Islande</option>
                  <option value="autre">Autre destination</option>
                </select>
              </div>

              <div>
                <label className="block mb-2" style={{ color: '#809276' }}>
                  Dates prévues
                </label>
                <input
                  type="text"
                  name="dates"
                  value={formData.dates}
                  onChange={handleChange}
                  className="w-full px-4 py-3 outline-none"
                  style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
                  placeholder="Ex: Juillet 2025"
                />
              </div>

              <div>
                <label className="block mb-2" style={{ color: '#809276' }}>
                  Budget estimé
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 outline-none"
                  style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
                >
                  <option value="">Sélectionnez un budget</option>
                  <option value="1000-2000">1 000€ - 2 000€</option>
                  <option value="2000-3500">2 000€ - 3 500€</option>
                  <option value="3500-5000">3 500€ - 5 000€</option>
                  <option value="5000+">Plus de 5 000€</option>
                </select>
              </div>

              <div>
                <label className="block mb-2" style={{ color: '#809276' }}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 outline-none resize-none"
                  style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
                  placeholder="Décrivez-nous votre projet de voyage..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 flex items-center justify-center gap-2 cursor-pointer"
                style={{ backgroundColor: '#DAA112', color: '#10383A' }}
              >
                Envoyer la demande
                <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
