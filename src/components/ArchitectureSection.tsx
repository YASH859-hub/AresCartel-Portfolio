import { motion, useReducedMotion } from "motion/react";

interface ArchitectureLayer {
  index: string;
  title: string;
  description: string;
  spec: string;
  stageNote: string;
}

const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    index: "01",
    title: "Real-Time Data Infrastructure",
    description:
      "Continuous ingestion, validation, transformation, and standardization of financial events across heterogeneous core banking, ledger, and payment systems.",
    spec: "EVENT INGESTION · SCHEMA ENFORCEMENT · DETERMINISTIC REPLAY",
    stageNote: "Foundational Data Layer",
  },
  {
    index: "02",
    title: "Financial Knowledge Graph",
    description:
      "Connecting financial entities, counterparties, accounts, instruments, and policy relationships to reveal meaningful contextual information across institutional silos.",
    spec: "ENTITY RESOLUTION · MULTI-HOP TOPOLOGY · TEMPORAL STATE",
    stageNote: "Core Graph Engineering",
  },
  {
    index: "03",
    title: "Machine Learning Intelligence",
    description:
      "Financial feature engineering, predictive models, anomaly detection, and risk intelligence operating directly over canonical financial records and graph context.",
    spec: "FEATURE PIPELINES · ANOMALY SCORING · RISK SIGNALS",
    stageNote: "Capabilities Under Active Development",
  },
  {
    index: "04",
    title: "Explainable Decision Systems",
    description:
      "Combining graph evidence, machine learning signals, and institutional policies into traceable, human-auditable intelligence for regulated financial workflows.",
    spec: "EVIDENCE PROVENANCE · POLICY ALIGNMENT · AUDIT TRACE",
    stageNote: "Planned & In-Progress Decision Engine",
  },
];

function LayerDiagram({ index }: { index: string }) {
  if (index === "01") {
    return (
      <svg
        viewBox="0 0 280 88"
        fill="none"
        className="w-full max-w-[280px]"
        aria-hidden="true"
      >
        <line x1="8" y1="24" x2="272" y2="24" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <line x1="8" y1="44" x2="272" y2="44" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <line x1="8" y1="64" x2="272" y2="64" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <rect x="28" y="19" width="28" height="10" fill="#171717" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <rect x="92" y="39" width="38" height="10" fill="#171717" stroke="#F5F5F5" strokeWidth="1" />
        <rect x="164" y="19" width="24" height="10" fill="#171717" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <rect x="208" y="59" width="36" height="10" fill="#171717" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <line x1="130" y1="44" x2="272" y2="44" stroke="#F5F5F5" strokeOpacity="0.6" strokeWidth="1" />
        <circle cx="268" cy="44" r="3" fill="#C81B1C" />
      </svg>
    );
  }

  if (index === "02") {
    return (
      <svg
        viewBox="0 0 280 88"
        fill="none"
        className="w-full max-w-[280px]"
        aria-hidden="true"
      >
        <line x1="48" y1="26" x2="132" y2="46" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="48" y1="66" x2="132" y2="46" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="132" y1="46" x2="224" y2="24" stroke="#F5F5F5" strokeOpacity="0.7" strokeWidth="1" />
        <line x1="132" y1="46" x2="228" y2="66" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="224" y1="24" x2="228" y2="66" stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" strokeWidth="1" />
        <circle cx="48" cy="26" r="5" fill="#111111" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
        <circle cx="48" cy="66" r="5" fill="#111111" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
        <circle cx="132" cy="46" r="6" fill="#111111" stroke="#F5F5F5" strokeWidth="1.4" />
        <circle cx="224" cy="24" r="4.5" fill="#C81B1C" />
        <circle cx="228" cy="66" r="5" fill="#111111" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
      </svg>
    );
  }

  if (index === "03") {
    return (
      <svg
        viewBox="0 0 280 88"
        fill="none"
        className="w-full max-w-[280px]"
        aria-hidden="true"
      >
        <line x1="16" y1="70" x2="264" y2="70" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <path
          d="M16 58 C 52 56, 68 38, 102 42 C 136 46, 152 22, 188 26 C 216 29, 234 52, 264 48"
          stroke="rgba(255,255,255,0.60)"
          strokeWidth="1.2"
        />
        <circle cx="168" cy="27" r="4" fill="#111111" stroke="#C81B1C" strokeWidth="1.4" />
        <line x1="168" y1="31" x2="168" y2="70" stroke="#C81B1C" strokeOpacity="0.6" strokeDasharray="2 2" strokeWidth="1" />
        <rect x="150" y="12" width="36" height="3" fill="#F5F5F5" fillOpacity="0.55" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 88"
      fill="none"
      className="w-full max-w-[280px]"
      aria-hidden="true"
    >
      <rect x="20" y="18" width="54" height="18" stroke="rgba(255,255,255,0.30)" strokeWidth="1" />
      <rect x="20" y="52" width="54" height="18" stroke="rgba(255,255,255,0.30)" strokeWidth="1" />
      <line x1="74" y1="27" x2="122" y2="44" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
      <line x1="74" y1="61" x2="122" y2="44" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
      <rect x="122" y="34" width="56" height="20" stroke="#F5F5F5" strokeWidth="1.2" />
      <line x1="178" y1="44" x2="214" y2="44" stroke="#C81B1C" strokeWidth="1.2" />
      <rect x="214" y="34" width="46" height="20" fill="#171717" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
    </svg>
  );
}

export default function ArchitectureSection() {
  const prefersReducedMotion = useReducedMotion();
  const skip = Boolean(prefersReducedMotion);

  return (
    <section
      id="architecture"
      className="relative border-t border-white/[0.12] bg-[#050505] py-24 sm:py-32"
    >
      <div className="editorial-container">
        <motion.div
          initial={skip ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 max-w-3xl"
        >
          <p className="eyebrow mb-6">03 / INTELLIGENCE ARCHITECTURE</p>
          <h2
            className="font-display font-medium text-[#F5F5F5]"
            style={{
              fontSize: "clamp(2.25rem, 4.2vw, 4rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              textWrap: "balance",
            }}
          >
            From fragmented data
            <br />
            <span className="text-[#A3A3A3]">to connected intelligence.</span>
          </h2>
        </motion.div>

        {/* Four Vertically Arranged Editorial Rows */}
        <div className="border-t border-white/[0.12]">
          {ARCHITECTURE_LAYERS.map((layer, idx) => (
            <motion.article
              key={layer.index}
              initial={skip ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: skip ? 0 : idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid gap-8 border-b border-white/[0.12] py-10 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              {/* Left: Index & Title */}
              <div className="lg:col-span-5">
                <div className="mb-3 flex items-center gap-4">
                  <span className="font-mono-tech text-[12px] tracking-[0.14em] text-[#C81B1C]">
                    {layer.index}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#737373]">
                    {layer.stageNote}
                  </span>
                </div>
                <h3
                  className="font-display font-medium text-[#F5F5F5]"
                  style={{
                    fontSize: "clamp(1.5rem, 2.3vw, 2.15rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {layer.title}
                </h3>
              </div>

              {/* Center: Description & Annotations */}
              <div className="lg:col-span-4">
                <p className="mb-4 font-display text-[15px] font-normal leading-[1.65] text-[#A3A3A3] sm:text-[16px]">
                  {layer.description}
                </p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#737373]">
                  {layer.spec}
                </p>
              </div>

              {/* Right: Monochromatic Technical Schematic */}
              <div className="flex justify-start lg:col-span-3 lg:justify-end">
                <div className="w-full max-w-[280px] border border-white/[0.12] bg-[#111111] p-4">
                  <LayerDiagram index={layer.index} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
