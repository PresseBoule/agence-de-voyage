import { motion } from 'motion/react';
import { Compass, Award, Users, Globe } from 'lucide-react';

const features = [
  {
    icon: Compass,
    title: 'Itinéraires sur mesure',
    description: 'Chaque voyage est conçu selon vos passions, votre rythme et vos aspirations',
    color: '#DAA112'
  },
  {
    icon: Award,
    title: 'Excellence & Luxe',
    description: 'Hébergements d\'exception et expériences exclusives soigneusement sélectionnés',
    color: '#809276'
  },
  {
    icon: Users,
    title: 'Guides experts',
    description: 'Des professionnels passionnés qui révèlent l\'âme de chaque destination',
    color: '#666E51'
  },
  {
    icon: Globe,
    title: 'Destinations uniques',
    description: 'Accès à des lieux préservés et des expériences hors des sentiers battus',
    color: '#768886'
  }
];

export function ModernExperience() {
  return (
    <section className="relative py-32 px-8" style={{ backgroundColor: '#F5F1E8' }}>
      {/* Geometric background */}
      <div className="absolute top-0 left-0 w-full h-32" style={{ backgroundColor: '#10383A' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="mb-4" style={{ color: '#10383A' }}>
            L'art du voyage
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: '#666E51', fontSize: '1.125rem' }}>
            Notre expertise au service de vos rêves d'évasion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="flex gap-6">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 w-20 h-20 flex items-center justify-center"
                    style={{ backgroundColor: feature.color }}
                  >
                    <Icon className="w-10 h-10" style={{ color: index % 2 === 0 ? '#10383A' : '#F5F1E8' }} />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="mb-3" style={{ color: '#10383A' }}>
                      {feature.title}
                    </h3>
                    <p style={{ color: '#666E51', lineHeight: '1.8' }}>
                      {feature.description}
                    </p>
                  </div>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 w-0"
                  style={{ backgroundColor: feature.color }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
