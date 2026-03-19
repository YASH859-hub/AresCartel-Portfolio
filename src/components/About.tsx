import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-blue-500 mb-6">Philosophy</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Execution <span className="text-white/40 italic font-serif">over</span> hype.
          </h3>
          <p className="text-xl text-white/60 leading-relaxed mb-8">
            At AresCartel, we don't just talk about the future of AI. We build the infrastructure that makes it possible. Our mission is to create systems that are not just intelligent, but autonomous and reliable.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-semibold mb-2">Vision</h4>
              <p className="text-sm text-white/40 leading-relaxed">
                A world where intelligence is a utility, seamlessly integrated into every layer of human endeavor.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Mission</h4>
              <p className="text-sm text-white/40 leading-relaxed">
                Developing the core protocols and engines that power the next generation of autonomous agents.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-square"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-violet-500/20 rounded-3xl blur-3xl opacity-50" />
          <div className="relative h-full w-full glass rounded-3xl overflow-hidden flex items-center justify-center p-12">
            <div className="relative w-full h-full border border-white/10 rounded-2xl flex items-center justify-center">
              {/* Abstract neural pattern representation */}
              <div className="absolute w-48 h-48 border border-blue-500/30 rounded-full animate-[ping_3s_linear_infinite]" />
              <div className="absolute w-32 h-32 border border-violet-500/30 rounded-full animate-[ping_2s_linear_infinite]" />
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                <div className="w-8 h-8 bg-black rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
