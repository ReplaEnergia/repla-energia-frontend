import { lazy, Suspense, useCallback, useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SectionDivider from "@/components/SectionDivider";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTopButton from "@/components/BackToTopButton";
import LoadingScreen from "@/components/LoadingScreen";

// Tudo abaixo da dobra é carregado sob demanda: o JS inicial fica menor
// e a página responde mais rápido no celular (TBT / INP)
const WhyUsSection = lazy(() => import("@/components/WhyUsSection"));
const ServicesSection = lazy(() => import("@/components/ServicesSection"));
const WorksGallerySection = lazy(() => import("@/components/WorksGallerySection"));
const ReviewsSection = lazy(() => import("@/components/ReviewsSection"));
const EmergencySection = lazy(() => import("@/components/EmergencySection"));
const QuoteSection = lazy(() => import("@/components/QuoteSection"));
const ReferralProgramSection = lazy(() => import("@/components/ReferralProgramSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const Footer = lazy(() => import("@/components/Footer"));
const FeedbackSection = lazy(() => import("@/components/FeedbackSection"));

// Color tokens – must match section backgrounds exactly
const DARK = "hsl(225, 63%, 12%)";
const LIGHT = "hsl(0, 0%, 100%)";

// Só exibe o loading na primeira visita da sessão
const shouldShowLoading = () => !sessionStorage.getItem("repla-loaded");

const Index = () => {
  const [loading, setLoading] = useState(shouldShowLoading);

  const handleLoadingComplete = useCallback(() => {
    sessionStorage.setItem("repla-loaded", "1");
    setLoading(false);
  }, []);

  // A página é renderizada por baixo da tela de loading: assim o conteúdo
  // (e o LCP) já está pronto quando o loading some, em vez de só começar depois
  return (
    <div className="min-h-screen scroll-smooth">
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <Header />
      <main>
        {/* 1. Hero (escuro) */}
        <HeroSection />

        {/* ▼ escuro → claro  (entalhe esquerda) */}
        <SectionDivider fromColor={DARK} toColor={LIGHT} variant="diagonal" />

        <Suspense fallback={null}>

        {/* 2. Por quê nós (claro) */}
        <WhyUsSection />

        {/* 3. Serviços (claro) */}
        <ServicesSection />

        {/* 4. Portfólio (claro) */}
        <WorksGallerySection />

        {/* ▼ claro → escuro  (entalhe direita) */}
        <SectionDivider fromColor={LIGHT} toColor={DARK} variant="diagonal" flip />

        {/* 5. Avaliações (escuro) */}
        <ReviewsSection />

        {/* ▼ escuro → claro  (entalhe esquerda) */}
        <SectionDivider fromColor={DARK} toColor={LIGHT} variant="diagonal" />

        {/* 6. Emergência (claro) */}
        <EmergencySection />

        {/* 7. Orçamento (claro) */}
        <QuoteSection />

        {/* ▼ claro → escuro  (entalhe direita) */}
        <SectionDivider fromColor={LIGHT} toColor={DARK} variant="diagonal" flip />

        {/* 8. Indicação (escuro) */}
        <ReferralProgramSection />

        {/* 9. CTA (escuro) */}
        <CTASection />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        <FeedbackSection />
      </Suspense>
      <WhatsAppButton />
      <BackToTopButton />
    </div>
  );
};

export default Index;
