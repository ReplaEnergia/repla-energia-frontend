import { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import { Zap, Phone, Shield, Clock, Calendar, Camera, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import Logo from "./Logo";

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

const sparks = [
  { x: "10%", y: "70%" }, { x: "20%", y: "80%" }, { x: "35%", y: "75%" },
  { x: "65%", y: "72%" }, { x: "78%", y: "82%" }, { x: "88%", y: "68%" },
  { x: "50%", y: "88%" }, { x: "5%", y: "55%" }, { x: "92%", y: "60%" },
];

const HeroSection = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const scrollToWorks = () => {
    const element = document.getElementById("trabalhos");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[hsl(225_63%_12%)]">

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-100 pointer-events-none" />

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

        {/* Lightning watermark */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-[500px] h-[500px] text-primary">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">

            {/* Animações de entrada em CSS: o Hero vem pré-renderizado no HTML e
                anima assim que pinta, sem esperar o JavaScript */}
            {/* Logo (sem fade de opacidade: é o elemento LCP e precisa pintar logo) */}
            <div className="flex justify-center mb-6 animate-hero-drop">
              <Logo
                alt="REPLA ENERGIA - Soluções Elétricas e Fotovoltaicas"
                className="h-36 md:h-40 w-auto drop-shadow-2xl"
                sizes="(min-width: 768px) 287px, 258px"
                priority
              />
            </div>

            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 animate-hero-pop"
              style={{ animationDelay: "0.2s" }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-white/90">Atendimento 24 horas — Centro de São Paulo</span>
            </div>

            {/* Main headline */}
            <h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight px-2 animate-hero-in"
              style={{ animationDelay: "0.3s", animationDuration: "0.7s" }}
            >
              Eletricista{" "}
              <span className="text-gradient-animated">24h</span>
              <br />
              <span className="text-white/90">que você pode</span>{" "}
              <span className="text-gradient-animated">confiar</span>
            </h1>

            {/* Description */}
            <p
              className="text-base md:text-lg lg:text-xl text-white/60 mb-8 max-w-2xl mx-auto px-2 leading-relaxed animate-hero-in"
              style={{ animationDelay: "0.45s" }}
            >
              Atendimento rápido, seguro e com preço justo em residências,
              comércios e indústrias no Centro de São Paulo.
            </p>

            {/* Feature pills */}
            <div
              className="flex flex-wrap justify-center gap-3 mb-6 animate-hero-fade"
              style={{ animationDelay: "0.55s" }}
            >
              {[
                { icon: Zap, text: "Serviços Completos" },
                { icon: Shield, text: "Garantia 12 Meses" },
                { icon: MapPin, text: "Centro de São Paulo" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 px-4 py-2 rounded-full glass text-white/80 text-sm"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  {text}
                </div>
              ))}
            </div>

            {/* Phone Number Call Link */}
            <div
              className="flex justify-center w-full px-4 animate-hero-in"
              style={{ animationDelay: "0.6s" }}
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:min-w-[300px] border-white/20 text-white/80 hover:bg-white/10 backdrop-blur-sm"
                >
                  <a href="tel:11988271216">
                    <Phone className="h-5 w-5 text-primary animate-pulse" />
                    (11) 98827-1216
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* CTA Buttons */}
            <div
              className="flex flex-col gap-4 justify-center items-center px-4 mt-4 animate-hero-in"
              style={{ animationDelay: "0.65s" }}
            >
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setIsQuoteModalOpen(true)}
                    className="w-full sm:w-auto border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground backdrop-blur-sm"
                  >
                    <Calendar className="h-5 w-5" />
                    Solicitar Orçamento
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={scrollToWorks}
                    className="w-full sm:w-auto border-white/20 text-white/80 hover:bg-white/10 backdrop-blur-sm"
                  >
                    <Camera className="h-5 w-5" />
                    Conheça Nossos Trabalhos
                  </Button>
                </motion.div>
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
