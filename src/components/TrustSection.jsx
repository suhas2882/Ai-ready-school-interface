const TESTIMONIALS = [
  {
    quote: "The AI-Ready School App is a game-changer. It simplifies routine tasks like generating worksheets and lesson plans, while creating engaging content that makes complex topics easier to teach.",
    name: "Mansi Sharma",
    role: "TGT English",
    school: "NH Goel World School, Raipur",
    initial: "M",
    avatarBg: "rgba(79,110,247,0.2)",
    avatarBorder: "rgba(79,110,247,0.3)",
  },
  {
    quote: "It lets me create personalised lesson plans with subtopics, worksheets, anchor charts, and video links. It's like having multiple search engines rolled into one smart teaching assistant.",
    name: "Shraddha Tripathy",
    role: "Primary Math",
    school: "NH Goel World School, Raipur",
    initial: "S",
    avatarBg: "rgba(52,211,153,0.15)",
    avatarBorder: "rgba(52,211,153,0.25)",
  },
  {
    quote: "AI Ready School is a one-stop solution for educators. It streamlines tasks like creating test papers, generating answer keys, and building activity-based lesson plans.",
    name: "Jayesh Agrawal",
    role: "PGT Physics",
    school: "Brighton International School, Raipur",
    initial: "J",
    avatarBg: "rgba(251,191,36,0.15)",
    avatarBorder: "rgba(251,191,36,0.25)",
  },
];

const SCHOOLS = [
  "NH Goel World School",
  "Ryan International",
  "Brahmvid Global School",
  "Brighton International",
];

export default function TrustSection() {
  return (
    <section id="testimonials" className="relative py-24 px-6 md:px-8"
      style={{ background: "rgba(79,110,247,0.015)" }}>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-[5px] rounded-full font-mono-ui text-[10px] text-accent-lt bg-accent-dim border border-accent/20 mb-4">
            TRUSTED BY EDUCATORS
          </span>
          <h2 className="font-display text-[clamp(22px,3vw,36px)] font-extrabold text-white tracking-[-0.02em] mb-2">
            Educators See the Difference
          </h2>
          <p className="text-[13px] text-ghost">
            Over <strong className="text-white">10,000+</strong> students and teachers across India trust AI Ready School
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-9">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                background: "rgba(27,34,54,0.4)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Big quote mark */}
              <div className="font-display text-[30px] leading-none text-ghost/20 mb-2 select-none">"</div>
              <p className="text-[12px] text-ghost leading-[1.65] mb-4 flex-1">{t.quote}</p>

              {/* Author */}
              <div className="flex items-center gap-[10px] pt-3 border-t border-white/5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-display text-[12px] font-bold text-white flex-shrink-0"
                  style={{ background: t.avatarBg, border: `1px solid ${t.avatarBorder}` }}
                >
                  {t.initial}
                </div>
                <div>
                  <div className="text-[12px] font-medium text-white">{t.name}</div>
                  <div className="text-[11px] text-muted">{t.role} · {t.school}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* School name pills */}
        <div className="flex flex-wrap gap-[10px] justify-center">
          {SCHOOLS.map((name) => (
            <div
              key={name}
              className="px-4 py-[7px] rounded-lg font-mono-ui text-[11px] text-muted"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
