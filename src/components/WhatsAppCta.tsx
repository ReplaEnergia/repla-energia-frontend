import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import WhatsAppIcon from "./WhatsAppIcon";

const WHATSAPP_LINK =
  "https://wa.me/5511988271216?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20REPLA%20ENERGIA%20e%20gostaria%20de%20um%20or%C3%A7amento.";

// Mesma altura dos outros botões do Hero (56px com a borda de 1.5px), em formato pílula
const BORDER = 1.5;
const BODY_H = 53; // altura do corpo, sem a borda
const ICON = 40;
const ICON_PAD = (BODY_H - ICON) / 2;
const GAP = 16;

/**
 * Botão "Chamar no WhatsApp" do Hero.
 * O ícone entra pela direita e rola para a esquerda, revelando o botão e o texto
 * atrás dele, e para com ícone + texto centralizados; ao terminar, acende um fio
 * de luz sutil girando na borda.
 */
const WhatsAppCta = ({ delay = 0.5 }: { delay?: number }) => {
  const reduceMotion = useReducedMotion();
  // 0 = só o ícone, à direita | 1 = botão completo
  const progress = useMotionValue(reduceMotion ? 1 : 0);
  const [lit, setLit] = useState(!!reduceMotion);
  // Efeito de hover/toque só com mouse; no celular o botão fica parado
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Posição do texto centralizado, medida pela cópia invisível
  const slotRef = useRef<HTMLSpanElement>(null);
  const target = useMotionValue(0);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;
    const measure = () => target.set(slot.offsetLeft);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(slot.parentElement ?? slot);
    return () => ro.disconnect();
  }, [target]);

  useEffect(() => {
    if (reduceMotion) return;
    const controls = animate(progress, 1, {
      delay,
      duration: 1.2,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => setLit(true),
    });
    return () => controls.stop();
  }, [delay, progress, reduceMotion]);

  // Ícone (relativo ao link): sai da direita e para encostado na borda esquerda
  const iconLeft = useTransform(
    progress,
    (p) => `calc(${1 - p} * (100% - ${BORDER + ICON_PAD + ICON}px) + ${p * (BORDER + ICON_PAD)}px)`,
  );
  // Texto (relativo ao corpo): sai colado no ícone e termina centralizado no botão
  const textLeft = useTransform([progress, target], ([p, t]: number[]) => {
    const offset = (1 - p) * (ICON + GAP) + p * (t - ICON_PAD);
    return `calc(${1 - p} * (100% - ${ICON_PAD + ICON}px) + ${p * ICON_PAD + offset}px)`;
  });
  const textOpacity = useTransform(progress, [0, 0.35, 1], [0, 0.8, 1]);
  const iconRotate = useTransform(progress, [0, 1], [360, 0]);
  // Corpo revelado da direita para a esquerda, começando por um círculo em volta do ícone
  const bodyClip = useTransform(
    progress,
    (p) => `inset(0 0 0 calc(${1 - p} * (100% - ${BODY_H}px)) round 9999px)`,
  );

  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      className={`wa-cta relative isolate flex w-full sm:w-auto rounded-full p-[1.5px] transition-shadow duration-700 ${
        lit ? "max-md:shadow-[0_8px_24px_rgb(37_211_102/0.35)]" : ""
      }`}
      whileHover={canHover ? { scale: 1.03 } : undefined}
      whileTap={canHover ? { scale: 0.97 } : undefined}
    >
      {/* Fio de luz na borda (acende depois que o botão termina de carregar) */}
      <motion.span
        aria-hidden="true"
        className="wa-cta__ring absolute inset-0 rounded-full max-md:hidden"
        initial={false}
        animate={{ opacity: lit ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      />

      {/* Corpo do botão: cresce da direita para a esquerda acompanhando o ícone */}
      <motion.span
        className="relative flex h-[53px] w-full items-center justify-center overflow-hidden rounded-full bg-[#25D366] md:bg-transparent pl-[72px] pr-14 text-base font-bold text-[hsl(225_63%_12%)] md:text-white md:shadow-[inset_0_0_14px_rgb(37_211_102/0.2)]"
        style={{ clipPath: bodyClip }}
      >
        {/* Celular: brilho que atravessa o botão verde de tempos em tempos */}
        {lit && <span aria-hidden="true" className="wa-cta__shine md:hidden" />}

        {/* Cópia invisível: dá a largura do botão e marca onde o texto para (centralizado) */}
        <span ref={slotRef} className="invisible whitespace-nowrap">Chamar no WhatsApp</span>

        {/* Texto preso ao ícone: é "puxado" junto com ele, começando pelo "Chamar" */}
        <motion.span
          className="absolute top-1/2 whitespace-nowrap"
          style={{ left: textLeft, y: "-50%", opacity: textOpacity }}
        >
          Chamar no WhatsApp
        </motion.span>
      </motion.span>

      {/* Ícone que rola da direita para a esquerda */}
      <motion.span
        aria-hidden="true"
        className="absolute top-1/2 grid h-10 w-10 place-items-center rounded-full bg-[hsl(225_63%_12%)] text-[#25D366] md:bg-[#25D366] md:text-white md:shadow-[0_0_14px_rgb(37_211_102/0.55)]"
        style={{ left: iconLeft, y: "-50%", rotate: iconRotate }}
      >
        <WhatsAppIcon className="h-6 w-6" />
      </motion.span>
    </motion.a>
  );
};

export default WhatsAppCta;
