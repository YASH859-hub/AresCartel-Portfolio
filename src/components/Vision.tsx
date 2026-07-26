import { motion } from "motion/react";

const comparison = [
  { title: "Disconnected Data", traditional: "Siloed systems and fragmented records create delay and ambiguity.", fincore: "Unified intelligence layers connect the enterprise in real time." },
  { title: "Manual Decisions", traditional: "Analysts rely on static reports and reactive workflows.", fincore: "Reasoning engines support guided decisions with explainable context." },
  { title: "Static Reports", traditional: "Insights arrive too late to be operationally useful.", fincore: "Live, event-driven intelligence powers immediate action." },
  { title: "Legacy Infrastructure", traditional: "Rigid systems make transformation slow and expensive.", fincore: "Modern APIs, secure orchestration, and governed automation accelerate change." },
];

export default function Vision() {
  return (
    <section id="why" className="relative overflow-hidden px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-400">Why FinCore AI</p>
          <h3 className="mb-6 text-4xl font-semibold text-white sm:text-5xl">Built for the next era of financial infrastructure.</h3>
          <p className="mx-auto max-w-3xl text-lg leading-8 text-white/65">
            The future of banking is not more dashboards. It is a governed intelligence layer that can reason across systems, data, and policy.
          </p>
        </div>

        <div className="glass overflow-hidden rounded-[32px] border border-white/8">
          <div className="grid border-b border-white/8 md:grid-cols-[0.7fr_1fr_1fr]">
            <div className="border-r border-white/8 bg-slate-950/40 p-6 text-sm font-semibold uppercase tracking-[0.25em] text-white/50">Capability</div>
            <div className="border-r border-white/8 bg-slate-950/40 p-6 text-sm font-semibold uppercase tracking-[0.25em] text-white/50">Traditional Banking Systems</div>
            <div className="bg-slate-950/40 p-6 text-sm font-semibold uppercase tracking-[0.25em] text-white/50">FinCore AI</div>
          </div>

          {comparison.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`grid md:grid-cols-[0.7fr_1fr_1fr] ${index !== comparison.length - 1 ? "border-b border-white/8" : ""}`}
            >
              <div className="border-r border-white/8 bg-slate-950/20 p-6 text-lg font-semibold text-white">{item.title}</div>
              <div className="border-r border-white/8 p-6 text-sm leading-7 text-white/60">{item.traditional}</div>
              <div className="p-6 text-sm leading-7 text-blue-200">{item.fincore}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 rounded-[32px] border border-white/8 bg-slate-950/35 p-8 sm:p-10"
        >
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-400">Vision</p>
          <h4 className="mb-4 text-3xl font-semibold text-white">The future of financial intelligence.</h4>
          <p className="max-w-3xl text-lg leading-8 text-white/65">
            We are building the operating layer that will allow banks and financial institutions to think faster, act with confidence, and scale AI responsibly across every critical workflow.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
