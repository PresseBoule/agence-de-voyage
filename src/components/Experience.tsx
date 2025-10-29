import { motion } from 'motion/react';
import { Plane, Compass, MapPin, Heart } from 'lucide-react';

const experiences = [
  {
    icon: Plane,
    title: 'Voyages sur mesure',
    description: 'Chaque voyage est unique, conçu selon vos envies et votre budget'
  },
  {
    icon: Compass,
    title: 'Expertise locale',
    description: 'Des guides passionnés qui connaissent chaque recoin de leur pays'
  },
  {
    icon: MapPin,
    title: 'Destinations exclusives',
    description: 'Accédez à des lieux secrets loin des circuits touristiques'
  },
  {
    icon: Heart,
    title: 'Accompagnement 24/7',
    description: 'Une équipe disponible à tout moment pour vous accompagner'
  }
];

export function Experience() {
  return (
    <section className="relative bg-zinc-950 py-32 px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black opacity-90" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-white mb-4">L'expérience Voyageur</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Une approche différente du voyage, centrée sur l'authenticité et l'excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {experiences.map((experience, index) => {
            const Icon = experience.icon;
            return (
              <motion.div
                key={experience.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                viewport={{ once: true }}
                className="group"
              >
                <motion.div
                  className="mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border ${
                    index === 0 ? 'bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border-cyan-500/30' :
                    index === 1 ? 'bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-500/30' :
                    index === 2 ? 'bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/30' :
                    'bg-gradient-to-br from-amber-500/20 to-amber-600/20 border-amber-500/30'
                  }`}>
                    <Icon className={`w-8 h-8 ${
                      index === 0 ? 'text-cyan-400' :
                      index === 1 ? 'text-orange-400' :
                      index === 2 ? 'text-purple-400' :
                      'text-amber-400'
                    }`} />
                  </div>
                </motion.div>
                <h3 className="text-white mb-3">{experience.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{experience.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
