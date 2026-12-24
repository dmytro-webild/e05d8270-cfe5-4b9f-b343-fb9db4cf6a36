import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MirrorStage from "@/components/showcase/MirrorStage";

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
  onCreateClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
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
  onCreateClick,
  introDelay = 0,
  className,
}: HeroWordmarkDialProps) {
  const reduce = useReducedMotion();
  const [go, setGo] = useState(introDelay <= 0);

  const handleCreateClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Trigger the camera flash effect
    window.dispatchEvent(new Event("camera:flash"));

    if (onCreateClick) {
      onCreateClick(e);
      return;
    }

    if (createHref?.startsWith("#")) {
      e.preventDefault();
      const targetId = createHref.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = createHref;
      }
    }
  };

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
    <div id={id} className={cn("relative w-full bg-[#080808]", className)}>
      <MirrorStage
        modelSrc="https://storage.googleapis.com/webild/default/models/rev-camera/model.2ff7b8bc68ec.glb"
        glow="#c8102e"
        tilt={4}
        swing={30}
        angle={0}
        light={0.9}
        ariaLabel="Sony camera 3D product with glossy floor reflection"
        className="min-h-[92svh] lg:min-h-svh"
      >
        {/* Ambient Red Lighting Accent */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.8 }}
          animate={show({ opacity: 1, scale: 1 })}
          transition={{ duration: 1.8, ease: CUBIC }}
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#c8102e]/25 via-[#c8102e]/8 to-transparent blur-3xl lg:size-[48rem]"
        />

        {/* Content Overlay Layer */}
        <div className="relative z-20 flex min-h-[92svh] lg:min-h-svh w-full flex-col justify-between px-[var(--gutter)] pt-20 pb-8 lg:pt-24 lg:pb-10">
          
          {/* TOP BAR: REC Status Indicator & Subtitle & Flash Trigger */}
          <div className="flex w-full items-start justify-between gap-4 pointer-events-auto">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={show({ opacity: 1, y: 0 })}
              transition={{ duration: 1, ease: EXPO, delay: 0.1 }}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#c8102e] uppercase font-medium">
                <span className="inline-block size-1.5 rounded-full bg-[#ed1c24] animate-pulse" />
                REC // VISUALS
              </div>
              <div className="flex items-center gap-2 border-l-2 border-[#c8102e] pl-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ed1c24] font-medium">
                  {subtitle}
                </span>
              </div>
            </motion.div>

            {/* Snap Flash Action Button */}
            <motion.button
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={show({ opacity: 1, scale: 1 })}
              transition={{ duration: 1, ease: EXPO, delay: 0.2 }}
              type="button"
              onClick={() => window.dispatchEvent(new Event("camera:flash"))}
              className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#ed1c24] bg-[#151515]/80 backdrop-blur-md border border-[#c8102e]/40 px-3.5 py-2 rounded-full hover:bg-[#c8102e] hover:text-white transition-all duration-300 shadow-lg shadow-black/40"
              title="Trigger camera photoshoot flash"
            >
              <span className="animate-bounce">⚡</span>
              <span>SNAP FLASH</span>
            </motion.button>
          </div>

          {/* CENTER: Editorial Headline Title over 3D Mirror Stage */}
          <div className="pointer-events-none my-auto flex flex-col items-center justify-center text-center select-none py-6">
            <h1 className="text-[length:max(3.8rem,11vw)] lg:text-[length:max(5.2rem,8.5vw)] font-light leading-[0.82] tracking-tight uppercase [font-family:var(--font-heading)]">
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={show({ opacity: 1, y: 0 })}
                transition={{ duration: 1.1, ease: EXPO, delay: 0.2 }}
                className="block text-[#f5f5f5] drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
              >
                UNDEFINED
              </motion.span>
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={show({ opacity: 1, y: 0 })}
                transition={{ duration: 1.1, ease: EXPO, delay: 0.3 }}
                className="block bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
              >
                VISUALS
              </motion.span>
            </h1>
          </div>

          {/* BOTTOM BAR: Support Copy, Action CTAs & Meta Info */}
          <div className="flex w-full flex-col gap-6 pointer-events-auto">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              {/* Support Copy */}
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={show({ opacity: 1, y: 0 })}
                transition={{ duration: 1, ease: EXPO, delay: 0.4 }}
                className="max-w-md text-sm sm:text-base text-neutral-300 font-sans leading-relaxed drop-shadow-md"
              >
                {support}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={show({ opacity: 1, y: 0 })}
                transition={{ duration: 1, ease: EXPO, delay: 0.5 }}
                className="flex flex-wrap items-center gap-3.5"
              >
                <a
                  href={exploreHref}
                  className="btn-primary group relative inline-flex items-center gap-3 px-6 py-3.5 bg-[#c8102e] text-white rounded-full text-xs tracking-wider uppercase font-mono font-medium transition-all duration-300 hover:scale-105 hover:bg-[#ed1c24] hover:shadow-[0_0_24px_rgba(200,16,46,0.6)]"
                >
                  <span>{exploreText}</span>
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
                <a
                  href={createHref}
                  onClick={handleCreateClick}
                  className="btn-secondary group inline-flex items-center gap-3 px-6 py-3.5 border border-neutral-700 bg-[#151515]/80 backdrop-blur-md text-neutral-200 rounded-full text-xs tracking-wider uppercase font-mono font-medium hover:border-[#c8102e] hover:text-white transition-all duration-300 hover:scale-105"
                >
                  <span>{createText}</span>
                </a>
              </motion.div>
            </div>

            {/* Footer Metadata Line */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-800/80 pt-4 font-mono text-[9px] uppercase tracking-widest text-neutral-500">
              <div>FOUNDER // JABRIL ROWE</div>
              <div>3D REFLECTION STAGE</div>
              <div>LOS ANGELES & WORLDWIDE</div>
            </div>
          </div>

        </div>
      </MirrorStage>
    </div>
  );
}
