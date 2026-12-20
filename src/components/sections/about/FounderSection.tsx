import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FounderSectionProps = {
  id?: string;
  counter?: string;
  headline?: string;
  name?: string;
  label?: string;
  bio?: string;
  ctaText?: string;
  ctaHref?: string;
  portraitSrc?: string;
  portraitAlt?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const EXPO = [0.19, 1, 0.22, 1] as const;

export default function FounderSection({
  id = "jabril",
  counter = "FOUNDER // CREATIVE DIRECTOR",
  headline = "THE EYE BEHIND THE VISION",
  name = "JABRIL ROWE",
  label = "Founder / Photographer / Filmmaker",
  bio = "Jabril Rowe is the creative force behind Undefined Visuals. Through photography and filmmaking, he transforms moments, ideas, and emotions into imagery that stays with you. His approach puts storytelling, intention, and perspective at the center of every frame.",
  ctaText = "WORK WITH JABRIL",
  ctaHref = "#contact",
  portraitSrc = "https://img.b2bpic.net/free-photo/brunette-girl-holding-professional-dslr-camera-doing-photosession_114579-64234.jpg",
  portraitAlt = "Brunette girl holding a professional dslr camera and doing photosession.",
  model,
  media = "model",
  className,
}: FounderSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id={id}
      aria-label="About Founder Jabril Rowe"
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn(
        "relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground border-t border-neutral-900/80",
        className
      )}
    >
      {/* Background Red Glow Accent */}
      <div className="pointer-events-none absolute right-0 top-1/3 -z-10 size-96 rounded-full bg-[#c8102e]/10 blur-3xl" />

      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Left Column: Editorial Info */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EXPO }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
              <span className="inline-block size-1.5 rounded-full bg-[#c8102e]" />
              {counter}
            </div>

            <h2 className="text-[length:max(3rem,5.5vw)] font-light leading-none tracking-tight uppercase [font-family:var(--font-heading)] text-foreground">
              {headline}
            </h2>

            <div className="mt-2 border-l-2 border-[#c8102e] pl-4">
              <span className="block [font-family:var(--font-heading)] text-2xl uppercase tracking-wider text-white font-light">
                {name}
              </span>
              <span className="block font-mono text-xs uppercase tracking-widest text-[#ed1c24] mt-1">
                {label}
              </span>
            </div>
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EXPO, delay: 0.15 }}
            className="max-w-xl font-sans text-base leading-relaxed text-neutral-300"
          >
            {bio}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EXPO, delay: 0.3 }}
            className="flex items-center gap-6"
          >
            <a
              href={ctaHref}
              className="btn-primary group relative inline-flex items-center gap-3 bg-[#c8102e] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-white rounded-full transition-transform duration-300 hover:scale-105 hover:bg-[#ed1c24]"
            >
              <span>{ctaText}</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Editorial Portrait Placeholder Frame & 3D Anchor */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-5">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EXPO }}
            className="group relative w-full overflow-hidden border border-neutral-800 bg-[#151515] shadow-2xl transition-colors hover:border-[#c8102e]/60"
          >
            {/* Aspect 4:5 Portrait Container */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-950">
              <img
                src={portraitSrc}
                alt={portraitAlt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-90" />

              {/* Explicit Portrait Placeholder Overlay Badge */}
              <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                <div className="rounded border border-[#c8102e]/80 bg-[#080808]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-200 backdrop-blur-sm">
                  <span className="inline-block size-2 rounded-full bg-[#ed1c24] mr-2 animate-ping" />
                  Jabril portrait — replace with supplied photo
                </div>
              </div>

              {/* Bottom Editorial Caption */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border-t border-neutral-800/80 pt-3 backdrop-blur-xs">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                  JABRIL ROWE ARCHIVE
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                  PORTRAIT PLACEHOLDER
                </span>
              </div>
            </div>

            {/* Corner Technical Frame Reticles */}
            <div className="pointer-events-none absolute left-2 top-2 size-3 border-l-2 border-t-2 border-[#c8102e]" />
            <div className="pointer-events-none absolute right-2 top-2 size-3 border-r-2 border-t-2 border-[#c8102e]" />
            <div className="pointer-events-none absolute bottom-2 left-2 size-3 border-b-2 border-l-2 border-[#c8102e]" />
            <div className="pointer-events-none absolute bottom-2 right-2 size-3 border-b-2 border-r-2 border-[#c8102e]" />
          </motion.div>

          {/* 3D Model Anchor */}
          {media === "model" && (
            <div data-model-anchor aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" />
          )}
        </div>
      </div>
    </section>
  );
}
