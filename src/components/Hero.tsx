import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import CinematicVideo from "./CinematicVideo";

const PRINCIPLES = [
  { index: "01", label: "Real-time Infrastructure" },
  { index: "02", label: "Unified Financial Intelligence" },
  { index: "03", label: "Institution-controlled Deployment" },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const skip = Boolean(prefersReducedMotion);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505] pt-[94px]"
    >
      {/* Layered Cinematic Black-and-Red Video + Scrim */}
      <CinematicVideo variant="hero" includeFilterDefinition />

      {/* Main Left-Aligned Editorial Composition (Left 55-60% Typography, Right 40-45% Video) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 items-center py-14 lg:py-16">
        <div className="hero-content w-full lg:max-w-[900px]">
          {/* Eyebrow with crimson horizontal bar */}
          <motion.p
            initial={skip ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: skip ? 0 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="eyebrow mb-8"
          >
            01 / ENTERPRISE FINANCIAL INTELLIGENCE
          </motion.p>

          {/* Line-by-Line Masked Headline Reveal */}
          <h1 className="hero-title mb-8">
            <span className="headline-line">
              <motion.span
                className="headline-line-inner"
                initial={skip ? false : { y: "120%", opacity: 0.01 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: skip ? 0 : 0.34,
                  ease: [0.22, 0.85, 0.24, 1],
                }}
              >
                The AI infrastructure
              </motion.span>
            </span>

            <span className="headline-line">
              <motion.span
                className="headline-line-inner"
                initial={skip ? false : { y: "120%", opacity: 0.01 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: skip ? 0 : 0.44,
                  ease: [0.22, 0.85, 0.24, 1],
                }}
              >
                layer for{" "}
                <span className="text-[#A3A3A3]">global finance.</span>
              </motion.span>
            </span>
          </h1>

          {/* Supporting Description */}
          <motion.p
            initial={skip ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: skip ? 0 : 0.74,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-10 max-w-[540px] font-display text-[16px] font-normal leading-[1.65] text-[#A3A3A3] sm:text-[18px]"
          >
            Unifying financial data, intelligence and decision systems within the infrastructure of financial institutions.
          </motion.p>

          {/* Monochromatic Industrial Action Buttons */}
          <motion.div
            initial={
              skip
                ? false
                : { opacity: 0, clipPath: "inset(0 100% 0 0)" }
            }
            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            transition={{
              duration: 0.7,
              delay: skip ? 0 : 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#platform"
              className="btn-primary text-[15px] tracking-[-0.01em] sm:text-[16px] whitespace-nowrap"
            >
              <span>Explore Platform</span>
              <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="btn-secondary text-[15px] tracking-[-0.01em] sm:text-[16px] whitespace-nowrap"
            >
              <span>Book a Demo</span>
              <ArrowUpRight
                className="btn-arrow h-4 w-4 text-[#A3A3A3]"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Technical Principles Strip */}
      <div className="relative z-10 w-full border-t border-white/[0.12] bg-[#050505]/70 backdrop-blur-[2px]">
        <div className="editorial-container grid grid-cols-1 sm:grid-cols-3">
          {PRINCIPLES.map((item, idx) => (
            <div
              key={item.index}
              className="relative flex flex-col justify-between py-5 sm:py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 border-b border-white/[0.08] last:border-b-0 sm:border-b-0"
            >
              {idx > 0 && (
                <motion.span
                  aria-hidden="true"
                  initial={skip ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: skip ? 0 : 0.98 + idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="hidden sm:block absolute left-0 top-3 bottom-3 w-[1px] origin-top bg-white/[0.12]"
                />
              )}

              <motion.span
                initial={skip ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: skip ? 0 : 1.04 + idx * 0.05,
                  ease: [0.25, 1, 0.5, 1],
                }}
                className="font-mono-tech mb-2 text-[11px] tracking-[0.16em] text-[#737373]"
              >
                {item.index}
              </motion.span>

              <motion.span
                initial={skip ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: skip ? 0 : 1.1 + idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-[15px] font-medium tracking-[-0.015em] text-[#F5F5F5] md:text-[16px]"
              >
                {item.label}
              </motion.span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
