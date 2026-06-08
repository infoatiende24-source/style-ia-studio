'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Antes',
  afterLabel = 'Después',
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  // Lazy initializer runs only on client, avoids effect-based setState
  const [isTouchDevice] = useState(() => {
    if (typeof window !== 'undefined') {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }
    return false;
  });

  // Measure container width after mount
  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      updatePosition(e.clientX);
    },
    [isDragging, updatePosition]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      updatePosition(e.touches[0].clientX);
    },
    [updatePosition]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Global mouseup listener for drag outside container
  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, []);

  // Auto-animate on mount: slide from 0% to 50%
  const [hasAnimated, setHasAnimated] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setHasAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
      className="relative w-full max-w-[280px] sm:max-w-sm md:max-w-md mx-auto"
    >
      {/* Outer glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold/20 via-gold/5 to-transparent blur-2xl pointer-events-none" />

      {/* Main container */}
      <div
        ref={containerRef}
        className={`relative rounded-2xl overflow-hidden shadow-2xl shadow-charcoal/20 select-none ${
          isDragging || isTouchDevice ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ aspectRatio: '3/4' }}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
      >
        {/* After image (bottom layer - full width) */}
        <img
          src={afterSrc}
          alt="Después - Nuevo look con balayage"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Before image (top layer - clipped by slider) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${hasAnimated ? sliderPosition : 0}%` }}
        >
          <img
            src={beforeSrc}
            alt="Antes - Antes del cambio de look"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              width: containerWidth > 0 ? `${containerWidth}px` : '100%',
              maxWidth: 'none',
            }}
            draggable={false}
          />
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-[3px] z-10 pointer-events-none"
          style={{
            left: `${hasAnimated ? sliderPosition : 0}%`,
            transform: 'translateX(-50%)',
          }}
        >
          {/* Gradient line */}
          <div className="w-full h-full bg-white/90 shadow-[0_0_8px_rgba(0,0,0,0.3)]" />

          {/* Handle */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-white shadow-xl shadow-black/20 flex items-center justify-center"
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          >
            <div className="flex items-center gap-0.5">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-charcoal/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-charcoal/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Labels */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute top-4 left-4 z-10 pointer-events-none"
        >
          <div className="px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-charcoal/70 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold tracking-wider uppercase">
            {beforeLabel}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute top-4 right-4 z-10 pointer-events-none"
        >
          <div className="px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-gold/90 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold tracking-wider uppercase">
            {afterLabel}
          </div>
        </motion.div>

        {/* Bottom hint */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
        >
          <div className="px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white/70 text-[10px] sm:text-xs font-medium">
            Desliza para comparar
          </div>
        </motion.div>
      </div>

      {/* Transformation badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="flex items-center justify-center gap-2 mt-6"
      >
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
        <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gold/10 border border-gold/20">
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span className="text-xs sm:text-sm font-semibold text-charcoal">
            Balayage + Corte Bob
          </span>
        </div>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
      </motion.div>
    </motion.div>
  );
}
