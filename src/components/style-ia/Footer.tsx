'use client';

import { Sparkles, Phone, MapPin, Clock } from 'lucide-react';

/**
 * openWhatsApp()
 * Opens WhatsApp contact.
 * TODO: Replace with real WhatsApp number
 */
function openWhatsApp() {
  const phone = '34600000000';
  window.open(`https://wa.me/${phone}`, '_blank');
}

const footerLinks = {
  legal: [
    { label: 'Aviso Legal', href: '#' },
    { label: 'Política de Privacidad', href: '#' },
    { label: 'Política de Cookies', href: '#' },
  ],
  services: [
    { label: 'Corte Mujer', href: '#services' },
    { label: 'Corte Hombre', href: '#services' },
    { label: 'Coloración', href: '#services' },
    { label: 'Balayage', href: '#services' },
    { label: 'Asesoría IA', href: '#try-on' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-gold" />
              </div>
              <span className="font-display text-xl font-semibold text-white">
                Style IA Studio
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Tecnología de inteligencia artificial aplicada a la belleza.
              Descubre tu nuevo look antes de pasar por la peluquería.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={openWhatsApp}
                  className="flex items-center gap-2 text-sm text-white/50 hover:text-gold transition-colors duration-200"
                >
                  <Phone className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.open('https://instagram.com', '_blank')
                  }
                  className="flex items-center gap-2 text-sm text-white/50 hover:text-gold transition-colors duration-200"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  <span>Instagram</span>
                </button>
              </li>
              <li>
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <MapPin className="w-4 h-4" />
                  <span>Calle Principal 42, Madrid</span>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <Clock className="w-4 h-4" />
                  <span>Lun - Sáb: 9:00 - 20:00</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Servicios
            </h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            {currentYear} Style IA Studio. Todos los derechos reservados.
          </p>
          <p className="text-sm text-white/30">
            Tecnología IA al servicio de tu belleza
          </p>
        </div>
      </div>
    </footer>
  );
}
