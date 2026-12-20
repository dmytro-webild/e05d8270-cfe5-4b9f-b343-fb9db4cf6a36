import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type HeroWordmarkDialProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  support?: string;
  exploreText?: string;
  exploreHref?: string;
  createText?: string;
  createHref?: string;
  introDelay?: number;
  className?: string;
};

const EXPO = [0.19, 1, 0.22, 1] as const;
const CUBIC = [0.215, 0.61, 0.355, 1] as const;

export default function HeroWordmarkDial({
  id,
  subtitle = "CREATIVITY HAS NO DEFINITION.",
  support = "Photography. Cinematography. Stories without limits.",
  exploreText = "EXPLORE THE WORK",
  exploreHref = "#work",
  createText = "CREATE WITH JABRIL",
  createHref = "#contact",
  introDelay = 0,
  className,
}: HeroWordmarkDialProps) {
  const reduce = useReducedMotion();
  const [go, setGo] = useState(introDelay <= 0);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 2) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  const show = <T,>(value: T) => (go ? value : undefined);

  return (
    <section
      id={id}
      data-model='[{"x":0.24,"y":0,"ry":-20,"rx":8,"scale":1.05,"sm":{"x":0,"y":-0.12,"scale":0.85}}]'
      aria-label="Undefined Visuals Hero"
      className={cn(
        "relative flex min-h-[90svh] w-full flex-col justify-between overflow-hidden bg-[#080808] px-[var(--gutter)] pb-12 pt-28 text-foreground lg:min-h-svh lg:py-32",
        className
      )}
    >
      {/* Background Red Rim Light Lens Glow */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
        animate={show({ opacity: 1, scale: 1 })}
        transition={{ duration: 1.8, ease: CUBIC }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#c8102e]/18 via-[#c8102e]/5 to-transparent blur-3xl lg:size-[48rem]"
      />

      {/* Decorative Focus Reticle & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
        <div className="absolute left-8 top-28 flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#c8102e]">
          <span className="inline-block size-1.5 rounded-full bg-[#ed1c24] animate-pulse" />
          REC // VISUALS
        </div>
      </div>

      {/* 3D Model Anchor */}
      <div
        data-model-anchor
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 size-72 -translate-x-1/2 -translate-y-1/2 lg:size-[34rem]"
      />

      {/* Main Editorial Hero Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-[var(--max-w)] flex-col justify-between gap-12 lg:gap-16">
        {/* Subtitle Line */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={show({ opacity: 1, y: 0 })}
          transition={{ duration: 1, ease: EXPO, delay: 0.1 }}
          className="flex items-center gap-3 border-l-2 border-[#c8102e] pl-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
            {subtitle}
          </span>
        </motion.div>

        {/* Giant Editorial Typography */}
        <div className="flex flex-col select-none">
          <h1 className="text-[length:max(4.5rem,15vw)] font-light leading-[0.82] tracking-tight text-foreground uppercase [font-family:var(--font-heading)]">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={show({ opacity: 1, y: 0 })}
              transition={{ duration: 1.2, ease: EXPO, delay: 0.2 }}
              className="block"
            >
              UNDEFINED
            </motion.span>
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={show({ opacity: 1, y: 0 })}
              transition={{ duration: 1.2, ease: EXPO, delay: 0.3 }}
              className="block bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent"
            >
              VISUALS
            </motion.span>
          </h1>
        </div>

        {/* Support & Action CTAs */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={show({ opacity: 1, y: 0 })}
          transition={{ duration: 1, ease: EXPO, delay: 0.4 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-md text-base text-neutral-400 font-sans leading-relaxed">
            {support}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={exploreHref}
              className="btn-primary group relative inline-flex items-center gap-3 px-6 py-3 bg-[#c8102e] text-white rounded-full text-xs tracking-wider uppercase font-mono font-medium transition-transform duration-300 hover:scale-105 hover:bg-[#ed1c24]"
            >
              <span>{exploreText}</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href={createHref}
              className="btn-secondary group inline-flex items-center gap-3 px-6 py-3 border border-neutral-800 text-neutral-200 rounded-full text-xs tracking-wider uppercase font-mono font-medium hover:border-neutral-500 hover:text-white transition-colors duration-300"
            >
              <span>{createText}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Subtle Frame Corner Accent Markers */}
      <div className="pointer-events-none absolute bottom-4 left-6 font-mono text-[9px] text-neutral-600 uppercase tracking-widest">
        FOUNDER // JABRIL ROWE
      </div>
      <div className="pointer-events-none absolute bottom-4 right-6 font-mono text-[9px] text-neutral-600 uppercase tracking-widest">
        LOS ANGELES & WORLDWIDE
      </div>
    </section>
  );
}
