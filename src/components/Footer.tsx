import { ArrowUpRight, ArrowUp, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.12] bg-[#050505] py-16 sm:py-20">
      <div className="editorial-container">
        <div className="mb-16 grid gap-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-6">
            <a
              href="#top"
              className="mb-5 inline-block font-display text-[18px] font-semibold tracking-[-0.03em] text-[#F5F5F5] transition-opacity hover:opacity-80"
            >
              FinCore AI
            </a>

            <p className="mb-7 max-w-md font-display text-[14px] font-normal leading-[1.65] text-[#737373]">
              The AI infrastructure layer for global finance—unifying financial data, knowledge graphs, and explainable decision systems within institution-controlled environments.
            </p>

            <div className="flex items-center gap-5">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="FinCore AI on LinkedIn"
                className="text-[#737373] transition-colors hover:text-[#F5F5F5]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="FinCore AI on GitHub"
                className="text-[#737373] transition-colors hover:text-[#F5F5F5]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Architecture Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech mb-5 text-[11px] uppercase tracking-[0.16em] text-[#737373]">
              Infrastructure
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#platform"
                  className="inline-flex items-center gap-1.5 font-display text-[14px] font-medium text-[#A3A3A3] transition-colors hover:text-white"
                >
                  <span>Platform</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="#architecture"
                  className="inline-flex items-center gap-1.5 font-display text-[14px] font-medium text-[#A3A3A3] transition-colors hover:text-white"
                >
                  <span>Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="#solutions"
                  className="inline-flex items-center gap-1.5 font-display text-[14px] font-medium text-[#A3A3A3] transition-colors hover:text-white"
                >
                  <span>Solutions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="#why"
                  className="inline-flex items-center gap-1.5 font-display text-[14px] font-medium text-[#A3A3A3] transition-colors hover:text-white"
                >
                  <span>Why FinCore</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech mb-5 text-[11px] uppercase tracking-[0.16em] text-[#737373]">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@fincore.ai"
                  className="font-mono-tech text-[13px] text-[#A3A3A3] transition-colors hover:text-white"
                >
                  hello@fincore.ai
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="font-display text-[14px] font-medium text-[#A3A3A3] transition-colors hover:text-white"
                >
                  Book a Demo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.12] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono-tech text-[11px] text-[#737373]">
            © 2026 FinCore AI. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#737373]">
              Institution-Controlled Intelligence
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:text-white"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
