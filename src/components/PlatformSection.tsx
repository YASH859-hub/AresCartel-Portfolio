import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface FlowStage {
  index: string;
  title: string;
  shortLabel: string;
  role: string;
  description: string;
  inputs: string;
  outputs: string;
  maturity: string;
}

const FLOW_STAGES: FlowStage[] = [
  {
    index: "01",
    title: "Financial Sources",
    shortLabel: "SOURCES",
    role: "Institutional Systems of Record",
    description:
      "Connects core banking ledgers, payment rails, treasury feeds, loan origination systems, and institutional event logs without altering underlying systems of record.",
    inputs: "Core ledgers, ISO 20022 streams, batch records",
    outputs: "Raw event streams & structured snapshots",
    maturity: "Core Connector Architecture",
  },
  {
    index: "02",
    title: "Real-time Data Infrastructure",
    shortLabel: "INGESTION",
    role: "Deterministic Event Pipeline",
    description:
      "Continuously ingests, validates, deduplicates, and transforms high-frequency financial events into schema-enforced streams ready for downstream modeling.",
    inputs: "Heterogeneous institutional event feeds",
    outputs: "Validated, time-ordered financial events",
    maturity: "Core Infrastructure Layer",
  },
  {
    index: "03",
    title: "Canonical Financial Model",
    shortLabel: "ONTOLOGY",
    role: "Unified Financial Data Standard",
    description:
      "Maps fragmented institution-specific schemas into a consistent domain ontology covering accounts, counterparties, instruments, obligations, and policy states.",
    inputs: "Validated financial event streams",
    outputs: "Standardized canonical financial records",
    maturity: "Active Platform Engineering",
  },
  {
    index: "04",
    title: "Knowledge Graph & Machine Learning",
    shortLabel: "GRAPH + ML",
    role: "Relational & Statistical Intelligence",
    description:
      "Constructs an evolving financial knowledge graph across entities and exposures while computing domain features for anomaly detection and risk intelligence.",
    inputs: "Canonical entities, transactions, relationships",
    outputs: "Connected entity topology & risk signals",
    maturity: "Under Active Development",
  },
  {
    index: "05",
    title: "Intelligence & Decision Systems",
    shortLabel: "DECISIONS",
    role: "Explainable Institutional Workflows",
    description:
      "Combines graph context, statistical inference, and institutional policies into traceable decision support exposed through secure internal APIs.",
    inputs: "Graph evidence, ML scores, policy rules",
    outputs: "Auditable reasoning & workflow triggers",
    maturity: "Planned & In-Progress Layer",
  },
];

function StageNodeIcon({ index, active }: { index: number; active: boolean }) {
  const stroke = active ? "#F5F5F5" : "#737373";
  const accent = active ? "#C81B1C" : "#737373";

  switch (index) {
    case 0:
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2.5" y="3" width="15" height="4" stroke={stroke} strokeWidth="1.25" />
          <rect x="2.5" y="9" width="15" height="4" stroke={stroke} strokeWidth="1.25" />
          <rect x="2.5" y="15" width="15" height="2" stroke={stroke} strokeWidth="1.25" />
        </svg>
      );
    case 1:
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M2 10H6L8.5 5L11.5 15L14 10H18" stroke={stroke} strokeWidth="1.25" />
        </svg>
      );
    case 2:
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="14" height="14" stroke={stroke} strokeWidth="1.25" />
          <line x1="3" y1="8.5" x2="17" y2="8.5" stroke={stroke} strokeWidth="1.25" />
          <line x1="9.5" y1="8.5" x2="9.5" y2="17" stroke={stroke} strokeWidth="1.25" />
        </svg>
      );
    case 3:
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="5" cy="5.5" r="2" stroke={stroke} strokeWidth="1.25" />
          <circle cx="15" cy="5.5" r="2" stroke={stroke} strokeWidth="1.25" />
          <circle cx="10" cy="14.5" r="2" stroke={stroke} strokeWidth="1.25" />
          <line x1="6.7" y1="6.5" x2="13.3" y2="6.5" stroke={stroke} strokeWidth="1.1" />
          <line x1="5.8" y1="7.3" x2="9.1" y2="12.7" stroke={stroke} strokeWidth="1.1" />
          <line x1="14.2" y1="7.3" x2="10.9" y2="12.7" stroke={stroke} strokeWidth="1.1" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <polygon points="10,2.5 17,6.5 17,13.5 10,17.5 3,13.5 3,6.5" stroke={stroke} strokeWidth="1.25" />
          <circle cx="10" cy="10" r="2.2" fill={accent} />
        </svg>
      );
  }
}

export default function PlatformSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const skip = Boolean(prefersReducedMotion);
  const activeStage = FLOW_STAGES[activeIndex];

  return (
    <section
      id="platform"
      className="relative border-t border-white/[0.12] bg-[#111111] py-24 sm:py-32"
    >
      {/* Legacy anchor compatibility */}
      <span id="about" className="sr-only" aria-hidden="true" />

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
            <p className="eyebrow mb-6">02 / THE PLATFORM</p>
            <h2
              className="font-display font-medium text-[#F5F5F5]"
              style={{
                fontSize: "clamp(2.25rem, 4.2vw, 4rem)",
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                textWrap: "balance",
              }}
            >
              One infrastructure.
              <br />
              <span className="text-[#A3A3A3]">Multiple layers of intelligence.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-display text-[16px] font-normal leading-[1.65] text-[#A3A3A3] sm:text-[17px]">
              FinCore is designed to connect fragmented financial systems, standardize their data and establish a foundation for explainable financial intelligence.
            </p>
          </div>
        </motion.div>

        {/* Horizontal Technical Architecture Flow Diagram */}
        <motion.div
          initial={skip ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="border border-white/[0.12] bg-[#050505]"
        >
          {/* Diagram Top Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.12] px-5 py-3.5 sm:px-7">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A3A3A3]">
              ARCHITECTURE FLOW / END-TO-END PLATFORM PIPELINE
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#737373]">
              SELECT LAYER TO INSPECT SPECIFICATION
            </span>
          </div>

          {/* 5-Stage Horizontal Flow */}
          <div className="relative grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {FLOW_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`group relative flex flex-col justify-between p-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5F5F5] cursor-pointer ${
                    isActive
                      ? "bg-[#171717]"
                      : "bg-transparent hover:bg-[#111111]"
                  }`}
                >
                  {/* Top Active Crimson Indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-200 ${
                      isActive ? "bg-[#C81B1C] opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="mb-8 flex items-center justify-between gap-3">
                    <span
                      className={`font-mono-tech text-[11px] tracking-[0.14em] ${
                        isActive ? "text-[#F5F5F5]" : "text-[#737373]"
                      }`}
                    >
                      {stage.index} / {stage.shortLabel}
                    </span>
                    <StageNodeIcon index={idx} active={isActive} />
                  </div>

                  <div>
                    <h3 className="font-display mb-2 text-[17px] font-medium leading-[1.25] tracking-[-0.02em] text-[#F5F5F5]">
                      {stage.title}
                    </h3>
                    <p className="font-mono-tech text-[11px] leading-[1.5] text-[#737373]">
                      {stage.role}
                    </p>
                  </div>

                  {idx < FLOW_STAGES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex pointer-events-none absolute -right-[9px] top-1/2 z-20 h-[18px] w-[18px] -translate-y-1/2 items-center justify-center border border-white/[0.18] bg-[#050505] font-mono-tech text-[10px] text-[#737373]"
                    >
                      →
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Subtle Animated Signal Rail */}
          <div
            className="relative h-[2px] w-full overflow-hidden bg-white/[0.06]"
            aria-hidden="true"
          >
            <div className="flow-pulse h-full w-1/4 bg-gradient-to-r from-transparent via-[#F5F5F5]/70 to-transparent" />
          </div>

          {/* Active Stage Specification Readout */}
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center gap-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#C81B1C]">
                  LAYER {activeStage.index}
                </span>
                <span className="font-mono-tech text-[11px] text-[#737373]">
                  · {activeStage.maturity}
                </span>
              </div>
              <h3 className="font-display mb-3 text-[24px] font-medium tracking-[-0.025em] text-[#F5F5F5]">
                {activeStage.title}
              </h3>
              <p className="max-w-xl font-display text-[15px] font-normal leading-[1.65] text-[#A3A3A3]">
                {activeStage.description}
              </p>
            </div>

            <div className="grid gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <div>
                <p className="font-mono-tech mb-2 text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                  UPSTREAM INPUTS
                </p>
                <p className="font-mono-tech text-[13px] leading-[1.6] text-[#F5F5F5]">
                  {activeStage.inputs}
                </p>
              </div>
              <div>
                <p className="font-mono-tech mb-2 text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                  ARCHITECTURAL OUTPUT
                </p>
                <p className="font-mono-tech text-[13px] leading-[1.6] text-[#F5F5F5]">
                  {activeStage.outputs}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
