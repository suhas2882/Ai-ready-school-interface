import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Products",   href: "#products" },
  { label: "Use Cases",  href: "#usecases" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Resources",  href: "#resources" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-xl shadow-ink/60" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center glow-btn transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
              <path d="M12 2L4 7v10l8 5 8-5V7L12 2z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M12 7l4 2.5v5L12 17l-4-2.5v-5L12 7z" fill="rgba(255,255,255,0.25)"/>
            </svg>
          </div>
          <span className="font-display font-bold text-[15px] text-white tracking-tight">
            AI Ready <span className="text-accent-lt">School</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="px-4 py-2 text-[13px] text-muted hover:text-white transition-colors rounded-lg hover:bg-white/[0.06]">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a href="https://app.aireadyschool.com/sign-in" className="px-4 py-2 text-[13px] text-muted hover:text-white transition-colors">
            Sign in
          </a>
          <a href="#contact" className="px-5 py-2 text-[13px] font-medium bg-accent hover:bg-accent-lt text-white rounded-xl transition-all glow-btn">
            Book a Demo
          </a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-muted hover:text-white transition-colors" aria-label="Toggle menu">
          <div className="w-5 h-[18px] flex flex-col justify-between">
            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-white/5 px-8 py-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="py-2.5 text-sm text-muted hover:text-white transition-colors">
              {item.label}
            </a>
          ))}
          <div className="pt-3 mt-1 border-t border-white/5 flex flex-col gap-2">
            <a href="https://app.aireadyschool.com/sign-in" className="py-2 text-sm text-muted">Sign in</a>
            <a href="#contact" className="py-3 text-sm text-center bg-accent text-white rounded-xl font-medium">Book a Demo</a>
          </div>
        </div>
      )}
    </header>
  );
}
