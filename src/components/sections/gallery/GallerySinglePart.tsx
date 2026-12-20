import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type PhotoItem = {
  title: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
};

type GallerySinglePartProps = {
  id?: string;
  counter?: string;
  title?: string;
  script?: string;
  description?: string;
  photos?: PhotoItem[];
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultPhotos: PhotoItem[] = [
  {
    title: "Shadow & Luminescence",
    category: "Fashion Editorial",
    imageSrc: "https://img.b2bpic.net/free-photo/front-view-unknown-man-posing-with-blue-background_23-2149417594.jpg",
    imageAlt: "Front view unknown man posing with blue background",
  },
  {
    title: "Chromatic Monolith",
    category: "Architectural & Studio",
    imageSrc: "https://images.pexels.com/photos/5895627/pexels-photo-5895627.jpeg?auto=compress&w=1200",
    imageAlt: "Minimalist architectural studio shot with red highlights",
  },
  {
    title: "Raw Expression",
    category: "Portraiture",
    imageSrc: "https://img.b2bpic.net/free-photo/black-white-portrait-bearded-man_250224-334.jpg",
    imageAlt: "Black and white portrait of bearded man",
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;

export default function GallerySinglePart({
  id,
  counter = "01 // PHOTOGRAPHY",
  title = "STILLS WITH INTENTION",
  description = "Capturing emotion, raw light, and distinct human character. Every image is color-graded with precision.",
  photos = defaultPhotos,
  model,
  media = "model",
  className,
}: GallerySinglePartProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id={id}
      aria-label={title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
            {counter}
          </span>
          <h2 className="mt-3 text-[length:max(2.8rem,5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-sm text-neutral-400 font-sans leading-relaxed">
            {description}
          </p>
        </div>

        {/* Photography Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: index * 0.15 }}
              className="group relative overflow-hidden border border-neutral-900 bg-[#151515]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-950">
                <img
                  src={photo.imageSrc}
                  alt={photo.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />
              </div>
              <div className="p-5 border-t border-neutral-900 bg-[#0d0d0d] flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                  {photo.category}
                </span>
                <h3 className="font-mono text-sm uppercase tracking-wider text-neutral-200">
                  {photo.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3D Model Anchor */}
        {media === "model" && (
          <div data-model-anchor aria-hidden="true" className="pointer-events-none mx-auto size-24" />
        )}
      </div>
    </section>
  );
}
