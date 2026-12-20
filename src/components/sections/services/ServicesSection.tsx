import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ServiceCard = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  ctaText?: string;
  ctaHref?: string;
};

type ServicesSectionProps = {
  id?: string;
  counter?: string;
  headline?: string;
  description?: string;
  services?: ServiceCard[];
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultServices: ServiceCard[] = [
  {
    id: "service-photo",
    title: "PHOTOGRAPHY",
    tagline: "Portraits, moments, and visual stories",
    description: "Capturing distinct character, raw emotion, and high-fashion editorial stills with intentional lighting and custom color grading.",
    features: [
      "Editorial & Portraiture",
      "Brand & Campaign Stills",
      "Intentional Color Grading",
      "Tailored Digital Deliverables",
    ],
    ctaText: "INQUIRE FOR PHOTOGRAPHY",
    ctaHref: "#contact",
  },
  {
    id: "service-video",
    title: "VIDEOGRAPHY",
    tagline: "Cinematic stories in motion",
    description: "Full-scale film direction and cinematography focusing on narrative depth, rhythmic motion pacing, and atmospheric visual tone.",
    features: [
      "Narrative & Commercial Motion",
      "Documentary & Music Films",
      "Cinematic Lighting & Camera Direction",
      "Master Digital File Delivery",
    ],
    ctaText: "INQUIRE FOR VIDEOGRAPHY",
    ctaHref: "#contact",
  },
  {
    id: "service-creative",
    title: "CREATIVE PRODUCTION",
    tagline: "Concept, direction, and post-production",
    description: "End-to-end creative leadership for clients needing unified vision across both photography and film executions.",
    features: [
      "Visual Concept & Storyboarding",
      "Creative & Art Direction",
      "Combined Photo & Film Production",
      "Post-Production & Editorial Cut",
    ],
    ctaText: "INQUIRE FOR PRODUCTION",
    ctaHref: "#contact",
  },
];

const EXPO = [0.19, 1, 0.22, 1] as const;

export default function ServicesSection({
  id = "services",
  counter = "04 // SERVICES",
  headline = "OUR SERVICES",
  description = "Tailored visual solutions built for emotional impact and aesthetic rigor. Inquire for scope and availability.",
  services = defaultServices,
  model,
  media = "model",
  className,
}: ServicesSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id={id}
      aria-label="Our Services"
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn(
        "relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground border-t border-neutral-900/80",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-3 text-center items-center">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
            <span className="inline-block size-1.5 rounded-full bg-[#c8102e]" />
            {counter}
          </div>
          <h2 className="text-[length:max(3rem,5.5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
            {headline}
          </h2>
          <p className="max-w-lg font-sans text-sm leading-relaxed text-neutral-400">
            {description}
          </p>
        </div>

        {/* 3 Polished Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EXPO, delay: index * 0.15 }}
              className="flex flex-col justify-between border border-neutral-900 bg-[#151515] p-8 transition-colors duration-500 hover:border-[#c8102e]/70"
            >
              <div>
                <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                    SERVICE 0{index + 1} //
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    JABRIL ROWE
                  </span>
                </div>

                <h3 className="mt-4 [font-family:var(--font-heading)] text-2xl font-light uppercase tracking-wider text-white">
                  {service.title}
                </h3>

                <p className="mt-1 font-mono text-xs uppercase tracking-wide text-[#ed1c24]">
                  {service.tagline}
                </p>

                <p className="mt-4 font-sans text-xs text-neutral-400 leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-6 flex flex-col gap-2.5 border-t border-neutral-900/80 pt-4">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5 font-mono text-xs text-neutral-300">
                      <span className="size-1.5 rounded-full bg-[#c8102e]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-900">
                <a
                  href={service.ctaHref || "#contact"}
                  className="btn-secondary flex w-full items-center justify-center gap-2 py-3 border border-neutral-800 rounded-full text-xs font-mono uppercase tracking-wider text-neutral-200 hover:border-[#c8102e] hover:bg-[#c8102e] hover:text-white transition-colors duration-300"
                >
                  <span>{service.ctaText || "INQUIRE FOR AVAILABILITY"}</span>
                  <span>→</span>
                </a>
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
