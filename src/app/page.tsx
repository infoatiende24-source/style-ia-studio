'use client';

import Navbar from '@/components/style-ia/Navbar';
import HeroSection from '@/components/style-ia/HeroSection';
import AITryOnSection from '@/components/style-ia/AITryOnSection';
import BenefitsSection from '@/components/style-ia/BenefitsSection';
import ServicesSection from '@/components/style-ia/ServicesSection';
import HowItWorksSection from '@/components/style-ia/HowItWorksSection';
import WhyChooseUsSection from '@/components/style-ia/WhyChooseUsSection';
import TestimonialsSection from '@/components/style-ia/TestimonialsSection';
import FinalCTA from '@/components/style-ia/FinalCTA';
import Footer from '@/components/style-ia/Footer';
import WhatsAppWidget from '@/components/style-ia/WhatsAppWidget';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-body">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AITryOnSection />
        <BenefitsSection />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
