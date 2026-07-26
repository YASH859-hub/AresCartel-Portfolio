import { motion } from "motion/react";
import { Blocks, Sparkles, ScanSearch, MessageSquareQuote, KeyRound, Radar } from "lucide-react";

const modules = [
  { title: "AI Intelligence Layer", description: "Reasoning, retrieval, forecasting, and custom agent workflows for enterprise decisions.", icon: Sparkles },
  { title: "Knowledge Graph", description: "A semantic map that connects entities, relationships, policies, and obligations.", icon: Blocks },
  { title: "Entity Resolution", description: "Unifies identity and context across systems without compromising governance.", icon: ScanSearch },
  { title: "Reasoning Engine", description: "Explains conclusions and produces auditable, deterministic decision support.", icon: MessageSquareQuote },
  { title: "Financial Data Model", description: "A domain-specific ontology for transactions, risk, entities, and controls.", icon: Radar },
  { title: "Enterprise APIs", description: "Secure interfaces for internal apps, partner systems, and developer workflows.", icon: KeyRound },
];

export default function Team() {
  return (
    <section id="solutions" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-400">Core Platform</p>
          <h3 className="mb-6 text-4xl font-semibold text-white sm:text-5xl">The operating system for financial intelligence.</h3>
          <p className="mx-auto max-w-3xl text-lg leading-8 text-white/65">
            Every module is designed to work together so institutions can move from fragmented data to reliable action without sacrificing control.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[24px] border border-white/8 bg-slate-950/35 p-7"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="mb-3 text-xl font-semibold text-white">{item.title}</h4>
                <p className="text-sm leading-7 text-white/60">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
