'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Probador IA', href: '#try-on' },
  { label: 'Beneficios', href: '#benefits' },
  { label: 'Servicios', href: '#services' },
  { label: 'Funciona', href: '#how-it-works' },
  { label: 'Opiniones', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-black/[0.03] border-b border-beige'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo('#hero')}
              className="flex items-center gap-2 group"
            >
              <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300 ${
                scrolled ? 'bg-charcoal' : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <Sparkles className="w-5 h-5 text-gold" />
              </div>
              <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-shine-brand">
                Style IA Studio
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 hover:bg-white/10 ${
                    scrolled
                      ? 'text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => scrollTo('#try-on')}
                className="ml-3 bg-gold hover:bg-gold/90 text-white rounded-full px-6 text-sm font-semibold shadow-lg shadow-gold/20 hover:shadow-gold/30 transition-all duration-300"
              >
                Probar mi look
              </Button>
            </nav>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-full transition-colors duration-300 ${
                scrolled ? 'text-charcoal hover:bg-charcoal/5' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl p-6 pt-24"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => scrollTo(link.href)}
                    className="text-left px-4 py-3 text-lg font-medium text-charcoal/80 hover:text-charcoal hover:bg-beige-light rounded-xl transition-all duration-200"
                  >
                    {link.label}
                  </motion.button>
                ))}
                <Button
                  onClick={() => scrollTo('#try-on')}
                  className="mt-4 bg-gold hover:bg-gold/90 text-white rounded-full px-6 py-6 text-base font-semibold shadow-lg shadow-gold/20"
                >
                  Probar mi look
                </Button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
