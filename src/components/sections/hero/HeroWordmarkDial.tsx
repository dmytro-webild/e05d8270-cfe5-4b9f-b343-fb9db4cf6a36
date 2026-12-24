import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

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
  model?: ModelChapter;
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
  model,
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
      {...modelChapter(
        model ?? [
          {
            x: 0.35,
            rx: 6,
            ry: -25,
            scale: 0.85,
            sm: { x: 0, rx: 4, ry: -15, scale: 0.7 },
          },
        ]
      )}
      aria-label="Undefined Visuals Hero"
      className={cn(
        "relative flex min-h-[90svh] w-full flex-col justify-center overflow-hidden bg-[#080808] px-[var(--gutter)] py-20 text-foreground lg:min-h-svh lg:py-24",
        className
      )}
    >
      {/* Ambient Red Rim Light Glow */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
        animate={show({ opacity: 1, scale: 1 })}
        transition={{ duration: 1.8, ease: CUBIC }}
        className="pointer-events-none absolute left-3/4 top-1/2 -z-10 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#c8102e]/22 via-[#c8102e]/6 to-transparent blur-3xl lg:size-[44rem]"
      />

      {/* Decorative Status Accent */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
        <div className="absolute left-6 sm:left-12 top-24 flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#c8102e]">
          <span className="inline-block size-1.5 rounded-full bg-[#ed1c24] animate-pulse" />
          REC // VISUALS
        </div>
      </div>

      {/* Two-Column Hero Container (Left 55%, Right 45%) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[var(--max-w)] flex-col justify-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        
        {/* LEFT COLUMN: 55% Width */}
        <div className="flex flex-col justify-center gap-8 lg:w-[55%]">
          {/* Subtitle Above Headline */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: 1, ease: EXPO, delay: 0.1 }}
            className="flex items-center gap-3 border-l-2 border-[#c8102e] pl-4"
          >
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24] font-medium">
              {subtitle}
            </span>
          </motion.div>

          {/* Large Editorial Headline */}
          <div className="flex flex-col select-none">
            <h1 className="text-[length:max(3.8rem,11vw)] lg:text-[length:max(4.5rem,7.5vw)] font-light leading-[0.85] tracking-tight text-[#f5f5f5] uppercase [font-family:var(--font-heading)]">
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={show({ opacity: 1, y: 0 })}
                transition={{ duration: 1.1, ease: EXPO, delay: 0.2 }}
                className="block text-[#f5f5f5]"
              >
                UNDEFINED
              </motion.span>
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={show({ opacity: 1, y: 0 })}
                transition={{ duration: 1.1, ease: EXPO, delay: 0.3 }}
                className="block bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent"
              >
                VISUALS
              </motion.span>
            </h1>
          </div>

          {/* Support Copy */}
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: 1, ease: EXPO, delay: 0.4 }}
            className="max-w-md text-sm sm:text-base text-neutral-400 font-sans leading-relaxed"
          >
            {support}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: 1, ease: EXPO, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href={exploreHref}
              className="btn-primary group relative inline-flex items-center gap-3 px-6 py-3.5 bg-[#c8102e] text-white rounded-full text-xs tracking-wider uppercase font-mono font-medium transition-all duration-300 hover:scale-105 hover:bg-[#ed1c24] hover:shadow-[0_0_24px_rgba(200,16,46,0.5)]"
            >
              <span>{exploreText}</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href={createHref}
              className="btn-secondary group inline-flex items-center gap-3 px-6 py-3.5 border border-neutral-800 bg-[#151515]/60 text-neutral-200 rounded-full text-xs tracking-wider uppercase font-mono font-medium hover:border-[#c8102e] hover:text-white transition-all duration-300 hover:scale-105"
            >
              <span>{createText}</span>
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: 45% Width - Dedicated 3D Sony Camera Anchor */}
        <div className="relative flex w-full items-center justify-center lg:w-[45%]">
          {/* Subtle Frame & Rim Lighting Highlight behind Camera Anchor */}
          <div
            onClick={() => window.dispatchEvent(new Event("camera:flash"))}
            className="group relative flex h-[22rem] w-full max-w-lg cursor-pointer items-center justify-center rounded-2xl border border-neutral-900/60 bg-[#151515]/30 p-6 backdrop-blur-sm sm:h-[26rem] lg:h-[32rem] transition-all duration-300 hover:border-[#c8102e]/60"
            title="Click to trigger camera flash shoot"
          >
            {/* Cinematic Red Rim Backlight */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#c8102e]/10 via-transparent to-[#ed1c24]/5 opacity-80" />
            
            {/* Corner Crosshair Accents */}
            <div className="pointer-events-none absolute left-3 top-3 font-mono text-[9px] text-[#c8102e]">+[CAM_01] LOCKED</div>
            <div className="pointer-events-none absolute right-3 top-3 font-mono text-[9px] text-neutral-400">35MM / FULL FRAME</div>
            <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[9px] text-neutral-400">SONY ALPHA</div>
            
            {/* Trigger Flash Badge */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                window.dispatchEvent(new Event("camera:flash"));
              }}
              className="absolute bottom-3 right-3 font-mono text-[10px] text-[#ed1c24] bg-[#c8102e]/15 border border-[#c8102e]/40 px-2 py-0.5 rounded flex items-center gap-1 group-hover:bg-[#c8102e] group-hover:text-white transition-colors"
            >
              <span>⚡</span> SNAP FLASH
            </button>

            {/* The 3D Model Target Anchor */}
            <div
              data-model-anchor
              aria-hidden="true"
              className="pointer-events-none relative size-full max-w-xs max-h-[26rem] sm:max-w-sm lg:max-w-md"
            />
          </div>
        </div>

      </div>

      {/* Footer Details */}
      <div className="pointer-events-none absolute bottom-4 left-6 sm:left-12 font-mono text-[9px] text-neutral-600 uppercase tracking-widest">
        FOUNDER // JABRIL ROWE
      </div>
      <div className="pointer-events-none absolute bottom-4 right-6 sm:right-12 font-mono text-[9px] text-neutral-600 uppercase tracking-widest">
        LOS ANGELES & WORLDWIDE
      </div>
    </section>
  );
}
