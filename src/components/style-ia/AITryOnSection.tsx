'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  Camera,
  Sparkles,
  Loader2,
  Check,
  Palette,
  Scissors,
  Wand2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import LeadCaptureDialog from './LeadCaptureDialog';

/* ──────────────────────────────────────────────
   Style options for the virtual try-on
   ────────────────────────────────────────────── */
const colorStyles = [
  { id: 'rubio', label: 'Rubio', emoji: '🟡' },
  { id: 'morena', label: 'Morena', emoji: '🟤' },
  { id: 'pelirroja', label: 'Pelirroja', emoji: '🔴' },
  { id: 'balayage', label: 'Balayage', emoji: '✨' },
  { id: 'mechas', label: 'Mechas', emoji: '🌟' },
];

const cutStyles = [
  { id: 'flequillo', label: 'Flequillo', emoji: '✂️' },
  { id: 'bob', label: 'Corte Bob', emoji: '💇‍♀️' },
  { id: 'media-melena', label: 'Media Melena', emoji: '🌿' },
  { id: 'pixie', label: 'Pixie', emoji: '💜' },
  { id: 'largo', label: 'Largo', emoji: '🌊' },
];

const lookStyles = [
  { id: 'moderno', label: 'Moderno', emoji: '🔥' },
  { id: 'elegante', label: 'Elegante', emoji: '💎' },
  { id: 'atrevido', label: 'Atrevido', emoji: '⚡' },
];

export default function AITryOnSection() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedCut, setSelectedCut] = useState<string | null>(null);
  const [selectedLook, setSelectedLook] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const selectedStyleLabel = [
    colorStyles.find((c) => c.id === selectedColor)?.label,
    cutStyles.find((c) => c.id === selectedCut)?.label,
    lookStyles.find((l) => l.id === selectedLook)?.label,
  ]
    .filter(Boolean)
    .join(' + ');

  /**
   * uploadPhoto()
   * Handles photo upload from file system or camera.
   * TODO: Connect to image processing pipeline (Sharp, etc.)
   */
  const handlePhotoUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        setPhoto(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    },
    []
  );

  /**
   * generateLook()
   * DEMO ONLY - Simulates AI processing.
   * TODO: Replace with real AI API call
   *   - OpenAI Images API (DALL-E / gpt-image-1)
   *   - Replicate (controlnet, IP-Adapter)
   *   - Hugging Face (virtual try-on models)
   *   - Fal.ai (hair style transfer)
   *   - Perfect Corp (professional hair try-on)
   *
   * Example with Replicate:
   *   const response = await fetch('https://api.replicate.com/v1/predictions', { ... })
   *
   * Example with Fal.ai:
   *   const result = await fal.subscribe("fal-ai/...", { input: { image_url, style } })
   */
  const handleGenerateLook = useCallback(async () => {
    if (!photo || !selectedColor) return;

    setIsProcessing(true);
    setProcessingStep(0);

    // Simulate AI processing steps with elegant timing
    const steps = [
      'Analizando tu fotografía...',
      'Identificando tu tipo de rostro...',
      'Generando vista previa del estilo...',
      'Ajustando la propuesta visual...',
      'Finalizando tu vista previa...',
    ];

    for (let i = 0; i < steps.length; i++) {
      setProcessingStep(i);
      await new Promise((resolve) => setTimeout(resolve, 800));
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsProcessing(false);

    // Show lead capture BEFORE showing result
    setShowLeadCapture(true);
  }, [photo, selectedColor]);

  const handleLeadSubmitted = () => {
    setShowLeadCapture(false);
    setShowResult(true);
  };

  const handleReset = () => {
    setPhoto(null);
    setSelectedColor(null);
    setSelectedCut(null);
    setSelectedLook(null);
    setShowResult(false);
    setIsProcessing(false);
    setProcessingStep(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  return (
    <section
      id="try-on"
      className="relative py-20 sm:py-32 bg-gradient-to-b from-cream to-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gold/5 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gold/5 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6">
            <Wand2 className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-gold">
              Demostración Interactiva
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-shine">Visualiza distintos estilos sobre tu fotografía</span>
          </h2>
          <p className="mt-6 text-lg text-warm-gray leading-relaxed">
            Explora colores, cortes y estilos de forma interactiva. Obtén una vista previa conceptual de tu próximo cambio de look.
          </p>
        </motion.div>

        {/* Main try-on interface */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-xl shadow-black/[0.04] border border-beige/50 overflow-hidden">
            {/* Upload area */}
            <AnimatePresence mode="wait">
              {!photo && !showResult && (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-8 sm:p-12"
                >
                  <div className="border-2 border-dashed border-beige rounded-2xl p-8 sm:p-16 text-center hover:border-gold/50 transition-colors duration-300 group">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                        <Camera className="w-10 h-10 text-gold" />
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-charcoal">
                          Sube tu fotografía
                        </p>
                        <p className="text-sm text-warm-gray mt-2">
                          Sube una foto de frente con buena iluminación para
                          mejores resultados
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 mt-2">
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-charcoal hover:bg-charcoal/90 text-white rounded-full px-6"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Subir imagen
                        </Button>
                        <Button
                          onClick={() => cameraInputRef.current?.click()}
                          variant="outline"
                          className="rounded-full px-6 border-charcoal/20 text-charcoal hover:bg-charcoal/5"
                        >
                          <Camera className="w-4 h-4 mr-2" />
                          Usar cámara
                        </Button>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePhotoUpload}
                        aria-label="Upload photo from files"
                      />
                      <input
                        ref={cameraInputRef}
                        type="file"
                        accept="image/*"
                        capture="environment"
                        className="hidden"
                        onChange={handlePhotoUpload}
                        aria-label="Take photo with camera"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Style selector */}
              {photo && !showResult && (
                <motion.div
                  key="selector"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-6 sm:p-8"
                >
                  {/* Photo preview */}
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-1/2">
                      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-beige-light">
                        <AnimatePresence mode="wait">
                          {isProcessing ? (
                            <motion.div
                              key="processing"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal/90"
                            >
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                                className="mb-6"
                              >
                                <Loader2 className="w-12 h-12 text-gold" />
                              </motion.div>
                              <p className="text-white font-medium text-lg">
                                {[
                                  'Analizando tu fotografía...',
                                  'Identificando tu tipo de rostro...',
                                  'Generando vista previa del estilo...',
                                  'Ajustando la propuesta visual...',
                                  'Finalizando tu vista previa...',
                                ][processingStep]}
                              </p>
                              <div className="flex gap-1.5 mt-4">
                                {[0, 1, 2, 3, 4].map((i) => (
                                  <motion.div
                                    key={i}
                                    className="w-2 h-2 rounded-full"
                                    animate={{
                                      backgroundColor:
                                        i <= processingStep
                                          ? '#C4A87C'
                                          : 'rgba(255,255,255,0.2)',
                                      scale:
                                        i === processingStep ? 1.3 : 1,
                                    }}
                                    transition={{ duration: 0.3 }}
                                  />
                                ))}
                              </div>
                            </motion.div>
                          ) : (
                            <motion.img
                              key="photo"
                              initial={{ opacity: 0, scale: 1.05 }}
                              animate={{ opacity: 1, scale: 1 }}
                              src={photo}
                              alt="Tu fotografía"
                              className="w-full h-full object-cover"
                            />
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="lg:w-1/2 flex flex-col gap-6">
                      {/* Color selection */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Palette className="w-5 h-5 text-gold" />
                          <h3 className="font-semibold text-charcoal">
                            Color
                          </h3>
                          <span className="text-xs text-warm-gray">
                            (obligatorio)
                          </span>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                          {colorStyles.map((style) => (
                            <motion.button
                              key={style.id}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setSelectedColor(style.id)}
                              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-200 ${
                                selectedColor === style.id
                                  ? 'border-gold bg-gold/10 shadow-md shadow-gold/10'
                                  : 'border-beige hover:border-gold/50 bg-white'
                              }`}
                            >
                              <span className="text-2xl">{style.emoji}</span>
                              <span className="text-xs font-medium text-charcoal">
                                {style.label}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* Cut selection */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Scissors className="w-5 h-5 text-gold" />
                          <h3 className="font-semibold text-charcoal">Corte</h3>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                          {cutStyles.map((style) => (
                            <motion.button
                              key={style.id}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setSelectedCut(style.id)}
                              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-200 ${
                                selectedCut === style.id
                                  ? 'border-gold bg-gold/10 shadow-md shadow-gold/10'
                                  : 'border-beige hover:border-gold/50 bg-white'
                              }`}
                            >
                              <span className="text-2xl">{style.emoji}</span>
                              <span className="text-xs font-medium text-charcoal">
                                {style.label}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* Look selection */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkles className="w-5 h-5 text-gold" />
                          <h3 className="font-semibold text-charcoal">
                            Estilo
                          </h3>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {lookStyles.map((style) => (
                            <motion.button
                              key={style.id}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setSelectedLook(style.id)}
                              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-200 ${
                                selectedLook === style.id
                                  ? 'border-gold bg-gold/10 shadow-md shadow-gold/10'
                                  : 'border-beige hover:border-gold/50 bg-white'
                              }`}
                            >
                              <span className="text-2xl">{style.emoji}</span>
                              <span className="text-xs font-medium text-charcoal">
                                {style.label}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-3 mt-auto pt-4">
                        <Button
                          onClick={handleGenerateLook}
                          disabled={!selectedColor || isProcessing}
                          className="w-full bg-gold hover:bg-gold/90 text-white rounded-full py-6 text-base font-semibold shadow-lg shadow-gold/20 hover:shadow-gold/30 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          {isProcessing ? (
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          ) : (
                            <Sparkles className="w-5 h-5 mr-2" />
                          )}
                          {isProcessing
                            ? 'Procesando...'
                            : 'Generar vista previa'}
                        </Button>
                        <Button
                          onClick={handleReset}
                          variant="ghost"
                          className="text-warm-gray hover:text-charcoal"
                        >
                          Cambiar fotografía
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Result view */}
              {showResult && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 sm:p-8"
                >
                  <div className="text-center mb-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: 'spring',
                        damping: 15,
                        stiffness: 200,
                        delay: 0.2,
                      }}
                      className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4"
                    >
                      <Check className="w-8 h-8 text-gold" />
                    </motion.div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold">
                      <span className="text-shine">Tu vista previa está lista</span>
                    </h3>
                    <p className="text-warm-gray mt-2 max-w-md mx-auto">
                      Nuestro equipo revisará tu solicitud y te contactará por WhatsApp con una propuesta personalizada.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 max-w-2xl mx-auto">
                    {/* Before */}
                    <div className="flex-1">
                      <p className="text-xs uppercase tracking-widest text-warm-gray text-center mb-2">
                        Antes
                      </p>
                      <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-beige-light">
                        <img
                          src={photo!}
                          alt="Antes"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    {/* Arrow */}
                    <div className="flex items-center justify-center">
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center"
                      >
                        <Sparkles className="w-5 h-5 text-gold" />
                      </motion.div>
                    </div>
                    {/* After placeholder */}
                    <div className="flex-1">
                      <p className="text-xs uppercase tracking-widest text-gold text-center mb-2">
                        {selectedStyleLabel || 'Nuevo Look'}
                      </p>
                      <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-gold/10 to-beige-light flex items-center justify-center relative">
                        <div className="absolute inset-0 animate-shimmer" />
                        <div className="relative text-center p-6">
                          <Sparkles className="w-12 h-12 text-gold mx-auto mb-3" />
                          <p className="font-semibold text-charcoal text-sm">
                            Propuesta IA
                          </p>
                          <p className="text-xs text-warm-gray mt-1">
                            {selectedStyleLabel || 'Nuevo estilo'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 mt-8 max-w-md mx-auto">
                    <Button
                      onClick={handleReset}
                      className="flex-1 bg-charcoal hover:bg-charcoal/90 text-white rounded-full"
                    >
                      Probar otro look
                    </Button>
                    <Button
                      onClick={() => {
                        const phone = '34600000000';
                        const msg = encodeURIComponent(
                          `Hola, acabo de probar el probador virtual IA y me gustaría reservar una cita para: ${selectedStyleLabel}`
                        );
                        window.open(
                          `https://wa.me/${phone}?text=${msg}`,
                          '_blank'
                        );
                      }}
                      variant="outline"
                      className="flex-1 rounded-full border-charcoal/20 text-charcoal hover:bg-charcoal/5"
                    >
                      Reservar cita
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Demo disclaimer */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-warm-gray/60 mt-8 max-w-xl mx-auto"
      >
        Versión demostrativa preparada para futura integración con inteligencia artificial. Las vistas previas son conceptuales e ilustrativas.
      </motion.p>

      {/* Lead Capture Dialog */}
      <LeadCaptureDialog
        open={showLeadCapture}
        onOpenChange={setShowLeadCapture}
        onSubmit={handleLeadSubmitted}
        selectedStyle={selectedStyleLabel || ''}
      />
    </section>
  );
}
