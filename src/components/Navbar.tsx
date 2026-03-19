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
    
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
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
      className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
        scrolled ? "py-4" : "py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 ${
          scrolled ? "glass-dark border border-white/10 shadow-2xl" : "bg-transparent border border-transparent"
        }`}>
          <a href="/" className="text-xl font-bold tracking-tighter">
            AresCartel
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-white/60 hover:text-white transition-colors">About</a>
            <a href="#products" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Products</a>
            <a href="#team" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Team</a>
            <a href="#vision" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Vision</a>
          </div>

          <a 
            href="#join"
            className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:scale-105 active:scale-95 transition-all"
          >
            Join Mission
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
