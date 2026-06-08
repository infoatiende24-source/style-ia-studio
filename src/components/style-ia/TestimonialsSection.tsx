'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'María García',
    role: 'Cliente verificada',
    rating: 5,
    avatarGradient: 'from-pink-400 to-rose-500',
    text: 'Me ayudó a decidirme antes de cambiar de color. Llevaba meses pensando en pasarme al rubio y gracias al probador pude ver cómo me quedaría sin compromiso. Cuando fui a la peluquería, ya sabía exactamente lo que quería.',
  },
  {
    name: 'Laura Martínez',
    role: 'Cliente verificada',
    rating: 5,
    avatarGradient: 'from-purple-400 to-indigo-500',
    text: 'Por primera vez vi cómo me quedaría el flequillo. Siempre tuve dudas sobre si me favorecía o no, pero la IA me mostró distintas opciones y encontré el estilo perfecto para mí.',
  },
  {
    name: 'Carmen López',
    role: 'Cliente verificada',
    rating: 5,
    avatarGradient: 'from-amber-400 to-orange-500',
    text: 'Reservé directamente después de probar varios estilos. La experiencia fue increíble, vi cómo me quedaría con un balayage y me enamoré del resultado. La cita fue perfecta porque mi peluquera ya tenía claro lo que quería.',
  },
  {
    name: 'Ana Ruiz',
    role: 'Cliente verificada',
    rating: 5,
    avatarGradient: 'from-teal-400 to-emerald-500',
    text: 'Llevaba tiempo sin ir a la peluquería por miedo a que no me gustara el resultado. Con Style IA Studio pude probar antes y eso me dio la confianza para reservar. El resultado fue exactamente lo que esperaba.',
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-32 bg-gradient-to-b from-cream to-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* Background accent */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/[0.03] blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-shine">Lo que dicen nuestras clientas</span>
          </h2>
          <p className="mt-6 text-lg text-warm-gray leading-relaxed">
            Cientos de clientas ya han probado nuestro sistema y han reservado
            con total confianza.
          </p>
        </motion.div>

        {/* Testimonials cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="group"
            >
              <div className="bg-white rounded-2xl border border-beige/50 p-6 sm:p-8 hover:shadow-xl hover:shadow-gold/5 hover:border-gold/20 transition-all duration-500 h-full flex flex-col">
                {/* Quote icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-gold/30" />
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-gold fill-gold"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-charcoal/80 leading-relaxed flex-1">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-6 pt-5 border-t border-beige/50 flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.avatarGradient} flex items-center justify-center text-white font-semibold text-sm`}>
                    {testimonial.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-warm-gray">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
