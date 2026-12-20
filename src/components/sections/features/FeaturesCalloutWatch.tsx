import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import WatchProductPhoto from "@/components/kit/WatchProductPhoto";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Item = { title: string; description: string };

type FeaturesCalloutWatchProps = {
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

const RAYS = [
  { x1: 50, y1: 0, x2: 50, y2: 100 },
  { x1: 8, y1: 50, x2: 41, y2: 50 },
  { x1: 50, y1: 50, x2: 18, y2: 0 },
  { x1: 50, y1: 50, x2: 80, y2: 0 },
  { x1: 50, y1: 50, x2: 25, y2: 100 },
  { x1: 50, y1: 50, x2: 78, y2: 100 },
];

const FeaturesCalloutWatch = ({
  script,
  title,
  items = [
    { title: "Refined Dial", description: "A clean, elegant dial designed for readability and timeless appeal" },
    { title: "Polished Hands", description: "Sleek hour and minute hands glide smoothly, complementing the overall design" },
    {
      title: "Premium Bezel",
      description: "The bezel adds depth and sophistication, highlighting the product’s contours and finish",
    },
  ],
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/37108235/pexels-photo-37108235.jpeg?auto=compress&w=1200",
  productImageAlt = "Watchmaker setting the hand of a chronograph dial",
  ariaLabel,
  className,
}: FeaturesCalloutWatchProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? items.map((item) => item.title).join(", ")}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden py-[var(--section-space)] text-foreground", className)}
    >
      <motion.svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        initial={reduce ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        className="pointer-events-none absolute inset-0 hidden h-full w-full text-foreground/10 lg:block"
      >
        {RAYS.map((ray, index) => (
          <motion.line
            key={index}
            {...ray}
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
            transition={{ duration: kit.slow, ease: [0.19, 1, 0.22, 1], delay: index * 0.06 }}
          />
        ))}
      </motion.svg>
      <div className="relative mx-auto grid w-[var(--container)] gap-[clamp(2.5rem,6vw,4rem)] lg:grid-cols-2 lg:items-center lg:gap-0">
        <div className="flex flex-col gap-[clamp(1.75rem,2.639vw,2.5rem)] lg:pl-[14%]">
          {(script || title) && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px 0px 0px" }}
              transition={{ duration: kit.slow, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-col"
            >
              {script && <p className="text-[length:var(--text-script)] leading-[0.9] text-accent [font-family:var(--font-accent)]">{script}</p>}
              {title && <h2 className="text-balance text-[length:var(--text-h2)]">{title}</h2>}
            </motion.div>
          )}
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px 0px 0px" }}
              transition={{ duration: kit.slow, ease: [0.19, 1, 0.22, 1], delay: index * 0.08 }}
              className="max-w-[16rem] lg:w-[clamp(11rem,14.583vw,15rem)] lg:max-w-none"
            >
              <p className="mb-[clamp(0.6875rem,0.764vw,0.75rem)] text-[length:max(0.75rem,0.8333vw)] leading-none text-foreground/40">
                {item.title}
              </p>
              <p className="text-[length:max(0.75rem,0.8333vw)] leading-[1.2]">{item.description}</p>
            </motion.div>
          ))}
        </div>
        {media === "model" ? (
          <div
            aria-hidden
            data-model-anchor
            className="relative mx-auto aspect-[4/5] w-full max-w-[28rem] lg:mx-0 lg:aspect-auto lg:max-w-none lg:h-[min(92svh,58rem)] lg:w-auto lg:mr-[calc(var(--container)/2-50vw)]"
          />
        ) : (
          <WatchProductPhoto
            imageSrc={productImageSrc}
            imageAlt={productImageAlt}
            className="relative mx-auto aspect-[4/5] w-full max-w-[28rem] rounded-none lg:mx-0 lg:aspect-auto lg:max-w-none lg:h-[min(92svh,58rem)] lg:w-auto lg:mr-[calc(var(--container)/2-50vw)]"
          />
        )}
      </div>
    </section>
  );
};

export default FeaturesCalloutWatch;
