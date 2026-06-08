'use client';

import { motion } from 'framer-motion';
import { Sparkles, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FinalCTA() {
  const scrollToTryOn = () => {
    const el = document.querySelector('#try-on');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /**
   * openWhatsApp()
   * Opens WhatsApp with a pre-filled message for booking.
   * TODO: Replace phone number with actual salon number
   */
  const openWhatsApp = () => {
    const phone = '34600000000';
    const message = encodeURIComponent(
      'Hola, quiero reservar una cita en Style IA Studio.'
    );
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/hero-woman.png"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-charcoal/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/90" />
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-10 left-10 w-2 h-2 rounded-full bg-gold/40"
        animate={{ y: [-10, 10, -10], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-3 h-3 rounded-full bg-gold/30"
        animate={{ y: [10, -10, 10], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/2 right-1/3 w-1.5 h-1.5 rounded-full bg-gold/25"
        animate={{ x: [-10, 10, -10], opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{
              type: 'spring',
              damping: 15,
              stiffness: 200,
              delay: 0.2,
            }}
            className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-8"
          >
            <Sparkles className="w-10 h-10 text-gold" />
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="text-shine-light">Tu próximo look empieza aquí</span>
          </h2>

          <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-xl mx-auto leading-relaxed">
            No esperes más. Descubre cómo te quedaría con un nuevo estilo y
            reserva tu cita hoy mismo.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={scrollToTryOn}
              size="lg"
              className="bg-gold hover:bg-gold/90 text-white rounded-full px-8 py-6 text-base font-semibold shadow-xl shadow-gold/25 hover:shadow-gold/40 transition-all duration-300 hover:scale-105 active:scale-[0.98] animate-pulse-gold"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Probar mi nuevo look
            </Button>
            <Button
              onClick={openWhatsApp}
              size="lg"
              variant="outline"
              className="rounded-full px-8 py-6 text-base font-semibold border-white/30 text-white hover:bg-white/10 hover:text-white transition-all duration-300 backdrop-blur-sm"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Reservar por WhatsApp
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
