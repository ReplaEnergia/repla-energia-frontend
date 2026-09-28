import logo240 from "@/assets/logo-repla-240.webp";
import logo480 from "@/assets/logo-repla-480.webp";
import logo960 from "@/assets/logo-repla-960.png";

// Proporção original do logo: 2000x1116
const WIDTH = 2000;
const HEIGHT = 1116;

interface LogoProps {
  alt?: string;
  className?: string;
  /** Largura exibida em CSS px, usada pelo navegador para escolher o arquivo certo */
  sizes: string;
  /** true para o logo do Hero (elemento LCP) */
  priority?: boolean;
}

const Logo = ({ alt = "REPLA ENERGIA", className, sizes, priority = false }: LogoProps) => (
  <img
    src={logo480}
    srcSet={`${logo240} 240w, ${logo480} 480w, ${logo960} 960w`}
    sizes={sizes}
    width={WIDTH}
    height={HEIGHT}
    alt={alt}
    className={className}
    decoding="async"
    loading={priority ? "eager" : "lazy"}
    // React 18 não reconhece "fetchPriority", então passamos o atributo HTML direto
    {...{ fetchpriority: priority ? "high" : "auto" }}
  />
);

export default Logo;
