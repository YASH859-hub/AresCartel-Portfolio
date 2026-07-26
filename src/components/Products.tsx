import { motion } from "motion/react";
import { ArrowRight, Database, Workflow, Shield, Bot, Cpu, Layers3 } from "lucide-react";

const architecture = [
  { title: "Financial Systems", description: "Core banking, payments, trading, and insurance data sources." },
  { title: "Data Normalization", description: "Context-aware pipelines transform fragmented records into a coherent model." },
  { title: "Knowledge Graph", description: "Domain relationships and policy-aware entities become a single intelligence layer." },
  { title: "AI Intelligence Layer", description: "Reasoning, retrieval, forecasting, and agent orchestration run in one place." },
  { title: "Enterprise APIs", description: "Secure interfaces expose intelligence to workflows, applications, and partners." },
  { title: "Business Applications", description: "Risk, compliance, service, fraud, and client teams consume insights immediately." },
];

const problems = [
  { title: "Data Silos", description: "Integrates fragmented records into a trusted operating model." },
  { title: "Fraud Detection", description: "Surfaces anomalies and evidence-based alerts in real time." },
  { title: "Customer 360", description: "Builds a unified view of relationships, transactions, and contexts." },
  { title: "Risk Intelligence", description: "Connects structured and unstructured signals for faster assessment." },
  { title: "Compliance Automation", description: "Automates evidence collection and policy monitoring." },
  { title: "Operational Efficiency", description: "Reducing manual effort while improving decision quality." },
];

export default function Products() {
  return (
    <section id="products" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-400">Platform Overview</p>
          <h3 className="mb-6 text-4xl font-semibold text-white sm:text-5xl">A modern architecture for financial intelligence.</h3>
          <p className="mx-auto max-w-3xl text-lg leading-8 text-white/65">
            FinCore AI turns disconnected systems into a governed intelligence stack that supports reasoning, automation, and action at the pace of the market.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass mb-16 rounded-[32px] p-8 sm:p-10"
        >
          <div className="grid gap-4 lg:grid-cols-6">
            {architecture.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-white/8 bg-slate-950/40 p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                  {index === 0 ? <Database className="h-5 w-5" /> : index === 1 ? <Workflow className="h-5 w-5" /> : index === 2 ? <Layers3 className="h-5 w-5" /> : index === 3 ? <Cpu className="h-5 w-5" /> : index === 4 ? <Bot className="h-5 w-5" /> : <Shield className="h-5 w-5" />}
                </div>
                <p className="mb-2 text-sm font-semibold text-white">{step.title}</p>
                <p className="text-sm leading-7 text-white/58">{step.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {problems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[24px] border border-white/8 bg-slate-950/30 p-7"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/45">Problem solved</p>
              </div>
              <h4 className="mb-3 text-xl font-semibold text-white">{item.title}</h4>
              <p className="text-sm leading-7 text-white/60">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
