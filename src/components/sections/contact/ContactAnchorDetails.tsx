import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Detail = { label: string; value: string; href?: string };

type ContactAnchorDetailsProps = {
  id?: string;
  title?: string;
  script?: string;
  details?: Detail[];
  nameLabel?: string;
  emailLabel?: string;
  messageLabel?: string;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: { name: string; email: string; message: string }) => void;
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultDetails: Detail[] = [
  { label: "FOUNDER", value: "Jabril Rowe" },
  { label: "LOCATION", value: "Los Angeles & Worldwide" },
  { label: "INQUIRIES", value: "Available via form", href: "#contact" },
];

export default function ContactAnchorDetails({
  id,
  title = "LET'S CREATE",
  script = "06 // INQUIRIES & BOOKING",
  details = defaultDetails,
  nameLabel = "Your Name",
  emailLabel = "Email Address",
  messageLabel = "Project Brief & Details",
  submitText = "SEND INQUIRY",
  successText = "Thank you. Jabril will respond within 24 hours.",
  sendingText = "Sending inquiry...",
  errorText = "Something went wrong. Please try again.",
  onSubmit,
  model,
  media = "model",
  className,
}: ContactAnchorDetailsProps) {
  const form = useSiteForm((fields) =>
    onSubmit?.({ name: fields.name ?? "", email: fields.email ?? "", message: fields.message ?? "" })
  );

  const field =
    "w-full border-b border-neutral-800 bg-[#151515] px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-neutral-600 focus:border-[#ed1c24]";

  return (
    <section
      id={id}
      aria-label={title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:grid lg:grid-cols-12 lg:gap-16 lg:items-start">
        {/* Left Info Column */}
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
              {script}
            </span>
            <h2 className="text-[length:max(2.8rem,5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
              {title}
            </h2>
            <p className="mt-2 text-sm text-neutral-400 font-sans leading-relaxed">
              Ready to create something without limits? Tell us about your project, timeline, and vision.
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-neutral-900 pt-6">
            {details.map((item, index) => (
              <div key={index} className="flex flex-col gap-1">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">{item.label}</dt>
                <dd className="font-mono text-xs text-neutral-200">
                  {item.href ? (
                    <a href={item.href} className="hover:text-[#ed1c24] transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <form onSubmit={form.onSubmit} className="flex flex-col gap-6 border border-neutral-900 bg-[#151515] p-8">
            {form.honeypot}

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">{nameLabel}</span>
              <input name="name" type="text" required autoComplete="name" placeholder="John Doe" className={field} />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">{emailLabel}</span>
              <input name="email" type="email" required autoComplete="email" placeholder="" className={field} />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">{messageLabel}</span>
              <textarea name="message" rows={4} required placeholder="Describe your film or photography concept..." className={cn(field, "resize-none")} />
            </label>

            <div className="mt-2">
              {form.sent ? (
                <p role="status" className="font-mono text-xs text-[#ed1c24]">
                  {successText}
                </p>
              ) : (
                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary flex items-center justify-center gap-3 px-8 py-3.5 bg-[#c8102e] text-white rounded-full font-mono text-xs uppercase tracking-wider font-medium hover:bg-[#ed1c24] transition-colors disabled:opacity-50"
                >
                  <span>{form.sending ? sendingText : form.failed ? errorText : submitText}</span>
                  <span>→</span>
                </button>
              )}
            </div>
          </form>
        </div>

        {/* 3D Model Anchor */}
        {media === "model" && (
          <div data-model-anchor aria-hidden="true" className="pointer-events-none col-span-full mx-auto size-24" />
        )}
      </div>
    </section>
  );
}
