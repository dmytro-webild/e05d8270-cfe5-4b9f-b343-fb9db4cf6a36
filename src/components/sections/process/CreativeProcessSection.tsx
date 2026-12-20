import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ProcessStage = {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

type CreativeProcessSectionProps = {
  id?: string;
  counter?: string;
  headline?: string;
  stages?: ProcessStage[];
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultStages: ProcessStage[] = [
  {
    step: "01",
    title: "DISCOVER",
    subtitle: "Understand the story",
    description: "Every visual starts with listening. We analyze your creative vision, core themes, tone, and character narrative to define the exact visual direction before stepping on set.",
    imageSrc: "https://img.b2bpic.net/free-photo/private-detective-analyzing-suspect-evidence-laptop-computer-working-late-night-criminal-investigations-with-police-officer-overworked-investigators-checking-victim-report_482257-62996.jpg",
    imageAlt: "Private detective analyzing suspect evidence on laptop computer, working late at night at criminal investigations with p",
  },
  {
    step: "02",
    title: "CREATE",
    subtitle: "Shoot with intention",
    description: "On set, every movement, frame composition, light placement, and camera angle is chosen with purpose. We capture authentic, unscripted emotion alongside meticulous direction.",
    imageSrc: "https://img.b2bpic.net/free-photo/man-filming-with-professional-camera-new-movie_23-2149066387.jpg",
    imageAlt: "Man filming with a professional camera for a new movie",
  },
  {
    step: "03",
    title: "REFINE",
    subtitle: "Edit and deliver",
    description: "Post-production is where the narrative comes alive. Precision editorial cutting, bespoke color grading, atmospheric sound design, and master delivery formats tailored to your release.",
    imageSrc: "https://img.b2bpic.net/free-photo/videographer-editor-creates-ai-art-materials-using-text-video-software_482257-126484.jpg",
    imageAlt: "Videographer editor creates AI art materials using text to video software",
  },
];

const EXPO = [0.19, 1, 0.22, 1] as const;

export default function CreativeProcessSection({
  id = "process",
  counter = "03 // CREATIVE PROCESS",
  headline = "FROM VISION TO FRAME",
  stages = defaultStages,
  model,
  media = "model",
  className,
}: CreativeProcessSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id={id}
      aria-label="Creative Process: From Vision to Frame"
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn(
        "relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground border-t border-neutral-900/80",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-14">
        {/* Header */}
        <div className="flex flex-col gap-3 text-center items-center">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
            <span className="inline-block size-1.5 rounded-full bg-[#c8102e]" />
            {counter}
          </div>
          <h2 className="text-[length:max(3rem,5.5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
            {headline}
          </h2>
        </div>

        {/* 3 Stages Horizontal/Grid Cards with Red Progress Lines */}
        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-8">
          {/* Subtle Horizontal Red Connecting Line on Desktop */}
          <div className="pointer-events-none absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-12 bg-neutral-900 md:block">
            <div className="h-full w-full bg-gradient-to-r from-[#c8102e]/60 via-[#ed1c24]/30 to-[#c8102e]/60" />
          </div>

          {stages.map((stage, index) => (
            <motion.div
              key={stage.step}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EXPO, delay: index * 0.18 }}
              className="group relative flex flex-col justify-between border border-neutral-900 bg-[#151515] transition-all duration-500 hover:border-[#c8102e]/70"
            >
              {/* Media Imagery Placeholder */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                <img
                  src={stage.imageSrc}
                  alt={stage.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-95"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-85" />

                {/* Stage Step Red Badge */}
                <div className="absolute left-4 top-4 flex items-center gap-2 border border-[#c8102e]/60 bg-[#080808]/90 px-3 py-1 font-mono text-xs uppercase tracking-widest text-white">
                  <span className="size-1.5 rounded-full bg-[#ed1c24]" />
                  <span>STAGE {stage.step}</span>
                </div>
              </div>

              {/* Content Block */}
              <div className="flex flex-col gap-3 p-6">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                  <h3 className="[font-family:var(--font-heading)] text-2xl font-light uppercase tracking-wider text-white">
                    {stage.title}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#ed1c24]">
                    {stage.subtitle}
                  </span>
                </div>

                <p className="font-sans text-xs text-neutral-400 leading-relaxed mt-1">
                  {stage.description}
                </p>
              </div>

              {/* Understated Red Progress Line on Card Bottom */}
              <div className="h-1 w-full bg-neutral-900">
                <div
                  className="h-full bg-[#c8102e] transition-all duration-500 group-hover:bg-[#ed1c24]"
                  style={{ width: `${((index + 1) / stages.length) * 100}%` }}
                />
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
