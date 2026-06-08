'use client';

import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, ChevronDown, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BeforeAfterSlider from './BeforeAfterSlider';

/**
 * openWhatsApp()
 * Opens WhatsApp with a pre-filled message.
 * TODO: Replace the phone number with the actual salon's WhatsApp number
 */
function openWhatsApp() {
  const phone = '34600000000'; // Replace with real WhatsApp number
  const message = encodeURIComponent(
    'Hola, quiero reservar una cita en Style IA Studio.'
  );
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

export default function HeroSection() {
  const scrollToTryOn = () => {
    const el = document.querySelector('#try-on');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-cream"
    >
      {/* Light background with subtle texture */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-beige-light" />
      {/* Soft radial accents */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-gold/[0.06] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-gold/[0.04] blur-[100px] pointer-events-none" />
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, #1a1a1a 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }} />

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 right-10 w-2 h-2 rounded-full bg-gold/50"
        animate={{ y: [-10, 10, -10], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-40 right-32 w-1.5 h-1.5 rounded-full bg-gold/30"
        animate={{ y: [10, -10, 10], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-40 right-20 w-3 h-3 rounded-full bg-gold/25"
        animate={{ y: [-15, 15, -15], opacity: [0.15, 0.45, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      />
      <motion.div
        className="absolute top-1/3 left-10 w-1.5 h-1.5 rounded-full bg-gold/20"
        animate={{ y: [8, -8, 8], opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 7, repeat: Infinity, delay: 0.5 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-gold/20 shadow-sm shadow-gold/5 mb-8"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-charcoal/80">
                Nuevo sistema de asesoría visual con IA
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight"
            >
              <span className="text-shine">
                Reduce el miedo al cambio: descubre tu nuevo look antes de decidir
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-6 text-lg sm:text-xl text-warm-gray max-w-lg leading-relaxed"
            >
              Prueba colores, cortes y estilos sin compromiso. Visualiza el resultado, elige con confianza y reserva tu cita con total seguridad.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button
                onClick={scrollToTryOn}
                size="lg"
                className="bg-gold hover:bg-gold/90 text-white rounded-full px-8 py-6 text-base font-semibold shadow-xl shadow-gold/25 hover:shadow-gold/40 transition-all duration-300 hover:scale-105 active:scale-[0.98] animate-pulse-gold"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Quiero mi asesoría personalizada
              </Button>
              <Button
                onClick={openWhatsApp}
                variant="outline"
                size="lg"
                className="rounded-full px-8 py-6 text-base font-semibold border-charcoal/15 text-charcoal hover:bg-charcoal/5 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Reservar por WhatsApp
              </Button>
            </motion.div>

            {/* Benefit pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg"
            >
              {[
                'Reduce el miedo al cambio',
                'Descubre tu nuevo look antes de decidir',
                'Reserva con más confianza',
              ].map((pill) => (
                <div
                  key={pill}
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-gold/10 border border-gold/20 text-sm text-charcoal/80"
                >
                  <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                  <span>{pill}</span>
                </div>
              ))}
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-8 flex items-center gap-6 text-warm-gray text-sm"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white bg-beige-light flex items-center justify-center text-xs text-charcoal/60 font-medium shadow-sm"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-warm-gray">+500 cambios de look simulados</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-gold fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-1 text-charcoal/70">+95% satisfacción</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Before/After Interactive Demo */}
          <div className="flex justify-center lg:justify-end">
            <BeforeAfterSlider
              beforeSrc="/before-demo.png"
              afterSrc="/after-demo.png"
              beforeLabel="Antes"
              afterLabel="Después"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <button
          onClick={scrollToTryOn}
          className="flex flex-col items-center gap-2 text-charcoal/30 hover:text-charcoal/60 transition-colors duration-300"
          aria-label="Scroll down"
        >
          <span className="text-xs tracking-widest uppercase">Explorar</span>
          <ChevronDown className="w-5 h-5" />
        </button>
      </motion.div>
    </section>
  );
}
