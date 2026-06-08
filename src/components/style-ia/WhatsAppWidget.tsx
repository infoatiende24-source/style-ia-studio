'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send, MessageCircle, Clock, Star } from 'lucide-react';

/**
 * WhatsApp Widget
 * Premium golden floating WhatsApp button with chat interface
 * for hair salon advisory services
 */

const WHATSAPP_PHONE = '34600000000'; // TODO: Replace with real salon number
const SALON_NAME = 'Style IA Studio';

interface ChatMessage {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  timestamp: string;
}

interface AdvisoryOption {
  id: string;
  icon: string;
  label: string;
  description: string;
  message: string;
}

const advisoryOptions: AdvisoryOption[] = [
  {
    id: 'color',
    icon: '🎨',
    label: 'Coloración',
    description: 'Balayage, mechas, tintes...',
    message: 'Hola, me gustaría asesoramiento sobre coloración. ¿Podéis ayudarme?',
  },
  {
    id: 'corte',
    icon: '✂️',
    label: 'Cortes de Pelo',
    description: 'Bob, pixie, layered...',
    message: 'Hola, quiero asesoramiento para un corte de pelo. ¿Qué me recomendáis?',
  },
  {
    id: 'tratamiento',
    icon: '💎',
    label: 'Tratamientos',
    description: 'Keratina, botox capilar...',
    message: 'Hola, me interesa información sobre tratamientos capilares. ¿Cuáles me recomendáis?',
  },
  {
    id: 'precio',
    icon: '💰',
    label: 'Precios',
    description: 'Tarifas y promociones',
    message: 'Hola, me gustaría conocer los precios de vuestros servicios.',
  },
  {
    id: 'cita',
    icon: '📅',
    label: 'Reservar Cita',
    description: 'Agendar mi visita',
    message: 'Hola, quiero reservar una cita en Style IA Studio.',
  },
  {
    id: 'ia',
    icon: '🤖',
    label: 'Probador IA',
    description: 'Prueba tu nuevo look',
    message: 'Hola, quiero usar el probador de looks con IA antes de venir.',
  },
];

const followUpResponses: Record<string, string> = {
  color:
    '¡Excelente elección! 💇‍♀️ Nuestros expertos en coloración están listos para asesorarte. Trabajamos con técnicas de balayage, mechas clásicas, babylights, tintes completos y correcciones de color. Para darte la mejor recomendación, te abriremos WhatsApp donde podremos ver una foto de tu pelo actual. ¡Te esperamos!',
  corte:
    '¡Por supuesto! ✂️ En Style IA Studio analizamos la forma de tu rostro, el tipo de cabello y tu estilo de vida para recomendarte el corte perfecto. Desde un clásico bob hasta cortes más atrevidos como el pixie o shag. ¡Hablemos por WhatsApp para encontrar tu corte ideal!',
  tratamiento:
    '¡Tu pelo lo merece! 💎 Ofrecemos tratamientos de keratina brasileña, botox capilar, hidratación profunda y reconstrucción capilar. Cada tratamiento se personaliza según tu tipo de pelo. Conectemos por WhatsApp para recomendarte el mejor plan de cuidado capilar.',
  precio:
    '¡Claro! 💰 Tenemos servicios desde 25€ hasta tratamientos premium completos. Además, ahora ofrecemos un 15% de descuento en tu primera visita. Te abrimos WhatsApp para enviarte nuestra carta de servicios completa con precios detallados.',
  cita:
    '¡Perfecto! 📅 Estamos disponibles de lunes a sábado de 9:00 a 20:00. Te abriremos WhatsApp para que elijas el día y hora que mejor te venga. ¡No olvides que puedes probar tu nuevo look con nuestra IA antes de venir!',
  ia:
    '¡Genial! 🤖 Nuestro probador IA te permite visualizar cómo te quedarán diferentes estilos antes de tu cita. Simplemente sube una foto, elige el estilo que te gusta y verás el resultado al instante. ¡Desliza hacia arriba en nuestra web para probarlo ahora! También puedes pedirme ayuda por aquí.',
};

function getTimeString(): string {
  const now = new Date();
  return now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [pulse, setPulse] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node)) {
        // Don't close if clicking the floating button
        const target = e.target as HTMLElement;
        if (!target.closest('[data-wa-btn]')) {
          setIsOpen(false);
        }
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Stop pulse after a few seconds
  useEffect(() => {
    const timer = setTimeout(() => setPulse(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  // Welcome message on first open
  const handleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen && messages.length === 0) {
      setShowOptions(false);
      setIsTyping(true);
      setTimeout(() => {
        setMessages([
          {
            id: 1,
            text: `¡Hola! 👋 Bienvenido/a a ${SALON_NAME}. Soy tu asistente virtual de peluquería. ¿En qué puedo ayudarte hoy?`,
            sender: 'bot',
            timestamp: getTimeString(),
          },
        ]);
        setIsTyping(false);
        setTimeout(() => setShowOptions(true), 400);
      }, 1200);
    }
  };

  const handleSelectOption = (option: AdvisoryOption) => {
    setShowOptions(false);
    setSelectedOption(option.id);

    // Add user message
    const userMsg: ChatMessage = {
      id: Date.now(),
      text: option.label,
      sender: 'user',
      timestamp: getTimeString(),
    };
    setMessages((prev) => [...prev, userMsg]);

    // Bot typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const botResponse: ChatMessage = {
        id: Date.now() + 1,
        text: followUpResponses[option.id] || '¡Gracias por tu interés! Te conectamos con nuestro equipo.',
        sender: 'bot',
        timestamp: getTimeString(),
      };
      setMessages((prev) => [...prev, botResponse]);

      // Show options again after delay
      setTimeout(() => {
        setShowOptions(true);
        setSelectedOption(null);
      }, 600);
    }, 1500);
  };

  const openWhatsApp = (message: string) => {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`, '_blank');
  };

  const handleContinueWhatsApp = () => {
    const lastOption = advisoryOptions.find((o) => o.id === selectedOption);
    if (lastOption) {
      openWhatsApp(lastOption.message);
    } else {
      openWhatsApp(
        `Hola, quiero asesoramiento de peluquería en ${SALON_NAME}.`
      );
    }
  };

  const handleBackToMenu = () => {
    setShowOptions(true);
    setSelectedOption(null);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        data-wa-btn
        onClick={handleOpen}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 2 }}
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Abrir chat de WhatsApp"
      >
        {/* Pulse ring */}
        <AnimatePresence>
          {pulse && (
            <motion.span
              className="absolute inset-0 rounded-full bg-green-500/30"
              animate={{ scale: [1, 1.5, 1.8], opacity: [0.4, 0.15, 0] }}
              transition={{ duration: 2, repeat: 3 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>

        {/* Glow */}
        <span className="absolute inset-0 rounded-full bg-gold/20 blur-xl group-hover:bg-gold/30 transition-colors duration-500" />

        {/* Button */}
        <span className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-gold via-gold-dark to-gold shadow-2xl shadow-gold/30 group-hover:shadow-gold/50 transition-all duration-300 group-hover:scale-110 active:scale-95">
          <img
            src="/whatsapp-dorado.png"
            alt="WhatsApp"
            className="w-9 h-9 object-contain"
            draggable={false}
          />
        </span>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={widgetRef}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden shadow-2xl shadow-charcoal/20"
            style={{
              background: 'linear-gradient(165deg, #1a1a1a 0%, #2a2520 50%, #1a1a1a 100%)',
            }}
          >
            {/* Decorative gold border glow */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-gold/30 pointer-events-none" />
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-gold/20 via-transparent to-gold/10 pointer-events-none" />

            {/* Header */}
            <div className="relative px-5 py-4 border-b border-gold/20">
              {/* Gold gradient bar at top */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold via-gold-dark to-gold flex items-center justify-center shadow-lg shadow-gold/20">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    {/* Online indicator */}
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-[#1a1a1a]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-shine-brand tracking-wide">
                      {SALON_NAME}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span className="text-xs text-green-400/80 font-medium">
                        En línea ahora
                      </span>
                    </div>
                  </div>
                </div>

                {/* Close button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors duration-200"
                  aria-label="Cerrar chat"
                >
                  <X className="w-4 h-4 text-white/60" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="relative h-[340px] overflow-y-auto px-4 py-4 space-y-3"
              style={{
                background:
                  'repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(200,170,120,0.015) 20px, rgba(200,170,120,0.015) 21px)',
              }}
            >
              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-gold/[0.03] to-transparent pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-gold/[0.03] to-transparent pointer-events-none" />

              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 text-[13px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-gold to-gold-dark text-white rounded-2xl rounded-br-md shadow-lg shadow-gold/10'
                        : 'bg-white/[0.08] text-white/90 rounded-2xl rounded-bl-md border border-white/[0.06]'
                    }`}
                  >
                    {msg.text}
                    <div
                      className={`flex items-center gap-1 mt-1 ${
                        msg.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <span
                        className={`text-[10px] ${
                          msg.sender === 'user' ? 'text-white/50' : 'text-white/30'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                      {msg.sender === 'bot' && (
                        <Clock className="w-2.5 h-2.5 text-white/20" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/[0.08] rounded-2xl rounded-bl-md px-4 py-3 border border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-gold/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gold/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gold/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Options Panel */}
            <AnimatePresence mode="wait">
              {showOptions && !selectedOption && (
                <motion.div
                  key="options"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-gold/20 px-3 py-3"
                  style={{ background: 'rgba(0,0,0,0.2)' }}
                >
                  <p className="text-[11px] text-gold/60 font-medium mb-2.5 px-1 flex items-center gap-1.5">
                    <Star className="w-3 h-3" />
                    Elige una opción de asesoramiento:
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {advisoryOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleSelectOption(option)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-gold/10 border border-white/[0.06] hover:border-gold/30 text-left transition-all duration-200 group"
                      >
                        <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                          {option.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white/90 group-hover:text-gold transition-colors duration-200 truncate">
                            {option.label}
                          </p>
                          <p className="text-[10px] text-white/40 truncate">
                            {option.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {selectedOption && (
                <motion.div
                  key="actions"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-gold/20 px-3 py-3 space-y-2"
                  style={{ background: 'rgba(0,0,0,0.2)' }}
                >
                  <button
                    onClick={handleContinueWhatsApp}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-white font-semibold text-sm shadow-lg shadow-gold/20 hover:shadow-gold/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" />
                    Continuar por WhatsApp
                  </button>
                  <button
                    onClick={handleBackToMenu}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white/90 text-sm font-medium border border-white/[0.06] transition-all duration-200"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Ver más opciones
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom gold accent line */}
            <div className="h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
