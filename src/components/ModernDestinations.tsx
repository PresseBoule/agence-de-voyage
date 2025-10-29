import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { MapPin, Clock } from 'lucide-react';

interface Destination {
  id: number;
  title: string;
  country: string;
  duration: string;
  image: string;
  description: string;
  price: string;
}

const destinations: Destination[] = [
  {
    id: 1,
    title: 'Santorin',
    country: 'Grèce',
    duration: '8 jours',
    image: 'https://images.unsplash.com/photo-1518439432480-f90c1e3a75fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW50b3JpbmklMjBncmVlY2UlMjB0cmF2ZWx8ZW58MXx8fHwxNzYxNTk2ODY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Villages blancs et mer Égée',
    price: '2 450€'
  },
  {
    id: 2,
    title: 'Bali',
    country: 'Indonésie',
    duration: '12 jours',
    image: 'https://images.unsplash.com/photo-1698466632559-7c66b0ec5a90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxpJTIwaW5kb25lc2lhJTIwYmVhY2h8ZW58MXx8fHwxNzYxNTg3NTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Temples et rizières en terrasses',
    price: '2 890€'
  },
  {
    id: 3,
    title: 'Maldives',
    country: 'Océan Indien',
    duration: '10 jours',
    image: 'https://images.unsplash.com/photo-1614505241347-7f4765c1035e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHJlc29ydHxlbnwxfHx8fDE3NjE1NTQ2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Paradis sur terre et lagons cristallins',
    price: '4 200€'
  },
  {
    id: 4,
    title: 'Tokyo',
    country: 'Japon',
    duration: '9 jours',
    image: 'https://images.unsplash.com/photo-1602283662099-1c6c158ee94d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2t5byUyMGphcGFuJTIwY2l0eXxlbnwxfHx8fDE3NjE1ODE5MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Tradition et modernité japonaise',
    price: '3 150€'
  },
  {
    id: 5,
    title: 'Safari Tanzanie',
    country: 'Afrique',
    duration: '14 jours',
    image: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBhZnJpY2ElMjB3aWxkbGlmZXxlbnwxfHx8fDE3NjE1NDE1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Savane et faune sauvage',
    price: '5 800€'
  },
  {
    id: 6,
    title: 'Islande',
    country: 'Europe du Nord',
    duration: '7 jours',
    image: 'https://images.unsplash.com/photo-1488415032361-b7e238421f1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VsYW5kJTIwbm9ydGhlcm4lMjBsaWdodHN8ZW58MXx8fHwxNzYxNTkwMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Glaciers et aurores boréales',
    price: '2 990€'
  }
];

interface ModernDestinationsProps {
  onDestinationClick: (destination: Destination) => void;
  onViewAllClick: () => void;
}

export function ModernDestinations({ onDestinationClick, onViewAllClick }: ModernDestinationsProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="relative py-32 px-8" style={{ backgroundColor: '#10383A' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="mb-4" style={{ color: '#F5F1E8' }}>
                Nos destinations
              </h2>
              <p className="max-w-2xl" style={{ color: '#809276', fontSize: '1.125rem' }}>
                Une sélection de voyages d'exception
              </p>
            </div>
            
            <motion.button
              onClick={onViewAllClick}
              whileHover={{ x: 10 }}
              className="hidden md:flex items-center gap-2 px-6 py-3 border-2 cursor-pointer"
              style={{ borderColor: '#DAA112', color: '#DAA112' }}
            >
              Voir toutes les destinations
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(destination.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onDestinationClick(destination)}
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    scale: hoveredId === destination.id ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ImageWithFallback
                    src={destination.image}
                    alt={destination.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  className="absolute inset-0"
                  style={{ backgroundColor: '#10383A' }}
                  animate={{
                    opacity: hoveredId === destination.id ? 0.4 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />

                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{
                    y: hoveredId === destination.id ? 0 : 20,
                    opacity: hoveredId === destination.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-4 py-2 inline-block" style={{ backgroundColor: '#DAA112' }}>
                    <p style={{ color: '#10383A' }}>À partir de {destination.price}</p>
                  </div>
                </motion.div>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-2" style={{ color: '#809276' }}>
                    <MapPin size={16} />
                    <span className="text-sm">{destination.country}</span>
                  </div>
                  <div className="flex items-center gap-2" style={{ color: '#809276' }}>
                    <Clock size={16} />
                    <span className="text-sm">{destination.duration}</span>
                  </div>
                </div>

                <h3 className="mb-2" style={{ color: '#F5F1E8' }}>
                  {destination.title}
                </h3>
                
                <p style={{ color: '#768886' }}>
                  {destination.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
