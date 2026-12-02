import { motion, useReducedMotion } from "motion/react";

interface SolutionDomain {
  index: string;
  title: string;
  annotation: string;
  description: string;
  intendedScope: string;
}

const SOLUTIONS: SolutionDomain[] = [
  {
    index: "01",
    title: "Financial crime and fraud intelligence",
    annotation: "DOMAIN / AML & ANOMALY GRAPH",
    description:
      "Designed to surface coordinated behavioral patterns, anomalous fund flows, and multi-hop entity connections across fragmented transaction and account systems.",
    intendedScope: "Intended for financial crime teams and fraud operations",
  },
  {
    index: "02",
    title: "Transaction monitoring",
    annotation: "DOMAIN / CONTINUOUS EVENT EVALUATION",
    description:
      "Structured to evaluate payment and ledger events in near real time against institutional risk thresholds, historical baselines, and graph context.",
    intendedScope: "Intended for high-throughput payment and banking rails",
  },
  {
    index: "03",
    title: "Risk and early-warning intelligence",
    annotation: "DOMAIN / EXPOSURE & SIGNAL CORRELATION",
    description:
      "Built to aggregate counterparty, liquidity, and concentration indicators across internal records so risk teams can inspect emerging stress signals earlier.",
    intendedScope: "Intended for enterprise risk and treasury committees",
  },
  {
    index: "04",
    title: "Credit intelligence",
    annotation: "DOMAIN / UNDERWRITING CONTEXT",
    description:
      "Unifies borrower cash-flow histories, financial obligations, and corporate relationship context to support structured, explainable credit assessment.",
    intendedScope: "Intended for commercial banking and NBFC underwriting",
  },
  {
    index: "05",
    title: "Financial relationship analysis",
    annotation: "DOMAIN / ENTITY & OWNERSHIP TOPOLOGY",
    description:
      "Resolves shared counterparties, beneficial ownership structures, and indirect institutional exposures inside a unified financial knowledge graph.",
    intendedScope: "Intended for institutional diligence and network mapping",
  },
  {
    index: "06",
    title: "Compliance and investigation support",
    annotation: "DOMAIN / TRACEABLE EVIDENCE CHAINS",
    description:
      "Assembles graph evidence, model signals, and policy checkpoints into structured, auditable case context for compliance analysts and investigators.",
    intendedScope: "Intended for regulatory review and case investigation",
  },
];

export default function SolutionsSection() {
  const prefersReducedMotion = useReducedMotion();
  const skip = Boolean(prefersReducedMotion);

  return (
    <section
      id="solutions"
      className="relative border-t border-white/[0.12] bg-[#111111] py-24 sm:py-32"
    >
      {/* Legacy anchor compatibility */}
      <span id="products" className="sr-only" aria-hidden="true" />

      <div className="editorial-container">
        {/* Section Header */}
        <motion.div
          initial={skip ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">04 / FINANCIAL APPLICATIONS</p>
            <h2
              className="font-display font-medium text-[#F5F5F5]"
              style={{
                fontSize: "clamp(2.25rem, 4.2vw, 4rem)",
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                textWrap: "balance",
              }}
            >
              Built for the complexity
              <br />
              <span className="text-[#A3A3A3]">of financial institutions.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-display text-[15px] font-normal leading-[1.65] text-[#A3A3A3] sm:text-[16px]">
              Intended application areas engineered for banks, NBFCs, and regulated financial institutions building on FinCore&apos;s unified data and intelligence foundation.
            </p>
          </div>
        </motion.div>

        {/* Alternating Editorial Layout with Hairline Separators */}
        <div className="border-t border-white/[0.12]">
          {SOLUTIONS.map((item, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.div
                key={item.index}
                initial={skip ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.65,
                  delay: skip ? 0 : (idx % 3) * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid gap-6 border-b border-white/[0.12] py-9 sm:py-11 lg:grid-cols-12 lg:items-start lg:gap-10"
              >
                {/* Index & Annotation */}
                <div
                  className={`lg:col-span-4 ${
                    isEven ? "lg:order-2 lg:pl-6" : ""
                  }`}
                >
                  <div className="mb-2 flex items-center gap-3">
                    <span className="font-mono-tech text-[12px] text-[#C81B1C]">
                      {item.index}
                    </span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#737373]">
                      {item.annotation}
                    </span>
                  </div>
                  <p className="font-mono-tech text-[11px] text-[#737373]">
                    {item.intendedScope}
                  </p>
                </div>

                {/* Title & Description */}
                <div
                  className={`lg:col-span-8 ${
                    isEven ? "lg:order-1 lg:pr-10" : "lg:pl-6"
                  }`}
                >
                  <div className="grid gap-4 md:grid-cols-12 md:items-baseline">
                    <h3 className="font-display text-[22px] font-medium leading-[1.2] tracking-[-0.03em] text-[#F5F5F5] md:col-span-5 sm:text-[26px]">
                      {item.title}
                    </h3>
                    <p className="font-display text-[15px] font-normal leading-[1.65] text-[#A3A3A3] md:col-span-7">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
