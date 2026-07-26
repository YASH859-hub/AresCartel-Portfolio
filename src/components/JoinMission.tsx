import { motion } from "motion/react";
import { ArrowRight, Mail, Building2 } from "lucide-react";

export default function JoinMission() {
  return (
    <section id="contact" className="relative px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-5xl overflow-hidden rounded-[40px] border border-white/10 bg-slate-950/40 p-8 shadow-2xl shadow-blue-950/20 sm:p-12"
      >
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-400">Contact</p>
            <h3 className="mb-6 text-4xl font-semibold text-white sm:text-5xl">See how FinCore AI can support your institution.</h3>
            <p className="max-w-2xl text-lg leading-8 text-white/65">
              From treasury and risk to client servicing and compliance, FinCore AI helps financial organizations move from fragmented insight to confident action.
            </p>
          </div>

          <div className="rounded-[24px] border border-white/8 bg-slate-950/70 p-7 backdrop-blur-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">FinCore AI</p>
                <p className="text-sm text-white/55">Enterprise AI for global finance</p>
              </div>
            </div>
            <a href="mailto:hello@fincore.ai" className="mb-4 flex items-center gap-3 text-white/80 transition-colors hover:text-white">
              <Mail className="h-4 w-4" />
              hello@fincore.ai
            </a>
            <a href="#top" className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-3 font-semibold text-white transition-all hover:bg-blue-400">
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
