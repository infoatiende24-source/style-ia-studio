'use client';

import { motion } from 'framer-motion';
import {
  Eye,
  ShieldCheck,
  Compass,
  MessageSquare,
  CalendarCheck,
  Cpu,
} from 'lucide-react';

const benefits = [
  {
    icon: Eye,
    title: 'Visualiza tu cambio antes de hacerlo',
    description:
      'No más sorpresas desagradables. Con nuestro probador virtual, puedes ver exactamente cómo te quedará cada estilo antes de comprometerte a un cambio real.',
  },
  {
    icon: ShieldCheck,
    title: 'Reduce errores y arrepentimientos',
    description:
      'Cada año, miles de personas se arrepienten de su cambio de look. Con Style IA Studio, tomas decisiones informadas basadas en una visualización conceptual que te ayuda a decidir.',
  },
  {
    icon: Compass,
    title: 'Descubre nuevos estilos',
    description:
      'Explora colores, cortes y Looks que quizás nunca habrías considerado. Nuestra IA te sugiere opciones personalizadas según la forma de tu rostro y tu estilo personal.',
  },
  {
    icon: MessageSquare,
    title: 'Asesoramiento personalizado',
    description:
      'Recibe recomendaciones de estilo de nuestra asesora de imagen virtual, adaptadas a tu rostro, tono de piel y preferencias. Como tener a un estilista personal en tu bolsillo.',
  },
  {
    icon: CalendarCheck,
    title: 'Reserva directa por WhatsApp',
    description:
      'Una vez encontrado tu look ideal, reserva tu cita directamente por WhatsApp con un solo clic. Sin formularios complicados, sin llamadas interminables.',
  },
  {
    icon: Cpu,
    title: 'Tecnología aplicada a la belleza',
    description:
      'Combinamos tecnología de visualización con experiencia profesional para ofrecerte la mejor orientación. La tecnología al servicio de tu mejor versión.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="py-20 sm:py-32 bg-white relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(200,170,120,0.04),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(200,170,120,0.04),transparent_50%)]" />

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
            <span className="text-shine">Cambia de imagen con total confianza</span>
          </h2>
          <p className="mt-6 text-lg text-warm-gray leading-relaxed">
            Toda la información y herramientas que necesitas para tomar la
            mejor decisión sobre tu próximo cambio de look.
          </p>
        </motion.div>

        {/* Benefits grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              className="group p-6 sm:p-8 rounded-2xl bg-white border border-beige/50 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/15 transition-colors duration-300">
                <benefit.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-lg font-semibold text-charcoal mb-3">
                {benefit.title}
              </h3>
              <p className="text-warm-gray leading-relaxed text-[15px]">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
