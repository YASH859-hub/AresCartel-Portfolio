import { motion, useReducedMotion } from "motion/react";

const SECURITY_PRINCIPLES = [
  {
    index: "01",
    title: "Customer-controlled infrastructure",
    detail:
      "Designed to deploy inside the financial institution's own cloud VPC, private datacenter, or sovereign environment.",
  },
  {
    index: "02",
    title: "Local processing of financial information",
    detail:
      "Data ingestion, graph construction, and inference execute within the institution's operational boundary.",
  },
  {
    index: "03",
    title: "No centralized FinCore customer-data repository",
    detail:
      "FinCore is architected so sensitive institutional records remain under the institution's direct custody.",
  },
  {
    index: "04",
    title: "Reduced dependency on external AI providers",
    detail:
      "Supports institution-hosted model execution without transmitting proprietary customer ledgers to third-party APIs.",
  },
  {
    index: "05",
    title: "Auditable intelligence workflows",
    detail:
      "Every model output and graph link is structured to preserve lineage back to source events and policy rules.",
  },
  {
    index: "06",
    title: "Security-conscious engineering",
    detail:
      "Built with least-privilege access boundaries, deterministic data contracts, and strict network isolation.",
  },
];

const ARCHITECTURE_CONTRAST = [
  {
    dimension: "Data Topology",
    legacy:
      "Siloed reporting tables and duplicated exports across compliance, credit, and risk teams.",
    fincore:
      "Unified canonical financial model and connected entity graph inside one operating layer.",
  },
  {
    dimension: "Decision Context",
    legacy:
      "Static, retrospective thresholds evaluated without cross-entity relationship awareness.",
    fincore:
      "Explainable intelligence combining graph evidence, ML signals, and institutional policy.",
  },
  {
    dimension: "Data Custody",
    legacy:
      "Fragmented external SaaS connectors requiring data replication outside core perimeters.",
    fincore:
      "Institution-controlled deployment with local processing and zero centralized data pooling.",
  },
];

export default function SecuritySection() {
  const prefersReducedMotion = useReducedMotion();
  const skip = Boolean(prefersReducedMotion);

  return (
    <section
      id="why"
      className="relative border-t border-white/[0.12] bg-[#050505] py-24 sm:py-32"
    >
      <div className="editorial-container">
        {/* Header + Principles Split */}
        <div className="mb-20 grid gap-14 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={skip ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="eyebrow mb-6">05 / INFRASTRUCTURE & CONTROL</p>
            <h2
              className="font-display mb-6 font-medium text-[#F5F5F5]"
              style={{
                fontSize: "clamp(2.25rem, 4.2vw, 4rem)",
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                textWrap: "balance",
              }}
            >
              Your infrastructure.
              <br />
              Your data.
              <br />
              <span className="text-[#A3A3A3]">Your control.</span>
            </h2>
            <p className="max-w-md font-display text-[16px] font-normal leading-[1.65] text-[#A3A3A3]">
              Financial institutions cannot cede custody of sensitive records to external platforms. FinCore is engineered for institution-controlled deployment from the ground up.
            </p>
          </motion.div>

          {/* Six Deployment Principles */}
          <div className="border-t border-white/[0.12] lg:col-span-7">
            {SECURITY_PRINCIPLES.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={skip ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: skip ? 0 : idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid gap-3 border-b border-white/[0.12] py-5 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="flex items-baseline gap-4 sm:col-span-5">
                  <span className="font-mono-tech text-[11px] text-[#C81B1C]">
                    {item.index}
                  </span>
                  <h3 className="font-display text-[16px] font-medium text-[#F5F5F5]">
                    {item.title}
                  </h3>
                </div>
                <p className="font-display text-[14px] font-normal leading-[1.6] text-[#737373] sm:col-span-7">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Minimal Architecture Boundary Diagram */}
        <motion.div
          initial={skip ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 border border-white/[0.12] bg-[#111111] p-6 sm:p-8 lg:p-10"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.12] pb-4">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A3A3A3]">
              DEPLOYMENT TOPOLOGY / INSTITUTIONAL SOVEREIGNTY BOUNDARY
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#737373]">
              VPC · ON-PREMISE · PRIVATE INFRASTRUCTURE
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Institution Environment Perimeter */}
            <div className="relative border border-white/[0.22] bg-[#050505] p-6 sm:p-7 lg:col-span-9">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]">
                  FINANCIAL INSTITUTION ENVIRONMENT (CUSTOMER PERIMETER)
                </span>
                <span className="font-mono-tech text-[11px] text-[#737373]">
                  LOCAL CUSTODY & EXECUTION
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="border border-white/[0.12] bg-[#111111] p-5">
                  <p className="font-mono-tech mb-2 text-[11px] text-[#737373]">
                    01 / INTERNAL SYSTEMS
                  </p>
                  <p className="font-display mb-2 text-[16px] font-medium text-[#F5F5F5]">
                    Core Ledgers & Feeds
                  </p>
                  <p className="font-mono-tech text-[12px] leading-[1.55] text-[#737373]">
                    Banking cores, payment rails, loan & compliance stores
                  </p>
                </div>

                <div className="border border-white/[0.28] bg-[#171717] p-5">
                  <p className="font-mono-tech mb-2 text-[11px] text-[#F5F5F5]">
                    02 / FINCORE RUNTIME
                  </p>
                  <p className="font-display mb-2 text-[16px] font-medium text-[#F5F5F5]">
                    FinCore Intelligence Layer
                  </p>
                  <p className="font-mono-tech text-[12px] leading-[1.55] text-[#A3A3A3]">
                    Canonical model, knowledge graph, ML & policy reasoning
                  </p>
                </div>

                <div className="border border-white/[0.12] bg-[#111111] p-5">
                  <p className="font-mono-tech mb-2 text-[11px] text-[#737373]">
                    03 / INTERNAL CONSUMERS
                  </p>
                  <p className="font-display mb-2 text-[16px] font-medium text-[#F5F5F5]">
                    Institutional Workflows
                  </p>
                  <p className="font-mono-tech text-[12px] leading-[1.55] text-[#737373]">
                    Internal APIs, analyst review tools, governance logs
                  </p>
                </div>
              </div>
            </div>

            {/* External Boundary */}
            <div className="flex flex-col justify-between border border-dashed border-white/[0.16] bg-[#050505]/70 p-6 lg:col-span-3">
              <div>
                <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.16em] text-[#C81B1C]">
                  EXTERNAL BOUNDARY
                </p>
                <p className="font-display mb-2 text-[16px] font-medium text-[#F5F5F5]">
                  No Centralized Data Egress
                </p>
                <p className="font-display text-[14px] font-normal leading-[1.6] text-[#737373]">
                  Customer financial records do not leave the institutional perimeter for external model training or multi-tenant pooling.
                </p>
              </div>
              <p className="font-mono-tech mt-6 border-t border-white/[0.08] pt-4 text-[11px] text-[#737373]">
                ISOLATION BY ARCHITECTURE
              </p>
            </div>
          </div>
        </motion.div>

        {/* Architectural Contrast: Legacy Systems vs FinCore AI */}
        <div>
          <p className="font-mono-tech mb-6 text-[11px] uppercase tracking-[0.16em] text-[#737373]">
            ARCHITECTURAL SHIFT / LEGACY SYSTEMS VS. FINCORE INFRASTRUCTURE
          </p>
          <div className="border-t border-white/[0.12]">
            {ARCHITECTURE_CONTRAST.map((row) => (
              <div
                key={row.dimension}
                className="grid gap-6 border-b border-white/[0.12] py-6 md:grid-cols-12"
              >
                <div className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#F5F5F5] md:col-span-3">
                  {row.dimension}
                </div>
                <div className="font-display text-[14px] font-normal leading-[1.6] text-[#737373] md:col-span-4">
                  {row.legacy}
                </div>
                <div className="font-display text-[14px] font-normal leading-[1.6] text-[#A3A3A3] md:col-span-5">
                  {row.fincore}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
