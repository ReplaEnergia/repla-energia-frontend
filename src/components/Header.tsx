import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";

const WHATSAPP_LINK =
  "https://wa.me/5511988271216?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20REPLA%20ENERGIA%20e%20gostaria%20de%20um%20or%C3%A7amento.";

const navLinks = [
  { href: "#servicos", label: "Serviços" },
  { href: "#atendimento-24h", label: "Atendimento 24h" },
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#avaliacoes", label: "Avaliações" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (!isHome) {
      navigate("/");
      // aguarda a navegação antes de scrollar
      setTimeout(() => {
        const element = document.querySelector(id);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: top - 80, behavior: "smooth" });
        }
      }, 300);
    } else {
      const element = document.querySelector(id);
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top - 80, behavior: "smooth" });
      }
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isHome) {
      navigate("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    // Entrada em CSS (animate-header-in) para funcionar já no HTML pré-renderizado
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 animate-header-in ${isMenuOpen
        ? "bg-[hsl(225_63%_12%)] border-b border-white/5"
        : isScrolled
        ? "bg-[hsl(225_63%_12%/0.96)] backdrop-blur-xl shadow-[0_1px_0_hsl(38_92%_50%/0.15),0_8px_32px_hsl(0_0%_0%/0.3)]"
        : "bg-[hsl(225_63%_12%/0.6)] backdrop-blur-md border-b border-white/5"
        }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" onClick={scrollToTop} className="flex items-center gap-3 group">
          <Logo
            className="h-10 md:h-14 w-auto transition-transform duration-200 group-hover:scale-[1.04]"
            sizes="(min-width: 768px) 100px, 72px"
            priority
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => scrollToSection(e, href)}
              className="relative text-white/70 hover:text-white transition-colors font-medium text-sm group"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-black text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px hsl(38 92% 50% / 0.5)" }}
            whileTap={{ scale: 0.96 }}
          >
            <WhatsAppIcon className="w-4 h-4" />
            Fale Conosco
          </motion.a>
        </nav>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-white/80 hover:text-white"
          aria-label="Menu"
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={isMenuOpen ? "close" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            className="md:hidden overflow-hidden border-t border-white/5 bg-[hsl(225_63%_12%)] shadow-[0_16px_32px_hsl(0_0%_0%/0.35)]"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="container mx-auto px-6 pt-2 pb-6 flex flex-col">
              {navLinks.map(({ href, label }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={(e) => scrollToSection(e, href)}
                  className="group flex items-center justify-between border-b border-white/5 py-4 text-[15px] font-medium text-white/80 transition-colors hover:text-primary"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.05 }}
                >
                  {label}
                  <ChevronRight className="h-4 w-4 text-white/25 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                </motion.a>
              ))}
              <motion.a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="relative mt-6 flex h-12 items-center justify-center rounded-lg border-2 border-primary/50 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
              >
                <WhatsAppIcon className="absolute left-5 h-5 w-5" />
                Fale Conosco
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
