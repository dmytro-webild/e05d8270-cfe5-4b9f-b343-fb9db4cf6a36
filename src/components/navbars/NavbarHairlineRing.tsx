import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";

type NavLink = { text: string; href: string };
type Button = { text: string; href: string };

type NavbarHairlineRingProps = {
  brand?: string;
  logoSrc?: string;
  links?: NavLink[];
  button?: Button;
};

const defaultLinks: NavLink[] = [
  { text: "Work", href: "#work" },
  { text: "Jabril", href: "#jabril" },
  { text: "Photography", href: "#photography" },
  { text: "Films", href: "#films" },
  { text: "Process", href: "#process" },
  { text: "Services", href: "#services" },
  { text: "Contact", href: "#contact" },
];

const EASE = [0.19, 1, 0.22, 1] as const;

export default function NavbarHairlineRing({
  brand = "UNDEFINED VISUALS",
  logoSrc,
  links = defaultLinks,
  button = { text: "LET'S CREATE", href: "#contact" },
}: NavbarHairlineRingProps) {
  const reduce = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <motion.nav
      aria-label="Main Navigation"
      initial={reduce ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-neutral-900/80 bg-[#080808]/90 backdrop-blur-md text-foreground"
    >
      <div className="mx-auto flex h-20 w-[var(--container)] items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a href="#hero" onClick={closeMenu} className="flex shrink-0 items-center gap-2 group">
          {logoSrc ? (
            <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-5 w-auto object-contain" />
          ) : (
            <span className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-foreground transition-colors group-hover:text-[#ed1c24]">
              {brand}
            </span>
          )}
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link, i) => (
            <li key={i}>
              <a
                href={link.href}
                className="font-mono text-xs uppercase tracking-widest text-neutral-400 transition-colors duration-300 hover:text-white"
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          {button && (
            <a
              href={button.href}
              className="btn-primary hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#c8102e] text-white rounded-full font-mono text-xs uppercase tracking-wider font-medium hover:bg-[#ed1c24] transition-colors"
            >
              <span>{button.text}</span>
            </a>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white lg:hidden"
          >
            {isOpen ? <X className="size-5 text-[#ed1c24]" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden border-t border-neutral-900 bg-[#080808] px-[var(--gutter)] py-8 lg:hidden"
          >
            <ul className="flex flex-col gap-6">
              {links.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block font-mono text-base uppercase tracking-widest text-neutral-300 transition-colors hover:text-[#ed1c24]"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>

            {button && (
              <div className="mt-8 border-t border-neutral-900 pt-6">
                <a
                  href={button.href}
                  onClick={closeMenu}
                  className="btn-primary flex w-full items-center justify-center py-3 bg-[#c8102e] text-white rounded-full font-mono text-xs uppercase tracking-wider font-medium hover:bg-[#ed1c24]"
                >
                  {button.text}
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
