'use client';

import { motion } from 'framer-motion';
import {
  Scissors,
  User,
  Palette,
  Sparkles,
  Droplets,
  Heart,
  Wind,
  Star,
  Brain,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Scissors,
    title: 'Corte Mujer',
    price: 'Desde 25€',
    description: 'Cortes modernos y personalizados que realzan tu belleza natural.',
  },
  {
    icon: User,
    title: 'Corte Hombre',
    price: 'Desde 20€',
    description: 'Estilos clásicos y tendencias actuales para hombre.',
  },
  {
    icon: Palette,
    title: 'Coloración',
    price: 'Desde 45€',
    description: 'Color completo con las mejores marcas del mercado.',
  },
  {
    icon: Sparkles,
    title: 'Balayage',
    price: 'Desde 60€',
    description: 'Degradado natural que ilumina tu rostro con efecto sol.',
  },
  {
    icon: Star,
    title: 'Mechas',
    price: 'Desde 50€',
    description: 'Mechas de precisión para un look lleno de luz y movimiento.',
  },
  {
    icon: Droplets,
    title: 'Tratamientos',
    price: 'Desde 40€',
    description: 'Nutrición profunda, hidratación y reparación capilar.',
  },
  {
    icon: Wind,
    title: 'Alisados',
    price: 'Desde 80€',
    description: 'Alisado definitivo o semipermanente con results duraderos.',
  },
  {
    icon: Heart,
    title: 'Peinados',
    price: 'Desde 35€',
    description: 'Recogidos, trenzas y peinados para eventos especiales.',
  },
  {
    icon: Brain,
    title: 'Asesoría IA',
    price: 'Gratis',
    description: 'Prueba tu look con IA y recibe asesoramiento personalizado.',
  },
];

/**
 * openWhatsApp()
 * Opens WhatsApp with a pre-filled message for a specific service.
 * TODO: Replace phone number and customize messages per service
 */
function openWhatsApp(serviceName: string) {
  const phone = '34600000000'; // Replace with real WhatsApp number
  const message = encodeURIComponent(
    `Hola, me interesa el servicio de ${serviceName}. ¿Podría darme más información y reservar una cita?`
  );
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 sm:py-32 bg-gradient-to-b from-white to-cream relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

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
            <span className="text-shine">Nuestros servicios</span>
          </h2>
          <p className="mt-6 text-lg text-warm-gray leading-relaxed">
            Servicios profesionales de peluquería y estética. Consulta
            disponibilidad y precios actualizados por WhatsApp.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group bg-white rounded-2xl border border-beige/50 p-6 sm:p-7 hover:shadow-xl hover:shadow-gold/5 hover:border-gold/20 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-charcoal flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors duration-300">
                  <service.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-charcoal text-base mb-1">
                    {service.title}
                  </h3>
                  {service.price && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold/10 text-gold text-xs font-semibold">
                      {service.price}
                    </span>
                  )}
                  <p className="text-warm-gray text-sm leading-relaxed mt-2">
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-beige/50">
                <Button
                  onClick={() => openWhatsApp(service.title)}
                  variant="ghost"
                  className="w-full text-sm font-medium text-charcoal/70 hover:text-charcoal hover:bg-beige-light rounded-full -ml-2 justify-start"
                >
                  <MessageCircle className="w-4 h-4 mr-2 text-gold" />
                  Consultar por WhatsApp
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Price note */}
        <p className="text-center text-sm text-warm-gray/70 mt-8">
          Todos los precios son orientativos. Consulta tarifa actualizada por
          WhatsApp.
        </p>
      </div>
    </section>
  );
}
