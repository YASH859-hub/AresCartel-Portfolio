import { motion } from "motion/react";
import { Send } from "lucide-react";
import { useState, FormEvent } from "react";

export default function JoinMission() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <section id="join" className="py-24 px-6 relative">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform, opacity" }}
        className="max-w-4xl mx-auto glass rounded-[40px] p-8 md:p-16 border border-white/10 relative overflow-hidden"
      >
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -mr-32 -mt-32" />
        
        <div className="relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-blue-500 mb-6">Join Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Accelerate the Future</h3>
            <p className="text-white/40 max-w-xl mx-auto">
              We are looking for exceptional engineers, researchers, and designers to join our mission.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all placeholder:text-white/20"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Role of Interest</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all text-white/60">
                <option value="engineering">AI Engineering</option>
                <option value="research">Research Scientist</option>
                <option value="design">Product Design</option>
                <option value="operations">Operations</option>
                <option value="internship">Internship</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Message</label>
              <textarea 
                rows={4}
                placeholder="Tell us why you want to join the cartel..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all placeholder:text-white/20 resize-none"
              />
            </div>

            <button 
              disabled={formState !== 'idle'}
              className="w-full group relative py-4 bg-white text-black font-bold rounded-2xl overflow-hidden transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {formState === 'idle' && (
                  <>Submit Application <Send className="w-4 h-4" /></>
                )}
                {formState === 'submitting' && (
                  <span className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                )}
                {formState === 'success' && (
                  <>Application Sent Successfully</>
                )}
              </span>
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
