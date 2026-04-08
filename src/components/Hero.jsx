import { useEffect, useRef } from "react";

const STATS = [
  { value: "10K+",  label: "Students & Teachers" },
  { value: "5",     label: "AI Products" },
  { value: "30+",   label: "AI Tools" },
  { value: "4–6wk", label: "Onboarding" },
];

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll(".will-fade");
    els?.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 100 + i * 120);
    });
  }, []);

  const fadeStyle = {
    opacity: 0,
    transform: "translateY(22px)",
    transition: "opacity 0.65s ease, transform 0.65s ease",
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center pt-16 overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(79,110,247,0.18) 0%, transparent 65%)" }}
      />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,110,247,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(79,110,247,0.04) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "rgba(79,110,247,0.07)", filter: "blur(60px)" }} />
      <div className="absolute top-1/3 right-1/4 w-52 h-52 rounded-full pointer-events-none"
        style={{ background: "rgba(232,196,106,0.06)", filter: "blur(50px)" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        {/* Badge */}
        <div className="will-fade inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/[0.08] font-mono-ui text-[11px] text-accent-lt mb-7" style={fadeStyle}>
          <span className="w-[7px] h-[7px] rounded-full bg-emerald inline-block animate-pulse-green" />
          India's first complete K-12 AI ecosystem
        </div>

        {/* Headline */}
        <h1 className="will-fade font-display text-[clamp(32px,5.5vw,62px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white mb-5" style={fadeStyle}>
          Every School Needs<br />
          <span className="text-shimmer">Transformative AI.</span><br />
          Not Decorative.
        </h1>

        {/* Sub */}
        <p className="will-fade text-[15px] text-ghost max-w-[520px] mx-auto mb-8 leading-[1.75]" style={fadeStyle}>
          A complete AI layer for K-12 schools — personalised student companions, intelligent teacher tools, hands-on innovation labs, and secure on-premise infrastructure.
        </p>

        {/* CTAs */}
        <div className="will-fade flex flex-col sm:flex-row items-center justify-center gap-3 mb-14" style={fadeStyle}>
          <a
            href="#contact"
            className="px-8 py-3 text-[14px] font-medium bg-accent hover:bg-accent-lt text-white rounded-xl transition-all glow-btn"
          >
            Book a Demo →
          </a>
          <a
            href="#products"
            className="px-8 py-3 text-[14px] font-medium glass hover:bg-white/10 text-white rounded-xl transition-all"
          >
            Explore Products
          </a>
        </div>

        {/* Stats */}
        <div
          className="will-fade grid grid-cols-4 max-w-[440px] mx-auto overflow-hidden rounded-2xl border border-white/[0.06]"
          style={{ ...fadeStyle, background: "rgba(255,255,255,0.015)" }}
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`py-4 text-center ${i !== STATS.length - 1 ? "border-r border-white/[0.06]" : ""}`}
              style={{ background: "#0D1020" }}
            >
              <div className="font-display text-[22px] font-bold text-white">{s.value}</div>
              <div className="font-mono-ui text-[10px] text-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted">
        <span className="font-mono-ui text-[10px]">scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  );
}
