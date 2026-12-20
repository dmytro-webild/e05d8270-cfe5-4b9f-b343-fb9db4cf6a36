import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type WorkTile = {
  title: string;
  category: string;
  format: string;
  imageSrc: string;
  imageAlt: string;
  aspect?: string;
  placeholderText?: string;
};

type ProductPartsLedgerProps = {
  id?: string;
  label?: string;
  title?: string;
  description?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultTiles: WorkTile[] = [
  {
    title: "Cinematic Motion Reel",
    category: "Film & Director's Cut",
    format: "16:9 Widescreen",
    imageSrc: "https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&w=1200",
    imageAlt: "Director filming on set with anamorphic lens",
    aspect: "aspect-video",
    placeholderText: "FEATURED FILM // JABRIL ROWE ARCHIVE",
  },
  {
    title: "High Fashion Editorial",
    category: "Photography & Stills",
    format: "Portrait 4:5",
    imageSrc: "https://images.pexels.com/photos/291650/pexels-photo-291650.jpeg?auto=compress&w=1200",
    imageAlt: "High-contrast editorial portraiture with dramatic lighting",
    aspect: "aspect-[4/5]",
    placeholderText: "EDITORIAL STILL // JABRIL ROWE ARCHIVE",
  },
  {
    title: "Atmospheric Documentary",
    category: "Cinematography",
    format: "Cinematic 2.39:1",
    imageSrc: "https://images.pexels.com/photos/2376997/pexels-photo-2376997.jpeg?auto=compress&w=1200",
    imageAlt: "Atmospheric night scene with rim light reflections",
    aspect: "aspect-[21/9]",
    placeholderText: "DOCUMENTARY FRAME // JABRIL ROWE ARCHIVE",
  },
];

const EXPO = [0.19, 1, 0.22, 1] as const;

export default function ProductPartsLedger({
  id,
  label = "FEATURED WORK",
  title = "BEYOND THE FRAME",
  description = "A curated selection of cinematic motion, high-end editorial stills, and visual storytelling by Jabril Rowe.",
  model,
  media = "model",
  className,
}: ProductPartsLedgerProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id={id}
      aria-label={`${label}: ${title}`}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4 border-b border-neutral-900 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#ed1c24]">
              <span className="inline-block size-1.5 rounded-full bg-[#c8102e]" />
              {label}
            </div>
            <h2 className="text-[length:max(3rem,6vw)] font-light leading-none tracking-tight text-foreground uppercase [font-family:var(--font-heading)]">
              {title}
            </h2>
          </div>

          <p className="max-w-md text-sm text-neutral-400 font-sans leading-relaxed">
            {description}
          </p>

          {/* 3D Model Anchor */}
          {media === "model" && (
            <div data-model-anchor aria-hidden="true" className="pointer-events-none hidden lg:block lg:size-24" />
          )}
        </div>

        {/* Featured Work Tiles */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {defaultTiles.map((tile, index) => {
            const isWide = index === 0 || index === 2;
            const colSpan = isWide ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1, ease: EXPO, delay: index * 0.15 }}
                className={cn(
                  "group relative overflow-hidden rounded-none border border-neutral-900 bg-[#151515] transition-all duration-500 hover:border-[#c8102e]/60",
                  colSpan
                )}
              >
                {/* Image Container */}
                <div className={cn("relative w-full overflow-hidden bg-neutral-950", tile.aspect)}>
                  <img
                    src={tile.imageSrc}
                    alt={tile.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                  {/* Subtle Dark Vignette & Red Rim Accent */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />

                  {/* Placeholder Badge indicator */}
                  <div className="absolute left-4 top-4 rounded bg-[#080808]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400 border border-neutral-800">
                    {tile.placeholderText}
                  </div>
                </div>

                {/* Info Footer */}
                <div className="flex items-center justify-between p-6 bg-[#151515]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                      {tile.category}
                    </span>
                    <h3 className="mt-1 text-xl font-light text-foreground [font-family:var(--font-heading)] uppercase">
                      {tile.title}
                    </h3>
                  </div>

                  <span className="font-mono text-xs text-neutral-500 border border-neutral-800 px-2.5 py-1">
                    {tile.format}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
