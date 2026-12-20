import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Item = { title: string; description: string };

type FeaturesCalloutWatchProps = {
  id?: string;
  script?: string;
  title?: string;
  items?: Item[];
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Item[] = [
  {
    title: "Intention & Emotion",
    description: "Every frame is composed with distinct direction, atmospheric lighting, and emotional depth.",
  },
  {
    title: "Cinematic Storytelling",
    description: "Framing, movement, and pacing crafted to build unforgettable visual narrative arcs.",
  },
  {
    title: "Uncompromising Precision",
    description: "High-definition video capture, custom color grading, and pristine audio design.",
  },
];

const EXPO = [0.19, 1, 0.22, 1] as const;

export default function FeaturesCalloutWatch({
  id,
  script = "03 // FOUNDER & CREATIVE DIRECTOR",
  title = "CREATIVITY HAS NO DEFINITION",
  items = defaultItems,
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/2376997/pexels-photo-2376997.jpeg?auto=compress&w=1200",
  productImageAlt = "Cinematographer adjusting camera focus on movie set",
  ariaLabel = "About Jabril Rowe and Undefined Visuals",
  className,
}: FeaturesCalloutWatchProps) {
  const reduce = useReducedMotion() ?? false;

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground", className)}
    >
      {/* Background Red Accent Accent Line */}
      <div className="pointer-events-none absolute left-0 top-1/2 h-48 w-1 bg-[#c8102e]/40 blur-sm" />

      <div className="relative mx-auto grid w-[var(--container)] gap-12 lg:grid-cols-2 lg:items-center">
        {/* Text Content Block */}
        <div className="flex flex-col gap-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EXPO }}
            className="flex flex-col gap-3"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ed1c24]">
              {script}
            </span>
            <h2 className="text-[length:max(2.5rem,4.5vw)] font-light leading-[0.9] tracking-tight uppercase [font-family:var(--font-heading)]">
              {title}
            </h2>
            <p className="mt-2 text-sm text-neutral-400 font-sans leading-relaxed">
              Founded by Jabril Rowe, Undefined Visuals operates on a singular mandate: elevate visual art past conventional limits. From high-fashion editorial stills to commercial cinematic films, every project is executed with technical rigor and creative conviction.
            </p>
          </motion.div>

          {/* Pillars List */}
          <div className="grid gap-6 sm:grid-cols-3">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EXPO, delay: index * 0.12 }}
                className="flex flex-col gap-2 border-t border-neutral-900 pt-4"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                  0{index + 1} //
                </span>
                <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-200">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Media / 3D Model Anchor */}
        {media === "model" ? (
          <div
            aria-hidden
            data-model-anchor
            className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] lg:mx-0 lg:max-w-none lg:h-[min(80svh,46rem)]"
          />
        ) : (
          <div className="relative overflow-hidden border border-neutral-900 bg-[#151515]">
            <img
              src={productImageSrc}
              alt={productImageAlt}
              className="size-full object-cover opacity-85"
            />
          </div>
        )}
      </div>
    </section>
  );
}
