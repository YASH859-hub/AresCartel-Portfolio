import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import CinematicVideo from "./CinematicVideo";

const NAV_LINKS = [
  { index: "01", label: "Platform", href: "#platform" },
  { index: "02", label: "Solutions", href: "#solutions" },
  { index: "03", label: "Why FinCore", href: "#why" },
  { index: "04", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const skip = Boolean(prefersReducedMotion);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      const focusTimer = window.setTimeout(() => {
        firstMobileLinkRef.current?.focus();
      }, 60);

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMobileOpen(false);
        }
      };
      window.addEventListener("keydown", onKeyDown);

      return () => {
        window.clearTimeout(focusTimer);
        window.removeEventListener("keydown", onKeyDown);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
    }
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] h-[88px] md:h-[94px] transition-colors duration-300 ${
          scrolled
            ? "bg-[#050505]/88 backdrop-blur-md border-b border-white/[0.08]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="editorial-container flex h-full items-center justify-between gap-8">
          {/* Zone 1: Clean FinCore AI Wordmark (0.00s) */}
          <motion.a
            href="#top"
            initial={skip ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[17px] font-semibold tracking-[-0.03em] text-[#F5F5F5] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            FinCore AI
          </motion.a>

          {/* Zone 2: Center Manrope Navigation (0.12s staggered) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-12"
          >
            {NAV_LINKS.map((item, idx) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={skip ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: skip ? 0 : 0.12 + idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display group relative py-2 text-[14px] font-medium text-[#A3A3A3] transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-[1px] origin-left scale-x-0 bg-white/70 transition-transform duration-200 group-hover:scale-x-100"
                />
              </motion.a>
            ))}
          </nav>

          {/* Zone 3: Monochromatic Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-4 shrink-0">
            <motion.a
              href="#contact"
              initial={
                skip
                  ? false
                  : { opacity: 0, clipPath: "inset(0 100% 0 0)" }
              }
              animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
              transition={{
                duration: 0.7,
                delay: skip ? 0 : 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="btn-primary hidden md:inline-flex !py-[11px] !px-[18px] text-[13px] tracking-[-0.01em] whitespace-nowrap shrink-0"
            >
              <span>Book a Demo</span>
              <ArrowUpRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
            </motion.a>

            {/* Mobile Hamburger Button (44px+ touch target) */}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="relative z-[120] flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-[4px] border border-white/[0.14] bg-[#050505]/80 text-[#F5F5F5] transition-colors hover:border-white/30 md:hidden cursor-pointer"
            >
              <span
                className={`block h-[1.5px] w-5 bg-[#F5F5F5] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  mobileOpen ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-[#F5F5F5] transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-[#F5F5F5] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  mobileOpen ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Monochromatic Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={skip ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#050505] px-6 pb-10 pt-28 md:hidden"
          >
            <CinematicVideo variant="subtle" />

            <div className="relative z-10 flex flex-col">
              <p className="eyebrow mb-6">MENU</p>

              <nav
                aria-label="Mobile links"
                className="divide-y divide-white/[0.08] border-y border-white/[0.08]"
              >
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    onClick={handleLinkClick}
                    initial={skip ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: skip ? 0 : 0.08 + idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex min-h-[64px] items-center justify-between py-4 text-[#F5F5F5] transition-colors hover:text-white"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono-tech text-[12px] text-[#737373] transition-colors group-hover:text-[#C81B1C]">
                        {item.index}
                      </span>
                      <span className="font-display text-[28px] font-medium tracking-[-0.03em]">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#737373] transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-[#F5F5F5]"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </nav>
            </div>

            <motion.div
              initial={skip ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: skip ? 0 : 0.32,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 flex flex-col gap-5"
            >
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="btn-primary w-full justify-between"
              >
                <span>Book a Demo</span>
                <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </a>
              <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#737373]">
                <span>FINCORE AI</span>
                <span>hello@fincore.ai</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
