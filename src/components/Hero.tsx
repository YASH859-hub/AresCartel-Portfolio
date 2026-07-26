import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ShieldCheck, Network, BrainCircuit } from "lucide-react";

const pillars = ["AI Infrastructure", "Knowledge Graph", "Enterprise AI"];

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 120]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#0A84FF" stopOpacity="0.25" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <motion.path
            d="M -100 220 Q 420 120 950 320 T 1900 220"
            stroke="url(#line-grad)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            style={{ willChange: "pathLength, opacity" }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M -80 520 Q 520 610 1040 420 T 2000 520"
            stroke="url(#line-grad)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            style={{ willChange: "pathLength, opacity" }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear", delay: 2 }}
          />
        </svg>
      </div>

      <div className="absolute left-1/2 top-1/4 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 h-[420px] w-[420px] rounded-full bg-sky-400/10 blur-[100px]" />

      <motion.div
        style={{ y: y1, opacity, willChange: "transform, opacity" }}
        className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 backdrop-blur-md"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">The AI Infrastructure Layer for Global Finance</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl"
          >
            The AI infrastructure layer for <span className="text-gradient-blue">global finance</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-2xl text-lg leading-8 text-white/65"
          >
            Helping financial institutions unify data, reason intelligently, and power AI-native decision making at enterprise scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#products"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-400"
            >
              Explore Platform
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-950/70 px-6 py-3.5 font-semibold text-white backdrop-blur-md transition-all hover:bg-slate-900/80"
            >
              Book a Demo
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="glass rounded-[32px] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-400">Enterprise Intelligence</p>
                <p className="mt-2 text-2xl font-semibold text-white">Financial systems, unified.</p>
              </div>
              <div className="rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-medium text-blue-300">Secure by design</div>
            </div>

            <div className="space-y-4">
              {pillars.map((item, index) => (
                <div key={item} className="flex items-center rounded-2xl border border-white/8 bg-slate-950/40 px-4 py-4">
                  <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                    {index === 0 ? <Network className="h-5 w-5" /> : index === 1 ? <BrainCircuit className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{item}</div>
                    <div className="text-sm text-white/55">Trusted reasoning across regulated financial workflows.</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <div className="h-12 w-[1px] bg-gradient-to-b from-white/20 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/35">Scroll</span>
      </motion.div>
    </section>
  );
}
