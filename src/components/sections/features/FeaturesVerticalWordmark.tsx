import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FilmItem = {
  title: string;
  category: string;
  description: string;
};

type FeaturesVerticalWordmarkProps = {
  id?: string;
  title?: string;
  script?: string;
  items?: FilmItem[];
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultItems: FilmItem[] = [
  {
    title: "Commercial & Brand Films",
    category: "Full Production",
    description: "High-impact visual campaigns built for luxury brands, fashion houses, and narrative commercials.",
  },
  {
    title: "Documentary & Music Motion",
    category: "Director's Cut",
    description: "Atmospheric storytelling, organic lighting, and rhythmic editorial pacing.",
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;

export default function FeaturesVerticalWordmark({
  id,
  title = "FILMS & CINEMATOGRAPHY",
  script = "02 // CINEMATIC MOTION",
  items = defaultItems,
  model,
  media = "model",
  className,
}: FeaturesVerticalWordmarkProps) {
  const reduce = useReducedMotion() ?? false;

  return (
    <section
      id={id}
      aria-label={title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ed1c24]">
            {script}
          </span>
          <h2 className="text-[length:max(2.8rem,5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Film Showcase Details */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: index * 0.15 }}
                className="group border border-neutral-900 bg-[#151515] p-6 transition-colors hover:border-[#c8102e]/50"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                  {item.category}
                </span>
                <h3 className="mt-1 text-xl font-light uppercase tracking-wide text-white [font-family:var(--font-heading)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-neutral-400 font-sans leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Video Placeholder Tile / 3D Model Anchor */}
          <div className="relative aspect-video w-full overflow-hidden border border-neutral-900 bg-[#151515] lg:col-span-6">
            <img
              src="https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&w=1200"
              alt="Cinematography camera setup in action on dark film set"
              className="size-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
              CINEMATIC REEL // JABRIL ROWE
            </div>

            {media === "model" && (
              <div data-model-anchor aria-hidden="true" className="pointer-events-none absolute inset-0" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
