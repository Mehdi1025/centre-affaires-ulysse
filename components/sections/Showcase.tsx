"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  animate,
  type MotionValue,
} from "framer-motion";
import { EASE_CURTAIN, EASE_OUT_EXPO } from "@/lib/animations";

const SLIDES = [
  {
    id: "cw-01",
    tag: "Coworking",
    initial: "U",
    headline: "Bienvenue dans l'open space.",
    description:
      "Postes flexibles, fibre très haut débit et ambiance calme. Idéal pour indépendants, télétravail et équipes en transition.",
    cta: "Découvrir les bureaux",
    href: "#espaces",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=85",
  },
  {
    id: "bp-204",
    tag: "Bureau 204",
    initial: "B",
    headline: "Votre espace, votre équipe.",
    description:
      "24 m² lumineux, modulables et prêts à l'emploi. Un cadre professionnel pour accueillir vos collaborateurs en toute confidentialité.",
    cta: "Découvrir les bureaux",
    href: "#espaces",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400&q=85",
  },
  {
    id: "sr-a",
    tag: "Salle A",
    initial: "S",
    headline: "Réunissez-vous autrement.",
    description:
      "32 m² équipés écran 65\", visioconférence et lumière naturelle. Réservable à l'heure pour vos rendez-vous clients.",
    cta: "Découvrir les bureaux",
    href: "#contact",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1400&q=85",
  },
  {
    id: "hall",
    tag: "Accueil",
    initial: "A",
    headline: "Bienvenue chez Ulysse.",
    description:
      "Domiciliation, gestion du courrier et accueil professionnel. Une adresse prestigieuse à quatre minutes de Mulhouse.",
    cta: "Découvrir les bureaux",
    href: "#contact",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=85",
  },
];

const WORD_PX = "clamp(4.5rem, 13.5vw, 9.5rem)";
const CLOSE_S = 1.4;
const HOLD_S = 0.7;
const OPEN_S = 1.5;

/**
 * Mot scindé en deux — les moitiés sont FIXES, seul l'espace central
 * (photo) se referme. Quand gap = 0, les deux blocs se touchent
 * au centre et forment « ULYSSE » parfaitement aligné.
 */
function SplitWord({
  join,
  slotH,
  wordHalf,
  image,
}: {
  join: MotionValue<number>;
  slotH: number;
  wordHalf: number;
  image: ReactNode;
}) {
  const gapH = useTransform(join, [0, 1], [slotH, 0]);
  const wordBright = useTransform(join, [0, 0.5, 1], [0.14, 0.22, 0.38]);
  const imgOpacity = useTransform(join, [0, 0.3, 0.6], [1, 0.45, 0]);
  const imgScale = useTransform(join, [0, 1], [1, 1.04]);

  const wordCls =
    "block w-full text-center font-display uppercase leading-none tracking-[-0.04em] text-ink";

  return (
    <div className="flex w-full max-w-[580px] flex-col items-stretch">
      <motion.div
        style={{ height: wordHalf, opacity: wordBright }}
        className="relative w-full overflow-hidden"
        aria-hidden
      >
        <span className={`${wordCls} absolute inset-x-0 top-0`} style={{ fontSize: WORD_PX }}>
          Ulysse
        </span>
      </motion.div>

      <motion.div
        style={{ height: gapH, opacity: imgOpacity, scale: imgScale }}
        className="relative w-full origin-center overflow-hidden border border-ink/10 bg-cream"
      >
        {image}
      </motion.div>

      <motion.div
        style={{ height: wordHalf, opacity: wordBright }}
        className="relative w-full overflow-hidden"
        aria-hidden
      >
        <span
          className={`${wordCls} absolute inset-x-0`}
          style={{ fontSize: WORD_PX, top: -wordHalf }}
        >
          Ulysse
        </span>
      </motion.div>
    </div>
  );
}

export default function Showcase() {
  const reduce = useReducedMotion();
  const join = useMotionValue(0);
  const lock = useRef(false);

  const wordMeasureRef = useRef<HTMLSpanElement>(null);
  const slotMeasureRef = useRef<HTMLDivElement>(null);

  const [wordHalf, setWordHalf] = useState(80);
  const [slotH, setSlotH] = useState(290);
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);

  const slide = SLIDES[index];
  const contentOpacity = useTransform(join, [0, 0.12, 0.88, 1], [1, 0.85, 0, 0]);
  const contentY = useTransform(join, [0, 1], [0, 28]);

  useLayoutEffect(() => {
    const measure = () => {
      if (wordMeasureRef.current) {
        setWordHalf(wordMeasureRef.current.getBoundingClientRect().height / 2);
      }
      if (slotMeasureRef.current) {
        setSlotH(slotMeasureRef.current.getBoundingClientRect().height);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const transition = useCallback(
    async (next: number) => {
      if (next === index || lock.current) return;

      if (reduce) {
        setIndex(next);
        return;
      }

      lock.current = true;
      setBusy(true);

      /* 1 — Fermeture : la fente se referme, les moitiés se rejoignent au centre */
      await animate(join, 1, { duration: CLOSE_S, ease: EASE_CURTAIN });

      /* 2 — Pause : ULYSSE entier, lisible */
      await new Promise((r) => setTimeout(r, HOLD_S * 1000));

      /* 3 — Photo + texte changent ensemble (encore invisibles) */
      setIndex(next);

      /* 4 — Ouverture : fente + contenu apparaissent en même temps */
      await animate(join, 0, { duration: OPEN_S, ease: EASE_CURTAIN });

      lock.current = false;
      setBusy(false);
    },
    [index, join, reduce]
  );

  const navigate = useCallback(
    (dir: 1 | -1) => transition((index + dir + SLIDES.length) % SLIDES.length),
    [transition, index]
  );

  return (
    <section
      id="showcase"
      className="relative overflow-hidden border-y border-ink/10 bg-cream-light text-ink"
      aria-roledescription="carousel"
      aria-label="Espaces du Centre d'Affaires Ulysse"
    >
      <div className="plan-grid absolute inset-0 z-0 opacity-40" />
      <div className="noise absolute inset-0 z-[1]" />
      {/* Mesures */}
      <div className="pointer-events-none absolute opacity-0" aria-hidden>
        <span
          ref={wordMeasureRef}
          className="block font-display uppercase leading-none tracking-[-0.04em]"
          style={{ fontSize: WORD_PX }}
        >
          Ulysse
        </span>
        <div ref={slotMeasureRef} className="aspect-[16/10] w-[min(90vw,580px)]" />
      </div>

      <div className="section-shell relative z-[2] grid min-h-[100svh] items-center gap-14 py-20 lg:grid-cols-2 lg:gap-24 lg:py-28">
        {/* ── Visuel ── */}
        <div className="flex min-h-[460px] items-center justify-center md:min-h-[540px] lg:min-h-[620px]">
          <SplitWord
            join={join}
            slotH={slotH}
            wordHalf={wordHalf}
            image={
              <div className="absolute inset-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={SLIDES[index].id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={SLIDES[index].image}
                      alt={SLIDES[index].tag}
                      fill
                      sizes="(max-width: 1024px) 90vw, 580px"
                      className="object-cover"
                      priority={index === 0}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            }
          />
        </div>

        {/* ── Contenu ── */}
        <div className="flex flex-col justify-between lg:min-h-[560px] lg:py-2">
          <div className="flex items-center gap-3">
            <NavBtn label="Précédent" onClick={() => navigate(-1)} disabled={busy}>
              <ArrowLeft className="h-4 w-4" strokeWidth={1.25} />
            </NavBtn>
            <NavBtn label="Suivant" onClick={() => navigate(1)} disabled={busy}>
              <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
            </NavBtn>
          </div>

          <motion.div
            key={slide.id}
            style={{ opacity: contentOpacity, y: contentY }}
            className="mt-12 flex flex-1 flex-col lg:mt-20"
          >
              <div className="mb-8 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center border border-ink/20 font-mono text-sm text-ink/70">
                  {slide.initial}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {slide.tag}
                </span>
              </div>

              <h2 className="font-serif text-[clamp(2.25rem,4.8vw,3.5rem)] italic leading-[1.08] text-ink">
                {slide.headline}
              </h2>

              <p className="mt-8 max-w-lg text-[15px] leading-[1.8] text-muted">
                {slide.description}
              </p>

              <Link href={slide.href} className="btn-solid mt-12 w-full sm:w-auto">
                {slide.cta}
              </Link>
          </motion.div>

          <div className="mt-16 flex gap-[6px] lg:mt-0">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                disabled={busy}
                onClick={() => transition(i)}
                className="group py-4"
              >
                <span
                  className={`block h-px transition-all duration-700 ease-expo ${
                    i === index ? "w-[52px] bg-brand" : "w-7 bg-ink/15 group-hover:bg-brand/30"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NavBtn({
  children,
  label,
  onClick,
  disabled,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-500 hover:border-ink hover:bg-ink/5 disabled:opacity-30"
    >
      {children}
    </button>
  );
}
