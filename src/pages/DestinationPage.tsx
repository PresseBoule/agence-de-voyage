import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Clock, Users, Calendar, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface DestinationPageProps {
  destination: {
    id: number;
    title: string;
    country: string;
    duration: string;
    image: string;
    description: string;
    price: string;
  };
  onBack: () => void;
  onContact: () => void;
}

export function DestinationPage({ destination, onBack, onContact }: DestinationPageProps) {
  const highlights = [
    'Hébergement en hôtel 5 étoiles',
    'Guide francophone expert',
    'Transferts privés inclus',
    'Expériences exclusives',
    'Assurance voyage complète',
    'Assistance 24/7'
  ];

  const itinerary = [
    { day: 1, title: 'Arrivée et installation', description: 'Accueil à l\'aéroport et transfert vers votre hébergement luxueux. Soirée libre pour découvrir les environs.' },
    { day: 2, title: 'Découverte culturelle', description: 'Visite guidée des sites emblématiques avec un guide local passionné. Déjeuner traditionnel inclus.' },
    { day: 3, title: 'Expérience authentique', description: 'Journée dédiée à une expérience unique et immersive dans la culture locale.' },
    { day: 4, title: 'Temps libre et détente', description: 'Profitez de votre journée à votre rythme. Possibilité d\'activités optionnelles.' },
    { day: 5, title: 'Retour', description: 'Dernière matinée libre avant le transfert vers l\'aéroport.' }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F1E8' }}>
      {/* Header with Back Button */}
      <div className="relative h-[70vh]">
        <ImageWithFallback
          src={destination.image}
          alt={destination.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(16, 56, 58, 0.4)' }} />
        
        <motion.button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center gap-2 px-6 py-3 cursor-pointer"
          style={{ backgroundColor: 'rgba(16, 56, 58, 0.9)', color: '#DAA112' }}
          whileHover={{ x: -5 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ArrowLeft size={20} />
          Retour
        </motion.button>

        <div className="absolute bottom-0 left-0 right-0 p-8" style={{ background: 'linear-gradient(to top, rgba(16, 56, 58, 0.95), transparent)' }}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="px-4 py-2 inline-block" style={{ backgroundColor: '#DAA112', color: '#10383A' }}>
                  {destination.country}
                </span>
                <div className="flex items-center gap-2" style={{ color: '#809276' }}>
                  <Clock size={18} />
                  <span>{destination.duration}</span>
                </div>
              </div>
              <h1 className="mb-4" style={{ color: '#F5F1E8' }}>
                {destination.title}
              </h1>
              <p style={{ color: '#809276', fontSize: '1.25rem' }}>
                {destination.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="mb-6" style={{ color: '#10383A' }}>
                Présentation du voyage
              </h2>
              <p style={{ color: '#666E51', fontSize: '1.0625rem', lineHeight: '1.8' }}>
                Partez à la découverte de {destination.title}, une destination qui saura vous émerveiller par sa beauté et son authenticité. 
                Ce voyage sur mesure a été conçu pour vous offrir une expérience inoubliable, alliant découvertes culturelles, moments de détente 
                et rencontres authentiques avec les habitants locaux.
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h2 className="mb-6" style={{ color: '#10383A' }}>
                Ce qui est inclus
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#DAA112' }}>
                      <Check size={14} style={{ color: '#10383A' }} />
                    </div>
                    <span style={{ color: '#666E51' }}>{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Itinerary */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <h2 className="mb-6" style={{ color: '#10383A' }}>
                Programme détaillé
              </h2>
              <div className="space-y-6">
                {itinerary.map((day) => (
                  <div key={day.day} className="flex gap-6">
                    <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center" style={{ backgroundColor: '#10383A', color: '#DAA112' }}>
                      J{day.day}
                    </div>
                    <div>
                      <h3 className="mb-2" style={{ color: '#10383A' }}>
                        {day.title}
                      </h3>
                      <p style={{ color: '#666E51', lineHeight: '1.8' }}>
                        {day.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="sticky top-8 p-8"
              style={{ backgroundColor: '#10383A' }}
            >
              <div className="mb-8">
                <p className="mb-2" style={{ color: '#809276' }}>À partir de</p>
                <p className="mb-6" style={{ color: '#DAA112', fontSize: '2.5rem', fontWeight: '600' }}>
                  {destination.price}
                </p>
                <p style={{ color: '#768886', fontSize: '0.875rem' }}>
                  par personne, base 2 personnes
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 pb-4 border-b" style={{ borderColor: '#666E51' }}>
                  <Calendar size={20} style={{ color: '#DAA112' }} />
                  <div>
                    <p style={{ color: '#F5F1E8', fontSize: '0.875rem' }}>Durée</p>
                    <p style={{ color: '#809276' }}>{destination.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-4 border-b" style={{ borderColor: '#666E51' }}>
                  <MapPin size={20} style={{ color: '#DAA112' }} />
                  <div>
                    <p style={{ color: '#F5F1E8', fontSize: '0.875rem' }}>Destination</p>
                    <p style={{ color: '#809276' }}>{destination.country}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-4" style={{ borderColor: '#666E51' }}>
                  <Users size={20} style={{ color: '#DAA112' }} />
                  <div>
                    <p style={{ color: '#F5F1E8', fontSize: '0.875rem' }}>Groupe</p>
                    <p style={{ color: '#809276' }}>2-8 personnes</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onContact}
                  className="w-full py-4 cursor-pointer"
                  style={{ backgroundColor: '#DAA112', color: '#10383A' }}
                >
                  Réserver ce voyage
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onContact}
                  className="w-full py-4 border-2 cursor-pointer"
                  style={{ borderColor: '#809276', color: '#809276' }}
                >
                  Demander un devis
                </motion.button>
              </div>

              <p className="mt-6 text-center" style={{ color: '#768886', fontSize: '0.875rem' }}>
                Nos conseillers sont disponibles pour personnaliser ce voyage selon vos envies
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
