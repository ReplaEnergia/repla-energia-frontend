import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Zap, Shield, Calendar, Camera, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import WhatsAppCta from "./WhatsAppCta";

// O formulário só é baixado quando o usuário abre o modal
const QuoteFormModal = lazy(() => import("./QuoteFormModal"));

// Floating spark particles (animação em CSS: roda fora da main thread)
const Spark = ({ x, y, delay }: { x: string; y: string; delay: number }) => (
  <div
    className="absolute w-1 h-1 bg-primary rounded-full animate-spark"
    style={{ left: x, top: y, animationDelay: `${delay}s` }}
  />
);

// Animated orb (escondido no celular: blur grande animado custa caro para desenhar)
const Orb = ({
  size,
  color,
  x,
  y,
  delay = 0,
}: {
  size: string;
  color: string;
  x: string;
  y: string;
  delay?: number;
}) => (
  <div
    className="absolute hidden md:block rounded-full blur-3xl pointer-events-none animate-orb"
    style={{ width: size, height: size, background: color, left: x, top: y, animationDelay: `${delay}s` }}
  />
);

// Vídeo de fundo, só no desktop (Pexels, uso livre). No celular nada é baixado:
// a capa vem por CSS dentro de md: e o vídeo só recebe src quando a tela é >= 768px.
const HERO_VIDEO = "/hero/eletricista.mp4";

const HeroVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const load = () => {
      if (!desktop.matches || reduceMotion.matches || video.src) return;
      video.src = HERO_VIDEO;
      video.play().catch(() => {});
    };
    load();
    desktop.addEventListener("change", load);
    return () => desktop.removeEventListener("change", load);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 hidden md:block pointer-events-none">
      <div className="absolute inset-0 bg-cover bg-center md:bg-[url('/hero/eletricista-poster.jpg')]" />
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
      />
      {/* Escurecido azul da marca para o texto continuar legível */}
      <div className="absolute inset-0 bg-[hsl(225_63%_12%/0.62)]" />
      {/* Mais escuro atrás do texto (centro) e nas bordas de baixo, para emendar na próxima seção */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,hsl(225_63%_12%/0.45),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[hsl(225_63%_12%)]" />
    </div>
  );
};

const sparks = [
  { x: "10%", y: "70%" }, { x: "20%", y: "80%" }, { x: "35%", y: "75%" },
  { x: "65%", y: "72%" }, { x: "78%", y: "82%" }, { x: "88%", y: "68%" },
  { x: "50%", y: "88%" }, { x: "5%", y: "55%" }, { x: "92%", y: "60%" },
];

const featurePills = [
  { icon: Zap, text: "Serviços Completos" },
  { icon: Shield, text: "Garantia 12 Meses" },
  { icon: MapPin, text: "Centro de São Paulo" },
];

const HeroSection = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const scrollToWorks = () => {
    const element = document.getElementById("trabalhos");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="relative min-h-[100svh] md:min-h-screen flex flex-col md:flex-row md:items-center md:justify-center overflow-hidden pt-20 pb-[max(2rem,4svh)] md:pt-20 md:pb-0 bg-[hsl(225_63%_12%)]">

        <HeroVideo />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[hsl(225_63%_12%)] pointer-events-none" />

        {/* Animated orbs */}
        <Orb size="600px" color="hsl(38 92% 50% / 0.12)" x="-10%" y="10%" delay={0} />
        <Orb size="400px" color="hsl(228 68% 50% / 0.15)" x="60%" y="-5%" delay={2} />
        <Orb size="350px" color="hsl(38 92% 50% / 0.08)" x="75%" y="55%" delay={1} />

        {/* Spark Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {sparks.map((s, i) => (
            <Spark key={i} x={s.x} y={s.y} delay={i * 0.3} />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-1 flex-col md:flex-none">
          <div className="max-w-4xl w-full mx-auto text-center flex flex-1 flex-col justify-center md:block">

            {/* Animações de entrada em CSS: o Hero vem pré-renderizado no HTML e
                anima assim que pinta, sem esperar o JavaScript */}
            {/* Main headline no topo, no lugar da logo (sem fade de opacidade:
                é o elemento LCP e precisa pintar logo) */}
            {/* No celular quebra em 3 linhas para a fonte poder crescer (Michroma é larga).
                O título sobe até 28px, mas só em telas altas: em telas baixas ele entraria
                por baixo do header fixo (a subida vai a zero em 688px de altura) */}
            <h1 className="font-energy text-[clamp(1.75rem,8.4vw,2.375rem)] sm:text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-[clamp(1rem,3svh,2rem)] md:mb-6 leading-[1.2] sm:leading-snug px-2 relative top-[calc(-1*clamp(0px,50svh_-_21.5rem,1.75rem))] md:top-0 animate-hero-drop">
              Eletricista{" "}
              <span className="text-gradient-animated">24h</span>
              <br />
              <span className="text-white/90">que você pode</span>
              <br className="sm:hidden" />{" "}
              <span className="text-gradient-animated">confiar</span>
            </h1>

            {/* WhatsApp: ícone rola da direita para a esquerda revelando o botão */}
            <div className="flex justify-center mb-[clamp(0.75rem,2svh,1.25rem)] px-4">
              <WhatsAppCta delay={0.5} />
            </div>

            {/* Tempo de chegada: frase com linhas de luz âmbar nas laterais (sem pílula) */}
            <div
              className="flex w-full max-w-md self-center md:mx-auto items-center gap-3 py-1 mb-[clamp(0.75rem,2.5svh,1.5rem)] animate-hero-pop"
              style={{ animationDelay: "0.2s" }}
            >
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-primary" />
              <span className="whitespace-nowrap text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                Chegamos em até <span className="text-primary">1 hora</span> — SP
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-primary" />
            </div>

            {/* Description */}
            <p
              className="text-base md:text-lg lg:text-xl text-white/60 md:mb-8 max-w-2xl mx-auto px-2 leading-relaxed animate-hero-in"
              style={{ animationDelay: "0.45s" }}
            >
              Atendimento rápido, seguro e com preço justo em residências,
              comércios e indústrias no Centro de São Paulo.
            </p>

            {/* Grupo de baixo: a distância cresce com a altura da tela, mas com limite;
                o que sobra é dividido em cima e embaixo (conteúdo centralizado) */}
            <div className="mt-[clamp(2rem,9svh,6rem)] md:mt-0">
            {/* Feature pills */}
            {/* Carrossel infinito com as bordas esfumaçadas (animação em CSS, em index.css).
                A lista é repetida: a faixa anda metade do próprio tamanho e recomeça sem emenda. */}
            <div
              className="hero-marquee relative -mx-4 md:mx-auto md:max-w-2xl overflow-hidden mb-8 animate-hero-fade"
              style={{ animationDelay: "0.55s" }}
            >
              <div className="hero-marquee__track flex w-max py-1">
                {[0, 1].map((copy) =>
                  [...featurePills, ...featurePills].map(({ icon: Icon, text }, i) => (
                    <div
                      key={`${copy}-${i}`}
                      aria-hidden={copy === 1 || i >= featurePills.length}
                      className="mr-2 flex shrink-0 items-center gap-1.5 px-3 py-1 rounded-full glass text-white/75 text-xs whitespace-nowrap"
                    >
                      <Icon className="w-3.5 h-3.5 text-primary" />
                      {text}
                    </div>
                  )),
                )}
              </div>
            </div>

            {/* CTA Buttons */}
            <div
              className="flex flex-col gap-4 justify-center items-center px-4 animate-hero-in"
              style={{ animationDelay: "0.65s" }}
            >
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setIsQuoteModalOpen(true)}
                    className="relative w-full sm:w-auto px-16 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground backdrop-blur-sm"
                  >
                    <Calendar className="absolute left-6 h-5 w-5" />
                    Solicitar Orçamento
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={scrollToWorks}
                    className="relative w-full sm:w-auto px-16 border-white/20 text-white/80 hover:bg-white/10 backdrop-blur-sm"
                  >
                    <Camera className="absolute left-6 h-5 w-5" />
                    Conheça Nossos Trabalhos
                  </Button>
                </motion.div>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}

      </section>

      {isQuoteModalOpen && (
        <Suspense fallback={null}>
          <QuoteFormModal
            isOpen={isQuoteModalOpen}
            onClose={() => setIsQuoteModalOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
};

export default HeroSection;
