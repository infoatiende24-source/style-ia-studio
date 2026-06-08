'use client';

import { motion } from 'framer-motion';
import { Upload, Palette, MessageCircle, CalendarCheck } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Sube tu foto',
    description:
      'Haz una foto de frente con buena iluminación o sube una fotografía existente desde tu dispositivo. Nuestro sistema acepta la mayoría de formatos de imagen.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Prueba diferentes estilos',
    description:
      'Selecciona entre colores, cortes y estilos. Nuestro sistema genera una vista previa conceptual de cómo podrías lucir con cada combinación.',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Recibe asesoramiento',
    description:
      'Nuestro equipo analiza tu solicitud para enviarte recomendaciones personalizadas adaptadas a tu estilo.',
  },
  {
    number: '04',
    icon: CalendarCheck,
    title: 'Reserva tu cita',
    description:
      'Una vez decidido, reserva tu cita directamente por WhatsApp con un solo clic. Tu estilista ya sabrá exactamente lo que quieres.',
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-32 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-shine">Así de fácil funciona</span>
          </h2>
          <p className="mt-6 text-lg text-warm-gray leading-relaxed">
            En solo cuatro pasos, descubre tu próximo look y reserva tu cita
            sin complicaciones.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="relative flex gap-6 sm:gap-8"
            >
              {/* Timeline line & dot */}
              <div className="flex flex-col items-center">
                <motion.div
                  whileInView={{ scale: [0, 1] }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    damping: 15,
                    stiffness: 200,
                    delay: index * 0.15,
                  }}
                  className="w-14 h-14 rounded-full bg-charcoal flex items-center justify-center shrink-0 shadow-lg shadow-charcoal/20"
                >
                  <step.icon className="w-6 h-6 text-gold" />
                </motion.div>
                {index < steps.length - 1 && (
                  <div className="w-px flex-1 bg-gradient-to-b from-gold/40 via-gold/20 to-transparent my-2" />
                )}
              </div>

              {/* Content */}
              <div className="pb-12 sm:pb-16">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold tracking-widest text-gold uppercase">
                    Paso {step.number}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="text-warm-gray leading-relaxed max-w-lg">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
