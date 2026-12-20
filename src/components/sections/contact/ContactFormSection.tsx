import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ContactDetail = {
  label: string;
  value: string;
  note?: string;
};

type ContactFormSectionProps = {
  id?: string;
  counter?: string;
  headline?: string;
  description?: string;
  details?: ContactDetail[];
  model?: ModelChapter;
  media?: "model" | "image";
  className?: string;
};

const defaultDetails: ContactDetail[] = [
  { label: "FOUNDER & DIRECTOR", value: "Jabril Rowe" },
  { label: "PRIMARY INQUIRIES", value: "Form submission below", note: "Responds within 24 hours" },
  { label: "STUDIO EMAIL", value: "[Email address needed — contact via form]", note: "Pending client confirmation" },
  { label: "LOCATION", value: "Los Angeles & Worldwide", note: "Available for international travel" },
];

export default function ContactFormSection({
  id = "contact",
  counter = "05 // INQUIRIES & BOOKING",
  headline = "YOUR STORY STARTS HERE",
  description = "Ready to create visual imagery without limits? Fill out the form below with your project concept, target dates, and scope.",
  details = defaultDetails,
  model,
  media = "model",
  className,
}: ContactFormSectionProps) {
  const form = useSiteForm();

  const fieldInputClass =
    "w-full border-b border-neutral-800 bg-[#151515] px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-neutral-600 focus:border-[#ed1c24]";

  return (
    <section
      id={id}
      aria-label="Contact and Booking Form"
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn(
        "relative overflow-hidden bg-[#080808] py-[var(--section-space)] text-foreground border-t border-neutral-900/80",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:grid lg:grid-cols-12 lg:gap-16 lg:items-start">
        {/* Left Info Column */}
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-[#ed1c24]">
              <span className="inline-block size-1.5 rounded-full bg-[#c8102e]" />
              {counter}
            </div>
            <h2 className="text-[length:max(3rem,5.5vw)] font-light leading-none uppercase tracking-tight [font-family:var(--font-heading)]">
              {headline}
            </h2>
            <p className="font-sans text-sm leading-relaxed text-neutral-400 mt-2">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-6 border-t border-neutral-900 pt-6">
            {details.map((item, index) => (
              <div key={index} className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#ed1c24]">
                  {item.label}
                </span>
                <span className="font-mono text-sm text-neutral-200">
                  {item.value}
                </span>
                {item.note && (
                  <span className="font-mono text-[10px] text-neutral-500">
                    // {item.note}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <form
            onSubmit={form.onSubmit}
            className="flex flex-col gap-6 border border-neutral-900 bg-[#151515] p-8 transition-colors hover:border-[#c8102e]/60"
          >
            {form.honeypot}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Full Name */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-300">
                  YOUR NAME <span className="text-[#ed1c24]">*</span>
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Full Name"
                  className={fieldInputClass}
                />
              </label>

              {/* Email */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-300">
                  EMAIL ADDRESS <span className="text-[#ed1c24]">*</span>
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder=""
                  className={fieldInputClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Phone (Optional) */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  PHONE NUMBER (OPTIONAL)
                </span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder=""
                  className={fieldInputClass}
                />
              </label>

              {/* Service Selection */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-300">
                  SERVICE INTEREST <span className="text-[#ed1c24]">*</span>
                </span>
                <select
                  name="service"
                  required
                  className={cn(fieldInputClass, "cursor-pointer text-neutral-200 bg-[#151515]")}
                >
                  <option value="Photography">Photography Stills & Editorial</option>
                  <option value="Videography">Videography & Cinematography</option>
                  <option value="Creative Production">Full Creative Production</option>
                  <option value="Custom Scope">Custom Scope / Direct Inquiry</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Target Project Date (Optional) */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  PROJECT DATE / TIMELINE (OPTIONAL)
                </span>
                <input
                  name="projectDate"
                  type="text"
                  placeholder="e.g. Q3 2026 / October 15"
                  className={fieldInputClass}
                />
              </label>

              {/* Estimated Budget Range (Optional) */}
              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  ESTIMATED BUDGET (OPTIONAL)
                </span>
                <input
                  name="budget"
                  type="text"
                  placeholder="Inquire for custom quote"
                  className={fieldInputClass}
                />
              </label>
            </div>

            {/* Project Details */}
            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-300">
                PROJECT DETAILS & VISION <span className="text-[#ed1c24]">*</span>
              </span>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Describe your story, production location, deliverables, and creative goals..."
                className={cn(fieldInputClass, "resize-none")}
              />
            </label>

            {/* Submit & Status Messages */}
            <div className="mt-2 flex flex-col gap-3">
              {form.sent ? (
                <div role="status" className="border border-[#c8102e] bg-[#c8102e]/10 p-4 font-mono text-xs text-white">
                  ✓ THANK YOU. JABRIL ROWE WILL REVIEW YOUR INQUIRY AND RESPOND PROMPTLY.
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary flex items-center justify-center gap-3 bg-[#c8102e] px-8 py-4 font-mono text-xs font-medium uppercase tracking-wider text-white rounded-full transition-transform duration-300 hover:scale-[1.02] hover:bg-[#ed1c24] disabled:opacity-50"
                >
                  <span>
                    {form.sending
                      ? "TRANSMITTING INQUIRY..."
                      : form.failed
                      ? "SUBMISSION ISSUE — CLICK TO RETRY"
                      : "SUBMIT INQUIRY TO JABRIL"}
                  </span>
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
