import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Play, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type FilmTile = {
  id: string;
  title: string;
  category: string;
  aspectRatio: string;
  description: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  videoSrc?: string;
  placeholderTag?: string;
};

type CinematographySectionProps = {
  id?: string;
  counter?: string;
  headline?: string;
  description?: string;
  films?: FilmTile[];
  featuredVideoSrc?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultFilms: FilmTile[] = [
  {
    id: "film-1",
    title: "Cinematic Motion Showreel",
    category: "Featured Reel",
    aspectRatio: "16:9 Widescreen",
    description: "Atmospheric narrative cuts, rhythmic camera motion, and intentional lighting design by Jabril Rowe.",
    thumbnailSrc: "https://img.b2bpic.net/free-photo/back-view-man-developing-photos_23-2149893822.jpg",
    thumbnailAlt: "Back view man developing photos",
    videoSrc: "https://videos.pexels.com/video-files/40923817/17497456_1280_720_60fps.mp4#_wi=1",
    placeholderTag: "FEATURED SHOWREEL // JABRIL ROWE ARCHIVE",
  },
  {
    id: "film-2",
    title: "Narrative & Commercial Motion",
    category: "Director's Cut",
    aspectRatio: "2.39:1 Anamorphic",
    description: "High-contrast visual storytelling crafted with cinematic depth and emotional focus.",
    thumbnailSrc: "https://img.b2bpic.net/free-photo/horror-scene-domestic-space_23-2151503684.jpg",
    thumbnailAlt: "Horror scene in domestic space",
    videoSrc: "https://videos.pexels.com/video-files/9032414/9032414-hd_1280_720_25fps.mp4",
    placeholderTag: "FILM PROJECT // JABRIL ROWE ARCHIVE",
  },
  {
    id: "film-3",
    title: "Documentary & Stills in Motion",
    category: "Documentary Project",
    aspectRatio: "16:9 Widescreen",
    description: "Authentic character portraits and observational documentary cinematography.",
    thumbnailSrc: "https://img.b2bpic.net/free-photo/close-up-reporter-preparing-interview_23-2149183605.jpg",
    thumbnailAlt: "Close up on reporter preparing for an interview",
    videoSrc: "https://videos.pexels.com/video-files/40923817/17497456_1280_720_60fps.mp4#_wi=2",
    placeholderTag: "DOCUMENTARY FRAME // JABRIL ROWE ARCHIVE",
  },
];

const EXPO = [0.19, 1, 0.22, 1] as const;

export default function CinematographySection({
  id = "films",
  counter = "02 // CINEMATOGRAPHY",
  headline = "STORIES IN MOTION",
  description = "Visual stories built on motion, pace, and conviction. Prioritizing genuine storytelling and atmospheric visuals.",
  films = defaultFilms,
  model,
  media = "model",
  className,
}: CinematographySectionProps) {
  const reduce = useReducedMotion();
  const [playingVideo, setPlayingVideo] = useState<{ src: string; title: string } | null>(null);

  const openVideo = (src: string, title: string) => {
    setPlayingVideo({ src, title });
  };

  const closeVideo = () => {
    setPlayingVideo(null);
  };

  return (
    <section
      id={id}
      aria-label="Cinematography & Films"
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn(
        "relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground border-t border-neutral-900/80",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4 border-b border-neutral-900 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
              <span className="flex items-center gap-1.5 rounded border border-[#c8102e]/60 bg-[#c8102e]/10 px-2 py-0.5">
                <span className="size-1.5 rounded-full bg-[#ed1c24] animate-pulse" />
                REC ●
              </span>
              <span>{counter}</span>
            </div>
            <h2 className="text-[length:max(3rem,5.5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
              {headline}
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-neutral-400">
            {description}
          </p>
        </div>

        {/* Project Tiles (16:9 Widescreen Layout) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {films.map((film, index) => {
            const isFeatured = index === 0;
            const colSpan = isFeatured ? "lg:col-span-12" : "lg:col-span-6";

            return (
              <motion.div
                key={film.id}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EXPO, delay: index * 0.15 }}
                className={cn(
                  "group relative overflow-hidden border border-neutral-900 bg-[#151515] transition-all duration-500 hover:border-[#c8102e]/70",
                  colSpan
                )}
              >
                {/* Widescreen Media Tile */}
                <div
                  className="relative aspect-video w-full cursor-pointer overflow-hidden bg-neutral-950"
                  onClick={() => film.videoSrc && openVideo(film.videoSrc, film.title)}
                >
                  <img
                    src={film.thumbnailSrc}
                    alt={film.thumbnailAlt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-95"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-85" />

                  {/* Red REC / Technical Reticle Corner Detail */}
                  <div className="absolute left-4 top-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                    <span className="rounded bg-[#080808]/90 px-2.5 py-1 border border-neutral-800 text-neutral-300">
                      {film.placeholderTag || "FILM PROJECT // JABRIL ROWE"}
                    </span>
                  </div>

                  <div className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-widest text-neutral-400 border border-neutral-800 bg-[#080808]/90 px-2 py-1">
                    {film.aspectRatio}
                  </div>

                  {/* Central Play Button */}
                  <div className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#c8102e]/90 text-white shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#ed1c24]">
                    <Play className="ml-1 size-7 fill-current" />
                  </div>
                </div>

                {/* Film Details Footer */}
                <div className="flex flex-col justify-between border-t border-neutral-900 bg-[#151515] p-6 lg:flex-row lg:items-center">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                      {film.category}
                    </span>
                    <h3 className="[font-family:var(--font-heading)] text-2xl font-light uppercase tracking-wider text-white">
                      {film.title}
                    </h3>
                    <p className="font-sans text-xs text-neutral-400 max-w-2xl mt-1">
                      {film.description}
                    </p>
                  </div>

                  {film.videoSrc && (
                    <button
                      type="button"
                      onClick={() => openVideo(film.videoSrc!, film.title)}
                      className="btn-secondary mt-4 lg:mt-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-neutral-800 rounded-full font-mono text-xs uppercase tracking-wider text-neutral-200 hover:border-[#c8102e] hover:text-white transition-colors"
                    >
                      <span>PLAY SHOWREEL</span>
                      <Play className="size-3 fill-current" />
                    </button>
                  )}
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

      {/* Video Modal Player */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
            onClick={closeVideo}
          >
            <div
              className="relative flex w-full max-w-4xl flex-col overflow-hidden border border-neutral-800 bg-[#080808]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header bar */}
              <div className="flex items-center justify-between border-b border-neutral-900 p-4 font-mono text-xs text-neutral-300">
                <span className="uppercase text-[#ed1c24]">
                  [REC ●] CINEMATIC PLAYBACK // {playingVideo.title}
                </span>
                <button
                  type="button"
                  onClick={closeVideo}
                  aria-label="Close Video"
                  className="flex size-8 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 hover:border-[#c8102e] hover:text-white transition-colors"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Video Player */}
              <div className="relative aspect-video w-full bg-black">
                <video
                  autoPlay
                  controls
                  loop
                  playsInline
                  src={playingVideo.src}
                  className="size-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
