import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Clock, Search } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';
import { Logo } from '../components/Logo';

interface Destination {
  id: number;
  title: string;
  country: string;
  continent: string;
  duration: string;
  image: string;
  description: string;
  price: string;
  category: string;
}

interface AllDestinationsPageProps {
  onBack: () => void;
  onDestinationClick: (destination: Destination) => void;
}

const allDestinations: Destination[] = [
  // Europe
  {
    id: 1,
    title: 'Santorin',
    country: 'Grèce',
    continent: 'Europe',
    duration: '8 jours',
    image: 'https://images.unsplash.com/photo-1518439432480-f90c1e3a75fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW50b3JpbmklMjBncmVlY2UlMjB0cmF2ZWx8ZW58MXx8fHwxNzYxNTk2ODY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Villages blancs et mer Égée',
    price: '2 450€',
    category: 'Romantique'
  },
  {
    id: 2,
    title: 'Rome',
    country: 'Italie',
    continent: 'Europe',
    duration: '6 jours',
    image: 'https://images.unsplash.com/photo-1662898290891-a6c7f022e851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21lJTIwaXRhbHklMjBjb2xvc3NldW18ZW58MXx8fHwxNzYxNTU0NTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Histoire et gastronomie italienne',
    price: '1 890€',
    category: 'Culturel'
  },
  {
    id: 3,
    title: 'Paris',
    country: 'France',
    continent: 'Europe',
    duration: '5 jours',
    image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2MTU3NzU5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Ville lumière et élégance française',
    price: '1 650€',
    category: 'Culturel'
  },
  {
    id: 4,
    title: 'Highlands',
    country: 'Écosse',
    continent: 'Europe',
    duration: '7 jours',
    image: 'https://images.unsplash.com/photo-1589489873423-d1745278a8f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY290bGFuZCUyMGhpZ2hsYW5kc3xlbnwxfHx8fDE3NjE2NDg1Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Châteaux et paysages sauvages',
    price: '2 100€',
    category: 'Nature'
  },
  {
    id: 5,
    title: 'Fjords',
    country: 'Norvège',
    continent: 'Europe',
    duration: '9 jours',
    image: 'https://images.unsplash.com/photo-1656490246727-a58085b306d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3J3YXklMjBmam9yZHN8ZW58MXx8fHwxNzYxNTU5NzMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Fjords majestueux et nature préservée',
    price: '3 450€',
    category: 'Nature'
  },
  {
    id: 6,
    title: 'Islande',
    country: 'Islande',
    continent: 'Europe',
    duration: '7 jours',
    image: 'https://images.unsplash.com/photo-1488415032361-b7e238421f1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VsYW5kJTIwbm9ydGhlcm4lMjBsaWdodHN8ZW58MXx8fHwxNzYxNTkwMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Glaciers et aurores boréales',
    price: '2 990€',
    category: 'Nature'
  },

  // Asie
  {
    id: 7,
    title: 'Bali',
    country: 'Indonésie',
    continent: 'Asie',
    duration: '12 jours',
    image: 'https://images.unsplash.com/photo-1698466632559-7c66b0ec5a90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxpJTIwaW5kb25lc2lhJTIwYmVhY2h8ZW58MXx8fHwxNzYxNTg3NTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Temples et rizières en terrasses',
    price: '2 890€',
    category: 'Spirituel'
  },
  {
    id: 8,
    title: 'Tokyo',
    country: 'Japon',
    continent: 'Asie',
    duration: '9 jours',
    image: 'https://images.unsplash.com/photo-1602283662099-1c6c158ee94d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2t5byUyMGphcGFuJTIwY2l0eXxlbnwxfHx8fDE3NjE1ODE5MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Tradition et modernité japonaise',
    price: '3 150€',
    category: 'Culturel'
  },
  {
    id: 9,
    title: 'Thaïlande',
    country: 'Thaïlande',
    continent: 'Asie',
    duration: '11 jours',
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGFpbGFuZCUyMHRlbXBsZXxlbnwxfHx8fDE3NjE1ODM4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Temples dorés et plages paradisiaques',
    price: '2 450€',
    category: 'Aventure'
  },
  {
    id: 10,
    title: 'Vietnam',
    country: 'Vietnam',
    continent: 'Asie',
    duration: '13 jours',
    image: 'https://images.unsplash.com/photo-1703555853329-b9fab31e92ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtJTIwaGFsb25nJTIwYmF5fGVufDF8fHx8MTc2MTYzNjM0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Baie d\'Halong et cultures ancestrales',
    price: '2 680€',
    category: 'Culturel'
  },
  {
    id: 11,
    title: 'Maldives',
    country: 'Maldives',
    continent: 'Asie',
    duration: '10 jours',
    image: 'https://images.unsplash.com/photo-1614505241347-7f4765c1035e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHJlc29ydHxlbnwxfHx8fDE3NjE1NTQ2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Paradis sur terre et lagons cristallins',
    price: '4 200€',
    category: 'Luxe'
  },
  {
    id: 12,
    title: 'Taj Mahal',
    country: 'Inde',
    continent: 'Asie',
    duration: '10 jours',
    image: 'https://images.unsplash.com/photo-1640673977241-f487b4732e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMHRhaiUyMG1haGFsfGVufDF8fHx8MTc2MTY0MDY5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Palais moghols et spiritualité',
    price: '2 350€',
    category: 'Culturel'
  },

  // Afrique
  {
    id: 13,
    title: 'Safari Tanzanie',
    country: 'Tanzanie',
    continent: 'Afrique',
    duration: '14 jours',
    image: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBhZnJpY2ElMjB3aWxkbGlmZXxlbnwxfHx8fDE3NjE1NDE1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Savane et faune sauvage',
    price: '5 800€',
    category: 'Safari'
  },
  {
    id: 14,
    title: 'Marrakech',
    country: 'Maroc',
    continent: 'Afrique',
    duration: '7 jours',
    image: 'https://images.unsplash.com/photo-1662009867642-933d25d401fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NvJTIwZGVzZXJ0fGVufDF8fHx8MTc2MTY0ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Désert du Sahara et souks colorés',
    price: '1 980€',
    category: 'Aventure'
  },
  {
    id: 15,
    title: 'Pyramides',
    country: 'Égypte',
    continent: 'Afrique',
    duration: '8 jours',
    image: 'https://images.unsplash.com/photo-1600520611035-84157ad4084d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZ3lwdCUyMHB5cmFtaWRzfGVufDF8fHx8MTc2MTYzMDk5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Trésors des pharaons et Nil',
    price: '2 290€',
    category: 'Culturel'
  },
  {
    id: 16,
    title: 'Cape Town',
    country: 'Afrique du Sud',
    continent: 'Afrique',
    duration: '11 jours',
    image: 'https://images.unsplash.com/photo-1664541487952-a6a74289c480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3V0aCUyMGFmcmljYSUyMGNhcGUlMjB0b3dufGVufDF8fHx8MTc2MTYyOTQwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Table Mountain et vignobles',
    price: '3 650€',
    category: 'Nature'
  },

  // Amérique
  {
    id: 17,
    title: 'Machu Picchu',
    country: 'Pérou',
    continent: 'Amérique',
    duration: '12 jours',
    image: 'https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNodSUyMHBpY2NodSUyMHBlcnV8ZW58MXx8fHwxNzYxNjA3NTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Cité perdue des Incas',
    price: '3 980€',
    category: 'Aventure'
  },
  {
    id: 18,
    title: 'New York',
    country: 'États-Unis',
    continent: 'Amérique',
    duration: '6 jours',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5b3JrJTIwY2l0eSUyMHNreWxpbmV8ZW58MXx8fHwxNzYxNjM4MTQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Big Apple et énergie urbaine',
    price: '2 750€',
    category: 'Urbain'
  },
  {
    id: 19,
    title: 'Banff',
    country: 'Canada',
    continent: 'Amérique',
    duration: '8 jours',
    image: 'https://images.unsplash.com/photo-1570785393905-63010f7f1b57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5hZGElMjBiYW5mZiUyMGxha2V8ZW58MXx8fHwxNzYxNjQ4NTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Rocheuses canadiennes et lacs turquoise',
    price: '3 200€',
    category: 'Nature'
  },
  {
    id: 20,
    title: 'Rio de Janeiro',
    country: 'Brésil',
    continent: 'Amérique',
    duration: '9 jours',
    image: 'https://images.unsplash.com/photo-1507125524815-d9d6dccda1dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmF6aWwlMjByaW8lMjBkZSUyMGphbmVpcm98ZW58MXx8fHwxNzYxNjQ4NTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Copacabana et Christ Rédempteur',
    price: '3 450€',
    category: 'Festif'
  },

  // Océanie
  {
    id: 21,
    title: 'Grande Barrière',
    country: 'Australie',
    continent: 'Océanie',
    duration: '15 jours',
    image: 'https://images.unsplash.com/photo-1584820522087-7cf2359a1fc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXN0cmFsaWElMjBncmVhdCUyMGJhcnJpZXIlMjByZWVmfGVufDF8fHx8MTc2MTY0MzY1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Récif corallien et plongée',
    price: '5 200€',
    category: 'Plongée'
  },
  {
    id: 22,
    title: 'Nouvelle-Zélande',
    country: 'Nouvelle-Zélande',
    continent: 'Océanie',
    duration: '16 jours',
    image: 'https://images.unsplash.com/photo-1528988719300-046ff7faf8cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB6ZWFsYW5kJTIwbW91bnRhaW5zfGVufDF8fHx8MTc2MTU3OTk2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Montagnes épiques et fjords',
    price: '5 650€',
    category: 'Aventure'
  },

  // Moyen-Orient
  {
    id: 23,
    title: 'Dubaï',
    country: 'Émirats Arabes Unis',
    continent: 'Moyen-Orient',
    duration: '6 jours',
    image: 'https://images.unsplash.com/photo-1649158779127-d3c740ddeddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMGx1eHVyeSUyMHRyYXZlbHxlbnwxfHx8fDE3NjE2NDczMjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Luxe et architecture futuriste',
    price: '2 200€',
    category: 'Luxe'
  },
  {
    id: 24,
    title: 'Petra',
    country: 'Jordanie',
    continent: 'Moyen-Orient',
    duration: '8 jours',
    image: 'https://images.unsplash.com/photo-1615811648503-479d06197ff3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqb3JkYW4lMjBwZXRyYXxlbnwxfHx8fDE3NjE2NDg1Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Cité nabatéenne sculptée dans le roc',
    price: '2 550€',
    category: 'Culturel'
  }
];

export function AllDestinationsPage({ onBack, onDestinationClick }: AllDestinationsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState<string>('Tous');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const continents = ['Tous', 'Europe', 'Asie', 'Afrique', 'Amérique', 'Océanie', 'Moyen-Orient'];
  const categories = ['Tous', 'Culturel', 'Nature', 'Aventure', 'Luxe', 'Safari', 'Romantique', 'Spirituel', 'Plongée', 'Urbain', 'Festif'];

  const filteredDestinations = allDestinations.filter(dest => {
    const matchesSearch = dest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesContinent = selectedContinent === 'Tous' || dest.continent === selectedContinent;
    const matchesCategory = selectedCategory === 'Tous' || dest.category === selectedCategory;
    
    return matchesSearch && matchesContinent && matchesCategory;
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F1E8' }}>
      {/* Header */}
      <div className="sticky top-0 z-40 py-6 px-8" style={{ backgroundColor: '#10383A', borderBottom: '1px solid #666E51' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <motion.button
              onClick={onBack}
              className="flex items-center gap-2 cursor-pointer"
              style={{ color: '#DAA112' }}
              whileHover={{ x: -5 }}
            >
              <ArrowLeft size={20} />
              Retour
            </motion.button>

            <div className="flex items-center gap-4">
              <Logo size="small" />
              <div className="h-6 w-px" style={{ backgroundColor: '#666E51' }} />
              <h2 style={{ color: '#F5F1E8' }}>
                Toutes nos destinations
              </h2>
            </div>

            <div style={{ width: '100px' }} />
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2" size={20} style={{ color: '#666E51' }} />
              <input
                type="text"
                placeholder="Rechercher une destination..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 outline-none"
                style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
              />
            </div>

            <select
              value={selectedContinent}
              onChange={(e) => setSelectedContinent(e.target.value)}
              className="px-4 py-3 outline-none cursor-pointer"
              style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
            >
              {continents.map(continent => (
                <option key={continent} value={continent}>{continent}</option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 outline-none cursor-pointer"
              style={{ backgroundColor: '#F5F1E8', color: '#10383A' }}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-8 py-6">
        <p style={{ color: '#666E51' }}>
          {filteredDestinations.length} destination{filteredDestinations.length > 1 ? 's' : ''} trouvée{filteredDestinations.length > 1 ? 's' : ''}
        </p>
      </div>

      {/* Destinations Grid */}
      <div className="max-w-7xl mx-auto px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDestinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(destination.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onDestinationClick(destination)}
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-4">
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
                    opacity: hoveredId === destination.id ? 0.3 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1" style={{ backgroundColor: '#DAA112' }}>
                  <span style={{ color: '#10383A', fontSize: '0.75rem' }}>{destination.category}</span>
                </div>

                {/* Price on Hover */}
                <motion.div
                  className="absolute bottom-4 right-4 px-4 py-2"
                  style={{ backgroundColor: '#10383A' }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredId === destination.id ? 1 : 0,
                    y: hoveredId === destination.id ? 0 : 10,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <p style={{ color: '#DAA112' }}>{destination.price}</p>
                </motion.div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-1" style={{ color: '#809276', fontSize: '0.875rem' }}>
                    <MapPin size={14} />
                    <span>{destination.country}</span>
                  </div>
                  <div className="flex items-center gap-1" style={{ color: '#809276', fontSize: '0.875rem' }}>
                    <Clock size={14} />
                    <span>{destination.duration}</span>
                  </div>
                </div>

                <h3 className="mb-1" style={{ color: '#10383A' }}>
                  {destination.title}
                </h3>
                
                <p style={{ color: '#666E51', fontSize: '0.875rem' }}>
                  {destination.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-20">
            <p style={{ color: '#666E51', fontSize: '1.125rem' }}>
              Aucune destination ne correspond à vos critères de recherche.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
