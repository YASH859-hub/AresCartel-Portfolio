import { motion } from "motion/react";

const visionSteps = [
  {
    title: "AI Infrastructure",
    description: "Building the foundational compute and data protocols for high-scale intelligence.",
    year: "2024"
  },
  {
    title: "Agent Systems",
    description: "Developing autonomous entities capable of complex reasoning and multi-step execution.",
    year: "2025"
  },
  {
    title: "Multimodal Intelligence",
    description: "Unifying vision, audio, and text into a single cohesive cognitive model.",
    year: "2026"
  },
  {
    title: "Autonomous Development",
    description: "Systems that can self-improve, refactor, and evolve without human intervention.",
    year: "2027"
  }
];

export default function Vision() {
  return (
    <section id="vision" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 lg:sticky lg:top-32">
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-blue-500 mb-6">Roadmap</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              The Path to <br />
              <span className="text-gradient-blue">Singularity</span>
            </h3>
            <p className="text-white/40 leading-relaxed">
              Our vision is not just a timeline; it's a commitment to the evolution of intelligence itself. We are building the steps that lead to a truly autonomous future.
            </p>
          </div>

          <div className="lg:w-2/3 space-y-12">
            {visionSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ willChange: "transform, opacity" }}
                className="group relative pl-12 pb-12 border-l border-white/10 last:pb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-white/20 group-hover:bg-blue-500 group-hover:scale-150 transition-all duration-500" />
                
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-mono text-white/20 group-hover:text-blue-500 transition-colors">{step.year}</span>
                  <div className="h-[1px] w-8 bg-white/10" />
                </div>
                
                <h4 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">{step.title}</h4>
                <p className="text-lg text-white/40 leading-relaxed max-w-xl">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
