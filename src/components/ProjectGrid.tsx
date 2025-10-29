import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface Destination {
  id: number;
  title: string;
  category: string;
  duration: string;
  image: string;
  price: string;
}

const destinations: Destination[] = [
  {
    id: 1,
    title: 'Santorin',
    category: 'Grèce',
    duration: '8 jours',
    image: 'https://images.unsplash.com/photo-1518439432480-f90c1e3a75fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW50b3JpbmklMjBncmVlY2UlMjB0cmF2ZWx8ZW58MXx8fHwxNzYxNTk2ODY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'À partir de 2 450€'
  },
  {
    id: 2,
    title: 'Bali',
    category: 'Indonésie',
    duration: '12 jours',
    image: 'https://images.unsplash.com/photo-1698466632559-7c66b0ec5a90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxpJTIwaW5kb25lc2lhJTIwYmVhY2h8ZW58MXx8fHwxNzYxNTg3NTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'À partir de 2 890€'
  },
  {
    id: 3,
    title: 'Paris',
    category: 'France',
    duration: '5 jours',
    image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2MTU3NzU5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'À partir de 1 650€'
  },
  {
    id: 4,
    title: 'Maldives',
    category: 'Océan Indien',
    duration: '10 jours',
    image: 'https://images.unsplash.com/photo-1614505241347-7f4765c1035e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHJlc29ydHxlbnwxfHx8fDE3NjE1NTQ2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'À partir de 4 200€'
  },
  {
    id: 5,
    title: 'Tokyo',
    category: 'Japon',
    duration: '9 jours',
    image: 'https://images.unsplash.com/photo-1602283662099-1c6c158ee94d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2t5byUyMGphcGFuJTIwY2l0eXxlbnwxfHx8fDE3NjE1ODE5MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'À partir de 3 150€'
  },
  {
    id: 6,
    title: 'Safari Tanzanie',
    category: 'Afrique',
    duration: '14 jours',
    image: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBhZnJpY2ElMjB3aWxkbGlmZXxlbnwxfHx8fDE3NjE1NDE1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'À partir de 5 800€'
  },
  {
    id: 7,
    title: 'Islande',
    category: 'Europe du Nord',
    duration: '7 jours',
    image: 'https://images.unsplash.com/photo-1488415032361-b7e238421f1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VsYW5kJTIwbm9ydGhlcm4lMjBsaWdodHN8ZW58MXx8fHwxNzYxNTkwMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'À partir de 2 990€'
  },
  {
    id: 8,
    title: 'Dubaï',
    category: 'Émirats Arabes Unis',
    duration: '6 jours',
    image: 'https://images.unsplash.com/photo-1649158779127-d3c740ddeddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMGx1eHVyeSUyMHRyYXZlbHxlbnwxfHx8fDE3NjE2NDczMjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'À partir de 2 200€'
  }
];

export function ProjectGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="relative min-h-screen bg-black py-24 px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-white mb-4">Destinations d'Exception</h2>
          <p className="text-zinc-500">Des expériences uniques à travers le monde</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(destination.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden aspect-[4/3] mb-4 bg-zinc-900">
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
                  className="absolute inset-0 bg-black"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: hoveredId === destination.id ? 0.3 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                />

                <motion.div
                  className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500/90 to-purple-600/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{
                    opacity: hoveredId === destination.id ? 1 : 0,
                    y: hoveredId === destination.id ? 0 : -10,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-white">{destination.price}</p>
                </motion.div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <motion.h3
                    className="text-white mb-1"
                    animate={{
                      x: hoveredId === destination.id ? 10 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {destination.title}
                  </motion.h3>
                  <p className="text-zinc-500">{destination.category}</p>
                </div>
                <span className="text-zinc-600">{destination.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
