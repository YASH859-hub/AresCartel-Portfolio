import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{ willChange: "transform" }}
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${scrolled ? "py-4" : "py-8"}`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-300 ${scrolled ? "glass-dark border border-white/10 shadow-2xl" : "border border-transparent bg-transparent"}`}>
          <a href="#top" className="text-xl font-semibold tracking-tight text-white">
            FinCore AI
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#about" className="text-sm font-medium text-white/65 transition-colors hover:text-white">Platform</a>
            <a href="#products" className="text-sm font-medium text-white/65 transition-colors hover:text-white">Solutions</a>
            <a href="#why" className="text-sm font-medium text-white/65 transition-colors hover:text-white">Why FinCore</a>
            <a href="#contact" className="text-sm font-medium text-white/65 transition-colors hover:text-white">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-400 active:scale-95"
          >
            Book a Demo
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
