import { lazy, Suspense, useState, useEffect } from "react";
import HeroSection from "@/components/mecanica/HeroSection";

import ScrollAnimationWrapper from "@/components/ScrollAnimationWrapper";

// Lazy load components below the fold
const BonusSection = lazy(() => import("@/components/mecanica/BonusSection"));
const ContentSection = lazy(() => import("@/components/mecanica/ContentSection"));
const TestimonialsSection = lazy(() => import("@/components/mecanica/TestimonialsSection"));
const AboutSection = lazy(() => import("@/components/mecanica/AboutSection"));
const FinalCtaSection = lazy(() => import("@/components/mecanica/FinalCtaSection"));
const FaqSection = lazy(() => import("@/components/mecanica/FaqSection"));
const Footer = lazy(() => import("@/components/mecanica/Footer"));

// Lazy load extras (popups and notifications) - deferred loading
const PurchaseNotifications = lazy(() => import("@/components/PurchaseNotifications"));

// Simple loading fallback
const SectionLoader = () => (
  <div className="py-16 flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Mecanica = () => {
  useEffect(() => {
    document.title = "+100 Fichas Visuais de Diagnóstico de Falhas para Mecânicos de Manutenção Industrial";
  }, []);

  // Deferred loading state - only render extras after critical content is painted
  const [isReadyForExtras, setIsReadyForExtras] = useState(false);

  useEffect(() => {
    // Wait 2.5 seconds after mount before loading popups and notifications
    // This ensures the browser prioritizes rendering HeroSection and TopBanner first
    const timer = setTimeout(() => {
      setIsReadyForExtras(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen font-inter">
      {/* Deferred extras - only load after 2.5s to prioritize critical rendering */}
      {/* Notificações de compra desligadas nesta oferta: usam nomes inventados */}
      {false && isReadyForExtras && (
        <Suspense fallback={null}>
          <PurchaseNotifications />
        </Suspense>
      )}
      
      {/* Critical above-the-fold content - loads immediately */}
      <div className="">
        <HeroSection />
        
        <Suspense fallback={<SectionLoader />}>
          <ScrollAnimationWrapper>
            <BonusSection />
          </ScrollAnimationWrapper>
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <ScrollAnimationWrapper delay={0.1}>
            <ContentSection />
          </ScrollAnimationWrapper>
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <ScrollAnimationWrapper delay={0.1}>
            <TestimonialsSection />
          </ScrollAnimationWrapper>
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <ScrollAnimationWrapper delay={0.1}>
            <AboutSection />
          </ScrollAnimationWrapper>
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <ScrollAnimationWrapper delay={0.1}>
            <FinalCtaSection />
          </ScrollAnimationWrapper>
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <ScrollAnimationWrapper delay={0.1}>
            <FaqSection />
          </ScrollAnimationWrapper>
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
};

export default Mecanica;
