'use client';

import { motion } from 'framer-motion';
import { Cpu, Award, MessageCircle, UserCheck } from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: 'Tecnología Avanzada',
    description:
      'Utilizamos los sistemas más modernos de visualización para que puedas prever el resultado de tu cambio de look antes de comprometerte.',
  },
  {
    icon: Award,
    title: 'Experiencia Profesional',
    description:
      'Nuestro equipo de estilistas cuenta con años de formación y experiencia en las últimas tendencias de coloración y corte.',
  },
  {
    icon: MessageCircle,
    title: 'Atención Directa',
    description:
      'Trato cercano y directo por WhatsApp. Sin esperas, sin formularios complejos. Tu consulta respondida en minutos.',
  },
  {
    icon: UserCheck,
    title: 'Personalización Total',
    description:
      'Cada persona es única. Analizamos tu rostro, tono de piel y estilo de vida para recomendarte lo que realmente te favorece.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="py-20 sm:py-32 bg-gradient-to-b from-white to-cream relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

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
            <span className="text-shine">
              ¿Por qué elegir Style IA Studio?
            </span>
          </h2>
          <p className="mt-6 text-lg text-warm-gray leading-relaxed">
            Combinamos tecnología, experiencia y atención personalizada para
            ofrecerte la mejor experiencia en peluquería.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group bg-white rounded-2xl border border-beige/50 p-6 sm:p-7 hover:shadow-xl hover:shadow-gold/5 hover:border-gold/20 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-charcoal flex items-center justify-center mb-4 group-hover:bg-gold transition-colors duration-300">
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-charcoal text-base mb-2">
                {feature.title}
              </h3>
              <p className="text-warm-gray text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
