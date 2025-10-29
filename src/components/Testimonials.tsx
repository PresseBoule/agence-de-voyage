import { motion } from 'motion/react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    id: 1,
    name: 'Sophie Martin',
    location: 'Paris',
    text: 'Un voyage inoubliable aux Maldives. L\'attention aux détails et le service personnalisé ont dépassé toutes nos attentes.',
    rating: 5
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    location: 'Lyon',
    text: 'Notre safari en Tanzanie était absolument magique. Chaque moment a été parfaitement orchestré par l\'équipe Voyageur.',
    rating: 5
  },
  {
    id: 3,
    name: 'Marie Lefebvre',
    location: 'Bordeaux',
    text: 'Le Japon comme je ne l\'aurais jamais découvert seule. Des expériences authentiques et des rencontres inoubliables.',
    rating: 5
  }
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative bg-black py-32 px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-orange-500/10 to-purple-500/10 rounded-full blur-3xl" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-white mb-4">Ils ont voyagé avec nous</h2>
          <p className="text-zinc-500">Des expériences qui transforment</p>
        </motion.div>

        <div className="relative">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{
                opacity: activeIndex === index ? 1 : 0,
                x: activeIndex === index ? 0 : 100,
                display: activeIndex === index ? 'block' : 'none'
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="flex justify-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-white mb-8 max-w-3xl mx-auto leading-relaxed">
                "{testimonial.text}"
              </p>

              <div>
                <p className="text-white">{testimonial.name}</p>
                <p className="text-zinc-500">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}

          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === index ? 'w-12 bg-gradient-to-r from-cyan-500 to-purple-600' : 'w-2 bg-zinc-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
