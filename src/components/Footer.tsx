import { motion } from "motion/react";
import { Github, Linkedin, Twitter, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-24 px-6 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-6 tracking-tighter">AresCartel</h3>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8">
              Building the intelligence infrastructure that powers the next generation of autonomous systems. Execution over hype.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/20 mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1 group">About <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" /></a></li>
              <li><a href="#products" className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1 group">Products <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" /></a></li>
              <li><a href="#team" className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1 group">Team <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" /></a></li>
              <li><a href="#vision" className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1 group">Vision <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/20 mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-6">
          <p className="text-xs text-white/20">
            © 2026 AresCartel. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/20">Status: Operational</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/20">Location: Global</span>
          </div>
        </div>
      </div>
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
    </footer>
  );
}
