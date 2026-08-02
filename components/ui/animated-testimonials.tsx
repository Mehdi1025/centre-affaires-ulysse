"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

export function AnimatedTestimonials({
  testimonials,
  autoplay = false,
  className,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
  className?: string;
}) {
  const [active, setActive] = useState(0);

  const rotations = useMemo(
    () => testimonials.map((_, i) => ((i * 7) % 21) - 10),
    [testimonials]
  );

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, [autoplay, handleNext]);

  const isActive = (index: number) => index === active;

  return (
    <div className={cn("mx-auto w-full max-w-4xl", className)}>
      <div className="relative grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
        <div className="relative h-72 w-full sm:h-80">
          <AnimatePresence mode="popLayout">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, scale: 0.92, rotate: rotations[index] }}
                animate={{
                  opacity: isActive(index) ? 1 : 0,
                  scale: isActive(index) ? 1 : 0.94,
                  rotate: isActive(index) ? 0 : rotations[index],
                  zIndex: isActive(index) ? 10 : 0,
                }}
                exit={{ opacity: 0, scale: 0.92, rotate: rotations[index] }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "absolute inset-0 origin-bottom",
                  !isActive(index) && "pointer-events-none"
                )}
              >
                <div className="relative h-full w-full overflow-hidden border border-ink/15 bg-cream-card">
                  <Image
                    src={testimonial.src}
                    alt={testimonial.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    draggable={false}
                    className="object-cover object-center"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex flex-col justify-between py-2 md:py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="data-label">Témoignage</p>
              <h3 className="mt-3 font-display text-xl uppercase tracking-tight text-ink md:text-2xl">
                {testimonials[active].name}
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {testimonials[active].designation}
              </p>

              <p className="mt-8 font-serif text-lg italic leading-relaxed text-ink/85 md:text-xl">
                {testimonials[active].quote.split(" ").map((word, index) => (
                  <motion.span
                    key={`${active}-${index}`}
                    initial={{ filter: "blur(8px)", opacity: 0, y: 6 }}
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                      delay: 0.025 * index,
                    }}
                    className="inline-block"
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center gap-3 md:mt-0">
            <button
              type="button"
              aria-label="Témoignage précédent"
              onClick={handlePrev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-500 hover:border-ink hover:bg-ink/5"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Témoignage suivant"
              onClick={handleNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-500 hover:border-ink hover:bg-ink/5"
            >
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
            </button>
            <span className="ml-2 font-mono text-[11px] tabular-nums tracking-[0.14em] text-muted">
              {String(active + 1).padStart(2, "0")}
              <span className="text-ink/30"> / {String(testimonials.length).padStart(2, "0")}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
