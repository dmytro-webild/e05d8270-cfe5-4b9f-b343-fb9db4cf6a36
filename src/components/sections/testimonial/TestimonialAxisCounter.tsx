import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Testimonial = { quote: string; name: string; role?: string };

type TestimonialAxisCounterProps = {
  id?: string;
  script?: string;
  items?: Testimonial[];
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const defaultTestimonials: Testimonial[] = [
  {
    quote: "Jabril captured our brand vision with incredible emotion and cinematic flair.",
    name: "Ethan Ramirez",
    role: "Commercial Client",
  },
  {
    quote: "Every frame held intentional light and story. Undefined Visuals elevated our film.",
    name: "Lauren Patel",
    role: "Campaign Client",
  },
  {
    quote: "Working with Jabril was seamless. The final visual cut exceeded all expectations.",
    name: "Caleb Henderson",
    role: "Documentary Client",
  },
];

export default function TestimonialAxisCounter({
  id,
  script = "05 // CLIENT PERSPECTIVES",
  items = defaultTestimonials,
  model,
  media = "model",
  ariaLabel = "Client Testimonials",
  className,
}: TestimonialAxisCounterProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: items.length > 1, duration: 32 });
  const [current, setCurrent] = useState(0);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCurrent(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-10">
        <div className="flex flex-col items-center text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
            {script}
          </span>
          <h2 className="mt-3 text-[length:max(2.5rem,4.5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
            CLIENT PERSPECTIVES
          </h2>
        </div>

        <div className="relative mx-auto w-full max-w-3xl">
          <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
            <div className="flex touch-pan-y">
              {items.map((item, index) => (
                <div key={index} className="flex min-w-0 shrink-0 grow-0 basis-full flex-col items-center text-center p-6">
                  <blockquote className="text-xl font-light leading-relaxed text-neutral-200 lg:text-2xl font-sans">
                    “{item.quote}”
                  </blockquote>
                  <div className="mt-6 flex flex-col items-center gap-1">
                    <span className="font-mono text-sm uppercase tracking-wider text-[#ed1c24]">
                      {item.name}
                    </span>
                    {item.role && (
                      <span className="font-mono text-xs text-neutral-500">
                        {item.role}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-10 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 hover:border-[#c8102e] hover:text-white transition-colors"
              >
                ←
              </button>
              <span className="font-mono text-xs text-neutral-500">
                {pad(current + 1)} / {pad(items.length)}
              </span>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-10 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 hover:border-[#c8102e] hover:text-white transition-colors"
              >
                →
              </button>
            </div>
          )}
        </div>

        {/* 3D Model Anchor */}
        {media === "model" && (
          <div data-model-anchor aria-hidden="true" className="pointer-events-none mx-auto size-24" />
        )}
      </div>
    </section>
  );
}
