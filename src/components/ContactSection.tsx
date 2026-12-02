import { FormEvent, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import CinematicVideo from "./CinematicVideo";

const FOCUS_AREAS = [
  "Real-time Data Infrastructure",
  "Financial Knowledge Graph",
  "Risk & Fraud Intelligence",
  "Institution-Controlled Deployment",
];

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const skip = Boolean(prefersReducedMotion);
  const [formOpen, setFormOpen] = useState(false);
  const [institution, setInstitution] = useState("");
  const [email, setEmail] = useState("");
  const [focusArea, setFocusArea] = useState(FOCUS_AREAS[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const institutionInputRef = useRef<HTMLInputElement>(null);

  const handleOpenBrief = () => {
    setFormOpen(true);
    setSubmitted(false);
    window.setTimeout(() => {
      institutionInputRef.current?.focus();
    }, 80);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedInst = institution.trim();
    const trimmedEmail = email.trim();

    if (!trimmedInst) {
      setError("Please enter your institution or organization name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid institutional email address.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.12] bg-[#111111] py-28 sm:py-36"
    >
      {/* Subtle Restrained Red-and-Black Video Atmosphere */}
      <CinematicVideo variant="subtle" />

      <div className="editorial-container relative z-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left: Closing Statement */}
          <motion.div
            initial={skip ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="eyebrow mb-6">06 / CONNECT WITH FINCORE</p>
            <h2
              className="font-display mb-7 font-medium text-[#F5F5F5]"
              style={{
                fontSize: "clamp(2.4rem, 4.6vw, 4.35rem)",
                lineHeight: 1.04,
                letterSpacing: "-0.045em",
                textWrap: "balance",
              }}
            >
              The next foundation
              <br />
              <span className="text-[#A3A3A3]">of financial intelligence.</span>
            </h2>
            <p className="mb-10 max-w-lg font-display text-[16px] font-normal leading-[1.65] text-[#A3A3A3] sm:text-[18px]">
              Explore how FinCore AI is building infrastructure for the next generation of financial systems.
            </p>

            <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleOpenBrief}
                className="btn-primary text-[15px] tracking-[-0.01em] sm:text-[16px] whitespace-nowrap cursor-pointer"
              >
                <span>Connect with FinCore</span>
                <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="mailto:hello@fincore.ai"
                className="btn-secondary font-mono-tech text-[13px] whitespace-nowrap"
              >
                <span>hello@fincore.ai</span>
                <ArrowUpRight className="btn-arrow h-4 w-4 text-[#A3A3A3]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right: Institutional Demo & Briefing Request */}
          <motion.div
            initial={skip ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="border border-white/[0.12] bg-[#111111]/95 p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.12] pb-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                  INSTITUTIONAL BRIEFING & DEMO REQUEST
                </span>
                <span className="font-mono-tech text-[11px] text-[#737373]">
                  DIRECT CHANNEL
                </span>
              </div>

              {submitted ? (
                <div className="py-6" role="status" aria-live="polite">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-white/[0.3] bg-[#171717] text-[#F5F5F5]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mb-2 text-[22px] font-medium text-[#F5F5F5]">
                    Briefing details prepared.
                  </h3>
                  <p className="mb-6 font-display text-[15px] font-normal leading-[1.6] text-[#A3A3A3]">
                    Your inquiry for <span className="text-[#F5F5F5]">{institution}</span> regarding{" "}
                    <span className="text-[#F5F5F5]">{focusArea}</span> is ready. Reach our engineering team directly via email to schedule an architecture walkthrough.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:hello@fincore.ai?subject=${encodeURIComponent(
                        `FinCore AI Briefing — ${institution}`
                      )}&body=${encodeURIComponent(
                        `Institution: ${institution}\nWork Email: ${email}\nFocus Area: ${focusArea}\n\nNotes:\n${notes || "Requesting an introductory platform walkthrough."}`
                      )}`}
                      className="btn-primary text-[14px]"
                    >
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setInstitution("");
                        setEmail("");
                        setNotes("");
                      }}
                      className="font-mono-tech text-[12px] text-[#737373] underline-offset-4 hover:text-[#F5F5F5] hover:underline cursor-pointer"
                    >
                      Reset form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fincore-institution"
                        className="font-mono-tech mb-2 block text-[11px] uppercase tracking-[0.14em] text-[#737373]"
                      >
                        Institution
                      </label>
                      <input
                        ref={institutionInputRef}
                        id="fincore-institution"
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="Bank, NBFC, or Institution"
                        required
                        className="w-full rounded-[4px] border border-white/[0.14] bg-[#050505] px-3.5 py-2.5 font-display text-[14px] text-[#F5F5F5] placeholder:text-[#737373] transition-colors focus:border-white/40 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fincore-email"
                        className="font-mono-tech mb-2 block text-[11px] uppercase tracking-[0.14em] text-[#737373]"
                      >
                        Work Email
                      </label>
                      <input
                        id="fincore-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@institution.com"
                        required
                        className="w-full rounded-[4px] border border-white/[0.14] bg-[#050505] px-3.5 py-2.5 font-display text-[14px] text-[#F5F5F5] placeholder:text-[#737373] transition-colors focus:border-white/40 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="fincore-focus"
                      className="font-mono-tech mb-2 block text-[11px] uppercase tracking-[0.14em] text-[#737373]"
                    >
                      Primary Architecture Focus
                    </label>
                    <select
                      id="fincore-focus"
                      value={focusArea}
                      onChange={(e) => setFocusArea(e.target.value)}
                      className="w-full rounded-[4px] border border-white/[0.14] bg-[#050505] px-3.5 py-2.5 font-display text-[14px] text-[#F5F5F5] transition-colors focus:border-white/40 focus:outline-none"
                    >
                      {FOCUS_AREAS.map((area) => (
                        <option key={area} value={area} className="bg-[#111111]">
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="fincore-notes"
                      className="font-mono-tech mb-2 block text-[11px] uppercase tracking-[0.14em] text-[#737373]"
                    >
                      Context (Optional)
                    </label>
                    <textarea
                      id="fincore-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Outline deployment environment, core systems, or evaluation scope."
                      className="w-full resize-none rounded-[4px] border border-white/[0.14] bg-[#050505] px-3.5 py-2.5 font-display text-[14px] text-[#F5F5F5] placeholder:text-[#737373] transition-colors focus:border-white/40 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="font-mono-tech text-[12px] text-[#C81B1C]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="btn-primary !py-3 !px-6 text-[14px] cursor-pointer"
                    >
                      <span>{formOpen ? "Prepare Briefing Request" : "Book a Demo"}</span>
                      <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="font-mono-tech text-[11px] text-[#737373]">
                      NO EXTERNAL DATA RETENTION
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
