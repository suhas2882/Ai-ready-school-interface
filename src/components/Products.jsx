import { useRef, useEffect, useState } from "react";

const PRODUCTS = [
  {
    id: "cypher",
    name: "Cypher",
    tag: "AI FOR STUDENTS",
    tagStyle: { background: "rgba(79,110,247,0.12)", color: "#7B93FF" },
    accent: "#4F6EF7",
    accentBg: "rgba(79,110,247,0.12)",
    accentBorder: "rgba(79,110,247,0.4)",
    accentGlow: "rgba(79,110,247,0.12)",
    subtitle: "AI Learning Companion",
    desc: "Guides students to think deeper — not just get answers. Cypher understands each student's learning style and builds independent thinkers.",
    features: ["Understands learning styles", "Guides thinking, not answers", "Builds independent learners"],
    href: "https://www.aireadyschool.com/cypher",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="24" height="24">
        <circle cx="20" cy="20" r="14" stroke="#4F6EF7" strokeWidth="1.5"/>
        <circle cx="20" cy="20" r="5" fill="rgba(79,110,247,0.3)" stroke="#4F6EF7" strokeWidth="1.2"/>
        <path d="M20 6v5M20 29v5M6 20h5M29 20h5M10.1 10.1l3.5 3.5M26.5 26.5l3.5 3.5M29.9 10.1l-3.5 3.5M13.5 26.5l-3.5 3.5"
          stroke="#4F6EF7" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "morpheus",
    name: "Morpheus",
    tag: "AI FOR TEACHERS",
    tagStyle: { background: "rgba(52,211,153,0.1)", color: "#34D399" },
    accent: "#34D399",
    accentBg: "rgba(52,211,153,0.1)",
    accentBorder: "rgba(52,211,153,0.35)",
    accentGlow: "rgba(52,211,153,0.1)",
    subtitle: "AI Teaching Agent",
    desc: "Reduces educator workload while deepening every student's learning experience through AI-powered planning and assessment.",
    features: ["Lesson plan generation", "AI-powered assessments", "Real-time student insights"],
    href: "https://www.aireadyschool.com/morpheus",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="24" height="24">
        <rect x="5" y="7" width="22" height="16" rx="2.5" stroke="#34D399" strokeWidth="1.5"/>
        <path d="M9 12h14M9 16h9M9 20h6" stroke="#34D399" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="30" cy="28" r="6" fill="#111827" stroke="#34D399" strokeWidth="1.5"/>
        <path d="M27.5 28l2 2 3.5-3.5" stroke="#34D399" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "zion",
    name: "Zion",
    tag: "AI TOOL SUITE",
    tagStyle: { background: "rgba(251,191,36,0.1)", color: "#FBBF24" },
    accent: "#FBBF24",
    accentBg: "rgba(251,191,36,0.1)",
    accentBorder: "rgba(251,191,36,0.35)",
    accentGlow: "rgba(251,191,36,0.08)",
    subtitle: "30+ AI Tools, One Platform",
    desc: "Every AI tool your school needs — for learning, creative work, research, and projects — in a single safe environment.",
    features: ["30+ tools in one platform", "Safe and structured AI use", "Fully integrated"],
    href: "https://www.aireadyschool.com/zion",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="24" height="24">
        <rect x="5" y="5" width="12" height="12" rx="2" stroke="#FBBF24" strokeWidth="1.5"/>
        <rect x="5" y="23" width="12" height="12" rx="2" stroke="#FBBF24" strokeWidth="1.5"/>
        <rect x="23" y="5" width="12" height="12" rx="2" stroke="#FBBF24" strokeWidth="1.5"/>
        <rect x="23" y="23" width="12" height="12" rx="2" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="2 2"/>
      </svg>
    ),
  },
  {
    id: "neo",
    name: "NEO",
    tag: "AI INNOVATION LAB",
    tagStyle: { background: "rgba(248,113,113,0.1)", color: "#F87171" },
    accent: "#F87171",
    accentBg: "rgba(248,113,113,0.1)",
    accentBorder: "rgba(248,113,113,0.35)",
    accentGlow: "rgba(248,113,113,0.08)",
    subtitle: "AI Innovation Center",
    desc: "Turn your school into a hands-on AI lab. Students don't just learn about AI — they build with robotics, XR, and emerging tools.",
    features: ["Hands-on AI & robotics lab", "Project-based learning", "AI, XR and emerging tech"],
    href: "https://www.aireadyschool.com/neo",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="24" height="24">
        <path d="M20 4l14 8v16l-14 8L6 28V12l14-8z" stroke="#F87171" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M20 4v28M6 12l14 8 14-8" stroke="#F87171" strokeWidth="1.3" strokeLinejoin="round"/>
        <circle cx="20" cy="20" r="3.5" fill="rgba(248,113,113,0.25)" stroke="#F87171" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    id: "matrix",
    name: "Matrix",
    tag: "AI INFRASTRUCTURE",
    tagStyle: { background: "rgba(255,255,255,0.05)", color: "#A8B4CC" },
    accent: "#A8B4CC",
    accentBg: "rgba(255,255,255,0.05)",
    accentBorder: "rgba(168,180,204,0.3)",
    accentGlow: "rgba(168,180,204,0.06)",
    subtitle: "Complete AI Infrastructure",
    desc: "Local AI servers and models with on-premise data sovereignty. The secure backbone every school needs to run AI at scale.",
    features: ["Local AI servers & models", "On-premise data privacy", "Campus-wide AI intelligence"],
    href: "https://www.aireadyschool.com/matrix",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="24" height="24">
        <rect x="4" y="6" width="32" height="9" rx="2" stroke="#A8B4CC" strokeWidth="1.5"/>
        <rect x="4" y="19" width="32" height="9" rx="2" stroke="#A8B4CC" strokeWidth="1.5"/>
        <circle cx="30" cy="10.5" r="1.8" fill="#A8B4CC"/>
        <circle cx="25" cy="10.5" r="1.8" fill="#A8B4CC" fillOpacity="0.4"/>
        <circle cx="30" cy="23.5" r="1.8" fill="#A8B4CC"/>
        <circle cx="25" cy="23.5" r="1.8" fill="#A8B4CC" fillOpacity="0.4"/>
        <path d="M10 34h20M14 34v-6M20 34v-6M26 34v-6" stroke="#A8B4CC" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
];

function CheckIcon({ color }) {
  return (
    <div className="w-[14px] h-[14px] rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: color + "22" }}>
      <svg viewBox="0 0 10 10" width="10" height="10" fill="none">
        <path d="M2 5l2 2 4-4" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 12 12" width="11" height="11" fill="none">
      <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ProductCard({ p, delay }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          if (cardRef.current) {
            cardRef.current.style.opacity = "1";
            cardRef.current.style.transform = "translateY(0)";
          }
        }, delay);
      }
    }, { threshold: 0.1 });
    if (cardRef.current) obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl p-[22px] cursor-pointer relative overflow-hidden"
      style={{
        opacity: 0,
        transform: "translateY(20px)",
        transition: "opacity 0.55s ease, transform 0.55s ease, border-color 0.2s, background 0.2s, box-shadow 0.2s",
        background: hovered ? "rgba(27,34,54,0.82)" : "rgba(27,34,54,0.45)",
        border: `1px solid ${hovered ? p.accentBorder : "rgba(255,255,255,0.06)"}`,
        boxShadow: hovered ? `0 8px 32px ${p.accentGlow}` : "none",
      }}
    >
      {/* Radial glow overlay on hover */}
      <div className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          background: `radial-gradient(ellipse at 80% -10%, ${p.accentGlow}, transparent 60%)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      <div className="relative z-10">
        {/* Tag */}
        <span className="inline-block px-[10px] py-[3px] rounded-full font-mono-ui text-[9px] font-medium mb-[14px]"
          style={p.tagStyle}>
          {p.tag}
        </span>

        {/* Icon + name */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: p.accentBg,
              transition: "transform 0.2s",
              transform: hovered ? "scale(1.08)" : "scale(1)" }}>
            {p.icon}
          </div>
          <div>
            <div className="font-display text-[18px] font-bold text-white leading-tight">{p.name}</div>
            <div className="text-[12px] text-muted mt-0.5">{p.subtitle}</div>
          </div>
        </div>

        {/* Desc */}
        <p className="text-[13px] text-ghost leading-[1.65] mb-[14px]">{p.desc}</p>

        {/* Features */}
        <ul className="flex flex-col gap-[6px] mb-4">
          {p.features.map((f) => (
            <li key={f} className="flex items-center gap-[7px] text-[12px] text-ghost">
              <CheckIcon color={p.accent} />
              {f}
            </li>
          ))}
        </ul>

        {/* Link */}
        <a href={p.href} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[12px] font-medium transition-all hover:gap-2.5"
          style={{ color: p.accent }}>
          Learn more <ArrowIcon />
        </a>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <section id="products" className="relative py-24 px-6 md:px-8">
      {/* Subtle section bg */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, transparent, rgba(27,34,54,0.12), transparent)" }} />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-[5px] rounded-full font-mono-ui text-[10px] text-accent-lt bg-accent-dim border border-accent/20 mb-4">
            THE ECOSYSTEM
          </span>
          <h2 className="font-display text-[clamp(24px,3.5vw,40px)] font-extrabold text-white leading-[1.1] tracking-[-0.02em] mb-3">
            Five Products. One Complete<br className="hidden sm:block" /> AI-Ready School.
          </h2>
          <p className="text-[14px] text-ghost max-w-[440px] mx-auto leading-[1.7]">
            Not a single tool — a full ecosystem designed to transform how students learn, teachers teach, and schools operate.
          </p>
        </div>

        {/* Top row: 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
          {PRODUCTS.slice(0, 3).map((p, i) => (
            <ProductCard key={p.id} p={p} delay={i * 80} />
          ))}
        </div>

        {/* Bottom row: 2 cards, centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-[740px] mx-auto">
          {PRODUCTS.slice(3).map((p, i) => (
            <ProductCard key={p.id} p={p} delay={(i + 3) * 80} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3 text-[14px] font-medium bg-accent hover:bg-accent-lt text-white rounded-xl transition-all glow-btn">
            See the Full Ecosystem in Action →
          </a>
        </div>
      </div>
    </section>
  );
}
