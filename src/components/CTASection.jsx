export default function CTASection() {
  return (
    <>
      {/* ── Final CTA ── */}
      <section id="contact" className="py-16 px-6 md:px-8">
        <div
          className="max-w-[640px] mx-auto rounded-3xl p-12 text-center relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(79,110,247,0.12), rgba(27,34,54,0.7))",
            border: "1px solid rgba(79,110,247,0.2)",
            boxShadow: "0 0 60px rgba(79,110,247,0.08)",
          }}
        >
          {/* Glow orb */}
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
            style={{ background: "rgba(79,110,247,0.15)", filter: "blur(40px)" }}
          />

          <div className="relative z-10">
            <span className="inline-block px-3 py-[5px] rounded-full font-mono-ui text-[10px] text-accent-lt bg-accent-dim border border-accent/20 mb-5">
              GET STARTED
            </span>

            <h2 className="font-display text-[clamp(22px,3vw,30px)] font-extrabold text-white leading-[1.15] tracking-[-0.02em] mb-3">
              Ready to Lead the AI Era<br />in Your School?
            </h2>

            <p className="text-[13px] text-ghost leading-[1.7] mb-7 max-w-[380px] mx-auto">
              Book a personalised demo. We'll walk you through the full ecosystem and design a rollout plan that fits your timeline.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5">
              <a
                href="https://www.aireadyschool.com/schedule-a-call"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 text-[14px] font-medium bg-accent hover:bg-accent-lt text-white rounded-xl transition-all glow-btn"
              >
                Book a Demo →
              </a>
              <a
                href="https://www.aireadyschool.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 text-[14px] font-medium glass hover:bg-white/10 text-white rounded-xl transition-all"
              >
                Visit Full Website
              </a>
            </div>

            <p className="font-mono-ui text-[11px] text-muted">
              Typical onboarding: 4–6 weeks · On-premise available · Data privacy guaranteed
            </p>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(79,110,247,0.15), transparent)", margin: "0 32px" }} />

      {/* ── Footer ── */}
      <footer className="px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
              <path d="M12 2L4 7v10l8 5 8-5V7L12 2z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-display text-[14px] font-bold text-white">
            AI Ready <span className="text-accent-lt">School</span>
          </span>
        </div>
        <p className="font-mono-ui text-[11px] text-muted text-center sm:text-right">
          Redesigned as a UI/UX assessment · Original content © AI Ready School
        </p>
      </footer>
    </>
  );
}
