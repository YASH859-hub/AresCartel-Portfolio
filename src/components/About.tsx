import { motion } from "motion/react";
import { DatabaseZap, Brain, LockKeyhole, Gauge, ShieldCheck, Compass } from "lucide-react";

const capabilities = [
  { title: "AI Infrastructure", description: "A resilient operating layer for data ingestion, model orchestration, and workflow automation.", icon: DatabaseZap },
  { title: "Knowledge Graph", description: "A shared semantic map of entities, relationships, and policy context across the enterprise.", icon: Compass },
  { title: "Enterprise AI", description: "Reasoning systems designed for regulated environments, with human-in-the-loop governance.", icon: Brain },
  { title: "Reasoning", description: "Agentic decision support that evaluates evidence, flags exceptions, and explains outcomes.", icon: Gauge },
  { title: "Security", description: "Role-aware access, auditability, and secure deployment patterns for mission-critical systems.", icon: LockKeyhole },
  { title: "Compliance", description: "Operational controls that align with financial regulations and internal risk standards.", icon: ShieldCheck },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-400">Trusted Financial Intelligence</p>
            <h3 className="mb-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Enterprise AI that understands how financial institutions actually operate.
            </h3>
            <p className="max-w-2xl text-lg leading-8 text-white/65">
              FinCore AI gives banks, insurers, fintechs, and capital markets firms a modern intelligence layer to unify fragmented systems and make faster, better-grounded decisions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-[32px] p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-white/8 bg-slate-950/40 p-5">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mb-2 text-lg font-semibold text-white">{item.title}</h4>
                    <p className="text-sm leading-7 text-white/58">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
