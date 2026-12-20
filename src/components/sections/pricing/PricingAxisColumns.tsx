import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServicePlan = {
  name: string;
  price: string;
  description?: string;
  features?: string[];
  button?: { text: string; href: string };
};

type PricingAxisColumnsProps = {
  id?: string;
  counter?: string;
  title?: string;
  description?: string;
  items?: ServicePlan[];
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultServices: ServicePlan[] = [
  {
    name: "Photography",
    price: "Inquire",
    description: "High-fashion editorial, portraits, and studio stills.",
    features: ["Stills composed with intention", "Bespoke color grading", "High-resolution deliverables"],
    button: { text: "Start Project", href: "#contact" },
  },
  {
    name: "Film & Motion",
    price: "Inquire",
    description: "Cinematic film production, commercial spots, and director's cuts.",
    features: ["High-resolution RAW capture", "Concept development to final cut", "Sound design & mix"],
    button: { text: "Start Project", href: "#contact" },
  },
  {
    name: "Creative Suite",
    price: "Custom",
    description: "Comprehensive photo & film direction for flagship brand stories.",
    features: ["Complete photo & video package", "Art & Creative Direction", "Full production & licensing"],
    button: { text: "Start Project", href: "#contact" },
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;

export default function PricingAxisColumns({
  id,
  counter = "04 // SERVICES & RATES",
  title = "PRODUCTION PACKAGES",
  description = "Tailored creative packages built for visual impact. Inquire for custom scope and availability.",
  items = defaultServices,
  model,
  media = "model",
  className,
}: PricingAxisColumnsProps) {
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
          <p className="mt-4 max-w-lg text-sm text-neutral-400 font-sans leading-relaxed">
            {description}
          </p>
        </div>

        {/* Services Columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {items.map((service, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: index * 0.15 }}
              className="flex flex-col justify-between border border-neutral-900 bg-[#151515] p-8 transition-colors hover:border-[#c8102e]/60"
            >
              <div>
                <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                    0{index + 1} // {service.name}
                  </span>
                  <span className="font-mono text-sm uppercase text-[#ed1c24]">
                    {service.price}
                  </span>
                </div>

                {service.description && (
                  <p className="mt-4 text-xs text-neutral-400 font-sans leading-relaxed">
                    {service.description}
                  </p>
                )}

                {service.features && (
                  <ul className="mt-6 flex flex-col gap-3">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 font-mono text-xs text-neutral-300">
                        <span className="size-1 rounded-full bg-[#c8102e]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {service.button && (
                <div className="mt-8 pt-6 border-t border-neutral-900">
                  <a
                    href={service.button.href}
                    className="btn-secondary flex w-full items-center justify-center py-2.5 border border-neutral-800 text-xs font-mono uppercase tracking-wider text-neutral-200 hover:border-[#c8102e] hover:text-white transition-colors"
                  >
                    {service.button.text}
                  </a>
                </div>
              )}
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
