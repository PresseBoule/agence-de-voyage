import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Une expérience inoubliable. L'attention portée aux moindres détails et le professionnalisme de l'équipe ont rendu notre voyage aux Maldives absolument parfait.",
    author: 'Sophie Moreau',
    role: 'Architecte, Paris',
    rating: 5
  },
  {
    id: 2,
    quote: "Le safari en Tanzanie organisé par Voyageur dépasse toutes nos attentes. Des moments magiques et une organisation sans faille du début à la fin.",
    author: 'Thomas Laurent',
    role: 'Chef d\'entreprise, Lyon',
    rating: 5
  },
  {
    id: 3,
    quote: "Découvrir le Japon avec Voyageur fut une révélation. Des expériences authentiques et des rencontres enrichissantes que nous n'aurions jamais pu vivre seuls.",
    author: 'Claire Dubois',
    role: 'Designer, Bordeaux',
    rating: 5
  }
];

export function ModernTestimonials() {
  return (
    <section className="relative py-32 px-8" style={{ backgroundColor: '#666E51' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="mb-4" style={{ color: '#F5F1E8' }}>
            Ils nous font confiance
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: '#809276', fontSize: '1.125rem' }}>
            Les témoignages de nos voyageurs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1]
              }}
              viewport={{ once: true }}
              className="relative p-8"
              style={{ backgroundColor: '#10383A' }}
            >
              <div className="absolute top-8 left-8 w-16 h-16 flex items-center justify-center" style={{ backgroundColor: '#DAA112' }}>
                <Quote className="w-8 h-8" style={{ color: '#10383A' }} />
              </div>

              <div className="pt-20">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5"
                      fill="#DAA112"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="mb-8" style={{ color: '#F5F1E8', lineHeight: '1.8', fontSize: '1.0625rem' }}>
                  "{testimonial.quote}"
                </p>

                <div className="border-t pt-6" style={{ borderColor: '#809276' }}>
                  <p style={{ color: '#F5F1E8', marginBottom: '0.25rem' }}>
                    {testimonial.author}
                  </p>
                  <p style={{ color: '#809276', fontSize: '0.875rem' }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
