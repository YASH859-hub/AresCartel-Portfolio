import { Github, Linkedin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="mb-6 text-2xl font-semibold tracking-tight text-white">FinCore AI</h3>
            <p className="mb-8 max-w-md text-base leading-8 text-white/60">
              The AI infrastructure layer for global finance, helping institutions unify data, reason intelligently, and act with confidence.
            </p>
            <div className="flex items-center gap-6">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-white/45 transition-colors hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-white/45 transition-colors hover:text-white">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/25">Company</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white">Platform <ArrowUpRight className="h-3 w-3" /></a></li>
              <li><a href="#products" className="flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white">Solutions <ArrowUpRight className="h-3 w-3" /></a></li>
              <li><a href="#why" className="flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white">Why FinCore <ArrowUpRight className="h-3 w-3" /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/25">Contact</h4>
            <ul className="space-y-4">
              <li><a href="mailto:hello@fincore.ai" className="text-sm text-white/60 transition-colors hover:text-white">hello@fincore.ai</a></li>
              <li><a href="#contact" className="text-sm text-white/60 transition-colors hover:text-white">Book a Demo</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-12 md:flex-row">
          <p className="text-xs text-white/25">© 2026 FinCore AI. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/20">Secure by Design</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/20">Global Finance</span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/5 blur-[120px]" />
    </footer>
  );
}
