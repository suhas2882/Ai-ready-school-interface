import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import TrustSection from "../components/TrustSection";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <div style={{ backgroundColor: "#0A0E1A", minHeight: "100vh" }}>
      <Navbar />
      <main>
        <Hero />
        {/* Divider */}
        <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(79,110,247,0.15), transparent)", margin: "0 32px" }} />
        <Products />
        {/* Divider */}
        <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(79,110,247,0.15), transparent)", margin: "0 32px" }} />
        <TrustSection />
        <CTASection />
      </main>
    </div>
  );
}
