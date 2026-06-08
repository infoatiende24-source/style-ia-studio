'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LeadCaptureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: () => void;
  selectedStyle: string;
}

/**
 * sendLead()
 * Sends lead data to the API for CRM storage.
 * TODO: Connect to real CRM (HubSpot, Salesforce, Zoho, Pipedrive, etc.)
 */
async function sendLead(data: {
  name: string;
  whatsapp: string;
  email: string;
  selectedStyle: string;
  desiredChange: string;
}) {
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to submit lead');
    }

    return await response.json();
  } catch (error) {
    console.error('Error submitting lead:', error);
    throw error;
  }
}

export default function LeadCaptureDialog({
  open,
  onOpenChange,
  onSubmit,
  selectedStyle,
}: LeadCaptureDialogProps) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [desiredChange, setDesiredChange] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim()) {
      setError('Nombre y WhatsApp son obligatorios');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      await sendLead({
        name: name.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        selectedStyle,
        desiredChange: desiredChange.trim(),
      });

      setIsSuccess(true);
      // Auto-close after success message
      setTimeout(() => {
        setIsSuccess(false);
        setName('');
        setWhatsapp('');
        setEmail('');
        setDesiredChange('');
        onSubmit();
      }, 2000);
    } catch {
      setError('Hubo un error. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-white border-beige/50 rounded-2xl p-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  damping: 15,
                  stiffness: 200,
                }}
                className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-gold" />
              </motion.div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                <span className="text-shine">Perfecto</span>
              </h3>
              <p className="text-warm-gray mt-3">
                Tu propuesta personalizada está siendo preparada por nuestra
                asesora de imagen IA.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-br from-charcoal to-charcoal/90 p-6 sm:p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-7 h-7 text-gold" />
                </div>
                <DialogHeader>
                  <DialogTitle className="font-display text-xl sm:text-2xl font-bold">
                    <span className="text-shine-light">Recibe asesoría personalizada</span>
                  </DialogTitle>
                  <DialogDescription className="text-white/60 mt-2 text-sm">
                    Déjanos tus datos y un experto en peluquería te contactará por WhatsApp con recomendaciones adaptadas a ti.
                  </DialogDescription>
                </DialogHeader>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-sm font-medium text-charcoal mb-1.5"
                  >
                    Nombre *
                  </label>
                  <Input
                    id="lead-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="rounded-xl border-beige h-12 bg-beige-light/50 focus:bg-white transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-whatsapp"
                    className="block text-sm font-medium text-charcoal mb-1.5"
                  >
                    WhatsApp *
                  </label>
                  <Input
                    id="lead-whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+34 600 000 000"
                    className="rounded-xl border-beige h-12 bg-beige-light/50 focus:bg-white transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-email"
                    className="block text-sm font-medium text-charcoal mb-1.5"
                  >
                    Email (opcional)
                  </label>
                  <Input
                    id="lead-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="rounded-xl border-beige h-12 bg-beige-light/50 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-desired-change"
                    className="block text-sm font-medium text-charcoal mb-1.5"
                  >
                    ¿Qué cambio te gustaría realizar? (opcional)
                  </label>
                  <textarea
                    id="lead-desired-change"
                    value={desiredChange}
                    onChange={(e) => setDesiredChange(e.target.value)}
                    placeholder="Describe el cambio que te gustaría: color, corte, estilo..."
                    rows={3}
                    className="w-full rounded-xl border border-beige bg-beige-light/50 focus:bg-white transition-colors px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-gold/20"
                  />
                </div>

                {selectedStyle && (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold/5 border border-gold/10">
                    <Sparkles className="w-4 h-4 text-gold shrink-0" />
                    <span className="text-sm text-warm-gray">
                      Estilo seleccionado:{' '}
                      <span className="font-semibold text-charcoal">
                        {selectedStyle}
                      </span>
                    </span>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold hover:bg-gold/90 text-white rounded-full py-5 text-base font-semibold shadow-lg shadow-gold/20 transition-all duration-300"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  ) : (
                    <Sparkles className="w-5 h-5 mr-2" />
                  )}
                  {isSubmitting
                    ? 'Enviando...'
                    : 'Quiero mi asesoría personalizada'}
                </Button>

                <p className="text-xs text-center text-warm-gray">
                  Al enviar, aceptas nuestra Política de Privacidad.
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
