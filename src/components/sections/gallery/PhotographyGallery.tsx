import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PhotoItem = {
  id: string;
  title: string;
  category: "Editorial" | "Portrait" | "Cinematic Stills";
  caption: string;
  imageSrc: string;
  imageAlt: string;
  aspect: "portrait" | "landscape" | "wide";
  placeholderLabel?: string;
};

type PhotographyGalleryProps = {
  id?: string;
  counter?: string;
  headline?: string;
  description?: string;
  photos?: PhotoItem[];
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultPhotos: PhotoItem[] = [
  {
    id: "photo-1",
    title: "Shadow & Luminescence",
    category: "Editorial",
    caption: "High-fashion editorial composition focusing on contrast and sculpted shadows.",
    imageSrc: "photo://fashion editorial model in dark moody lighting with red accent highlights",
    imageAlt: "High-fashion editorial photo placeholder for Jabril Rowe archive",
    aspect: "portrait",
    placeholderLabel: "EDITORIAL PLACEHOLDER // JABRIL ROWE ARCHIVE",
  },
  {
    id: "photo-2",
    title: "Chromatic Solitude",
    category: "Portrait",
    caption: "Intimate character portrait with warm cinematic color grading.",
    imageSrc: "photo://dramatic portrait of person in low light moody red reflection",
    imageAlt: "Portraiture photo placeholder for Jabril Rowe archive",
    aspect: "landscape",
    placeholderLabel: "PORTRAIT PLACEHOLDER // JABRIL ROWE ARCHIVE",
  },
  {
    id: "photo-3",
    title: "Nocturne Horizon",
    category: "Cinematic Stills",
    caption: "Widescreen location still capturing atmospheric architectural scale.",
    imageSrc: "photo://cinematic dark cityscape night aesthetic lens flare",
    imageAlt: "Cinematic still photo placeholder for Jabril Rowe archive",
    aspect: "wide",
    placeholderLabel: "STILL PLACEHOLDER // JABRIL ROWE ARCHIVE",
  },
  {
    id: "photo-4",
    title: "Raw Presence",
    category: "Portrait",
    caption: "Expressive studio portrait focusing on texture, eye contact, and emotion.",
    imageSrc: "photo://studio portrait photography model sharp focus cinematic lighting",
    imageAlt: "Studio portrait photo placeholder for Jabril Rowe archive",
    aspect: "portrait",
    placeholderLabel: "PORTRAIT PLACEHOLDER // JABRIL ROWE ARCHIVE",
  },
  {
    id: "photo-5",
    title: "Obscura Motion",
    category: "Editorial",
    caption: "Dynamic editorial motion blur captured in high-contrast monochrome.",
    imageSrc: "photo://editorial fashion movement blur dark silhouette photography",
    imageAlt: "Editorial photo placeholder for Jabril Rowe archive",
    aspect: "landscape",
    placeholderLabel: "EDITORIAL PLACEHOLDER // JABRIL ROWE ARCHIVE",
  },
  {
    id: "photo-6",
    title: "Anamorphic Twilight",
    category: "Cinematic Stills",
    caption: "Golden hour atmosphere with natural optical reflections.",
    imageSrc: "photo://cinematic sunset golden hour film still anamorphic aspect",
    imageAlt: "Cinematic film still photo placeholder for Jabril Rowe archive",
    aspect: "landscape",
    placeholderLabel: "STILL PLACEHOLDER // JABRIL ROWE ARCHIVE",
  },
];

const categories = ["ALL", "EDITORIAL", "PORTRAIT", "CINEMATIC STILLS"] as const;
const EXPO = [0.19, 1, 0.22, 1] as const;

export default function PhotographyGallery({
  id = "photography",
  counter = "01 // PHOTOGRAPHY",
  headline = "MORE THAN A MOMENT",
  description = "Capturing emotion, light, and narrative depth. Every image is color-graded with precision and crafted for lasting visual impact.",
  photos = defaultPhotos,
  model,
  media = "model",
  className,
}: PhotographyGalleryProps) {
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = photos.filter((p) => {
    if (activeCategory === "ALL") return true;
    if (activeCategory === "EDITORIAL") return p.category === "Editorial";
    if (activeCategory === "PORTRAIT") return p.category === "Portrait";
    if (activeCategory === "CINEMATIC STILLS") return p.category === "Cinematic Stills";
    return true;
  });

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : filteredPhotos.length - 1));
  }, [lightboxIndex, filteredPhotos.length]);

  const nextLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! < filteredPhotos.length - 1 ? prev! + 1 : 0));
  }, [lightboxIndex, filteredPhotos.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
      if (e.key === "ArrowRight") nextLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, prevLightbox, nextLightbox]);

  return (
    <section
      id={id}
      aria-label="Photography Portfolio"
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn(
        "relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground border-t border-neutral-900/80",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12">
        {/* Header & Functional Filters */}
        <div className="flex flex-col gap-4 border-b border-neutral-900 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
              <span className="inline-block size-1.5 rounded-full bg-[#c8102e]" />
              {counter}
            </div>
            <h2 className="text-[length:max(3rem,5.5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
              {headline}
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-neutral-400">
            {description}
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="mr-2 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
            FILTER //
          </span>
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-full border transition-all duration-300",
                  isActive
                    ? "border-[#c8102e] bg-[#c8102e] text-white"
                    : "border-neutral-800 bg-[#151515] text-neutral-400 hover:border-neutral-600 hover:text-white"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Photography Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {filteredPhotos.map((photo, index) => {
            let colSpan = "lg:col-span-6";
            if (photo.aspect === "portrait") colSpan = "lg:col-span-4";
            if (photo.aspect === "wide") colSpan = "lg:col-span-8";

            let aspectClass = "aspect-[4/5]";
            if (photo.aspect === "landscape") aspectClass = "aspect-[16/10]";
            if (photo.aspect === "wide") aspectClass = "aspect-[21/9]";

            return (
              <motion.div
                key={photo.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EXPO, delay: index * 0.1 }}
                className={cn(
                  "group relative cursor-pointer overflow-hidden border border-neutral-900 bg-[#151515] transition-colors hover:border-[#c8102e]/60",
                  colSpan
                )}
                onClick={() => openLightbox(index)}
              >
                {/* Photo Tile Image */}
                <div className={cn("relative w-full overflow-hidden bg-neutral-950", aspectClass)}>
                  <img
                    src={photo.imageSrc}
                    alt={photo.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover opacity-85 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />

                  {/* Placeholder Badge */}
                  <div className="absolute left-4 top-4 rounded border border-neutral-800 bg-[#080808]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    {photo.placeholderLabel || `${photo.category.toUpperCase()} PLACEHOLDER`}
                  </div>

                  {/* Expand Lightbox Button Overlay */}
                  <div className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-neutral-700 bg-[#080808]/80 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="size-4 text-[#ed1c24]" />
                  </div>
                </div>

                {/* Caption Bar */}
                <div className="flex flex-col justify-between border-t border-neutral-900 bg-[#151515] p-5 gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                      {photo.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                      JABRIL ROWE ARCHIVE
                    </span>
                  </div>
                  <h3 className="[font-family:var(--font-heading)] text-xl font-light uppercase tracking-wider text-neutral-100">
                    {photo.title}
                  </h3>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 3D Model Anchor */}
        {media === "model" && (
          <div data-model-anchor aria-hidden="true" className="pointer-events-none mx-auto size-24" />
        )}
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-[90vh] max-w-5xl flex-col overflow-hidden border border-neutral-800 bg-[#080808]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Lightbox Controls Header */}
              <div className="flex items-center justify-between border-b border-neutral-900 p-4 font-mono text-xs text-neutral-400">
                <span className="uppercase text-[#ed1c24] tracking-widest">
                  {filteredPhotos[lightboxIndex].category} // {lightboxIndex + 1} OF {filteredPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close Lightbox"
                  className="flex size-8 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 hover:border-[#c8102e] hover:text-white transition-colors"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Lightbox Main Image */}
              <div className="relative flex max-h-[70vh] items-center justify-center overflow-hidden bg-black p-2">
                <img
                  src={filteredPhotos[lightboxIndex].imageSrc}
                  alt={filteredPhotos[lightboxIndex].imageAlt}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={prevLightbox}
                  aria-label="Previous Image"
                  className="absolute left-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-800 bg-[#080808]/80 text-white hover:border-[#c8102e] transition-colors"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={nextLightbox}
                  aria-label="Next Image"
                  className="absolute right-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-800 bg-[#080808]/80 text-white hover:border-[#c8102e] transition-colors"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>

              {/* Lightbox Caption */}
              <div className="flex flex-col border-t border-neutral-900 bg-[#151515] p-5 gap-1">
                <h3 className="font-mono text-lg uppercase tracking-wider text-white">
                  {filteredPhotos[lightboxIndex].title}
                </h3>
                <p className="font-sans text-xs text-neutral-400">
                  {filteredPhotos[lightboxIndex].caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
