import { useNavigate } from "react-router-dom";
import { COMPANIES, COMPANY_COLORS } from "../constants";
import { Button } from "../components/UI";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "calc(100vh - 60px)", display: "flex",
      flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: 40, position: "relative", overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "linear-gradient(var(--purple) 1px, transparent 1px), linear-gradient(90deg, var(--purple) 1px, transparent 1px)",
        backgroundSize: "40px 40px", pointerEvents: "none",
      }} />
      {/* Glow orbs */}
      <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, background: "radial-gradient(circle, rgba(124,92,252,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 300, height: 300, background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ position: "relative", textAlign: "center", maxWidth: 720, animation: "fadeUp 0.8s ease" }}>
        {/* Pill */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "var(--bg3)", border: "1px solid var(--border2)",
          borderRadius: 100, padding: "6px 16px", marginBottom: 32,
        }}>
          <span style={{ width: 6, height: 6, background: "var(--green)", borderRadius: "50%", animation: "pulse 2s ease-in-out infinite" }} />
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            AI-Powered Interview Prep
          </span>
        </div>

        {/* Headline */}
        <h1 style={{ fontSize: "clamp(40px, 7vw, 80px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", marginBottom: 24 }}>
          Prepare smarter.<br />
          <span style={{ background: "linear-gradient(135deg, var(--purple2) 0%, var(--cyan) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Interview better.
          </span>
        </h1>

        <p style={{ fontSize: 18, color: "var(--text2)", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 40px" }}>
          Generate company-specific interview questions instantly with AI. Practice the exact patterns Google, Amazon, Meta and more actually ask.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Button onClick={() => navigate("/generate")} style={{ padding: "14px 32px", fontSize: 14, animation: "glow 3s ease-in-out infinite" }}>
            ⚡ Start Practicing
          </Button>
          <Button onClick={() => navigate("/dashboard")} variant="ghost" style={{ padding: "14px 32px", fontSize: 14 }}>
            📊 View Dashboard
          </Button>
        </div>

        {/* Company pills */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 60 }}>
          {COMPANIES.map(c => (
            <div key={c} onClick={() => navigate("/generate")} style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "var(--bg3)", border: "1px solid var(--border)",
              borderRadius: 100, padding: "8px 16px",
              animation: "fadeUp 0.8s ease", cursor: "pointer",
            }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: COMPANY_COLORS[c] }} />
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.05em" }}>{c}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: 40, justifyContent: "center",
          marginTop: 60, paddingTop: 40, borderTop: "1px solid var(--border)",
          flexWrap: "wrap",
        }}>
          {[
            ["AI-Generated", "Problems"],
            ["4", "Languages"],
            ["Real-time", "Feedback"],
          ].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: "var(--purple2)" }}>{val}</div>
              <div style={{ fontSize: 12, color: "var(--text3)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
