import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Brain, Code, Sparkles, X } from "lucide-react";

const products = [
  {
    id: "aivora",
    name: "Aivora",
    tagline: "AI Learning Decision Engine",
    description: "Aivora is a revolutionary engine that enables real-time learning and autonomous decision-making for complex systems. It processes multi-modal data streams to predict outcomes with 99.9% accuracy.",
    icon: Brain,
    color: "blue",
    features: ["Real-time adaptation", "Multi-modal processing", "Predictive analytics"]
  },
  {
    id: "auracode",
    name: "AuraCode",
    tagline: "Zero-Prompt Engineering System",
    description: "AuraCode redefines software development. It understands intent through context, eliminating the need for complex prompting. It generates production-ready codebases in seconds.",
    icon: Code,
    color: "violet",
    features: ["Contextual understanding", "Automated refactoring", "Security-first generation"]
  },
  {
    id: "future",
    name: "Future Systems",
    tagline: "Coming Soon",
    description: "We are currently developing next-generation protocols for autonomous agent coordination and decentralized intelligence networks.",
    icon: Sparkles,
    color: "emerald",
    features: ["Agent coordination", "Decentralized AI", "Quantum-ready protocols"]
  }
];

export default function Products() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section id="products" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-blue-500 mb-6">Ecosystem</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Core Technologies</h3>
          <p className="text-white/40 max-w-2xl mx-auto">
            Our products are designed to work in harmony, creating a unified intelligence layer for your infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              layoutId={product.id}
              onClick={() => setSelectedId(product.id)}
              className="group cursor-pointer relative p-8 rounded-3xl glass-dark border border-white/5 hover:border-white/20 transition-all duration-500"
              whileHover={{ y: -10 }}
              style={{ willChange: "transform" }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-${product.color}-500/10 text-${product.color}-400 group-hover:scale-110 transition-transform`}>
                <product.icon className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-bold mb-2">{product.name}</h4>
              <p className="text-sm text-white/40 mb-6">{product.tagline}</p>
              <div className="flex items-center gap-2 text-xs font-medium text-white/60">
                <span>Learn more</span>
                <div className="w-4 h-[1px] bg-white/20 group-hover:w-8 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
              style={{ willChange: "opacity" }}
            />
            <motion.div
              layoutId={selectedId}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-6 top-[15%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[600px] glass-dark rounded-3xl p-8 md:p-12 z-[60] border border-white/10"
              style={{ willChange: "transform, opacity" }}
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              {products.find(p => p.id === selectedId) && (
                <div>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-${products.find(p => p.id === selectedId)?.color}-500/10 text-${products.find(p => p.id === selectedId)?.color}-400`}>
                    {(() => {
                      const Icon = products.find(p => p.id === selectedId)?.icon || Brain;
                      return <Icon className="w-8 h-8" />;
                    })()}
                  </div>
                  <h4 className="text-4xl font-bold mb-2">{products.find(p => p.id === selectedId)?.name}</h4>
                  <p className="text-blue-500 font-medium mb-6">{products.find(p => p.id === selectedId)?.tagline}</p>
                  <p className="text-white/60 leading-relaxed mb-8">
                    {products.find(p => p.id === selectedId)?.description}
                  </p>
                  <div className="space-y-4">
                    <h5 className="text-sm font-bold uppercase tracking-wider text-white/40">Key Capabilities</h5>
                    <ul className="grid grid-cols-1 gap-3">
                      {products.find(p => p.id === selectedId)?.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="w-full mt-12 py-4 bg-white text-black font-bold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all">
                    Request Access
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
