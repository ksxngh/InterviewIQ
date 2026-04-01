import { useState } from "react";
import { COMPANY_COLORS, TOPIC_ICONS } from "../constants";

// ─── Spinner ─────────────────────────────────────────────────────────────────
export function Spinner({ size = 20 }) {
  return (
    <div style={{
      width: size, height: size,
      border: "2px solid var(--border2)",
      borderTop: "2px solid var(--purple)",
      borderRadius: "50%",
      animation: "spin 0.7s linear infinite",
      display: "inline-block",
      flexShrink: 0,
    }} />
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({ children, color = "var(--purple)", small }) {
  return (
    <span style={{
      background: `${color}22`, color,
      border: `1px solid ${color}44`,
      borderRadius: 4,
      padding: small ? "2px 6px" : "4px 10px",
      fontSize: small ? 10 : 11,
      fontFamily: "var(--font-mono)",
      fontWeight: 500,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

// ─── DiffBadge ────────────────────────────────────────────────────────────────
export function DiffBadge({ difficulty }) {
  const colors = { Easy: "#00E896", Medium: "#FFD166", Hard: "#FF5C5C" };
  return <Badge color={colors[difficulty] || "var(--text2)"}>{difficulty}</Badge>;
}

// ─── Button ───────────────────────────────────────────────────────────────────
export function Button({ children, onClick, variant = "primary", disabled, loading, style: s }) {
  const base = {
    fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 13,
    letterSpacing: "0.08em", textTransform: "uppercase",
    cursor: disabled || loading ? "not-allowed" : "pointer",
    border: "none", borderRadius: 8, padding: "10px 20px",
    display: "inline-flex", alignItems: "center", gap: 8,
    transition: "all 0.2s", opacity: disabled ? 0.5 : 1,
    ...s,
  };
  const variants = {
    primary: { background: "var(--purple)", color: "#fff", boxShadow: "0 0 20px rgba(124,92,252,0.3)" },
    ghost:   { background: "transparent", color: "var(--text2)", border: "1px solid var(--border2)" },
    danger:  { background: "#FF5C5C22", color: "#FF5C5C", border: "1px solid #FF5C5C44" },
    success: { background: "#00E89622", color: "#00E896", border: "1px solid #00E89644" },
    cyan:    { background: "#00D4FF22", color: "#00D4FF", border: "1px solid #00D4FF44" },
  };
  return (
    <button
      onClick={!disabled && !loading ? onClick : undefined}
      style={{ ...base, ...variants[variant] }}
      onMouseEnter={e => { if (!disabled && !loading) e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; }}
    >
      {loading ? <Spinner /> : children}
    </button>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({ value, onChange, options, placeholder }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        background: "var(--bg3)", color: "var(--text)",
        border: "1px solid var(--border2)", borderRadius: 8,
        padding: "10px 14px", fontFamily: "var(--font-head)",
        fontSize: 13, fontWeight: 600, cursor: "pointer",
        outline: "none", minWidth: 160, appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%238899BB' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
        paddingRight: 32,
      }}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(o => (
        <option key={o.value || o} value={o.value || o}>{o.label || o}</option>
      ))}
    </select>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style: s, hover = false, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
      style={{
        background: "var(--card)",
        border: `1px solid ${hov ? "var(--purple)" : "var(--border)"}`,
        borderRadius: 12, padding: 20, transition: "all 0.2s",
        cursor: onClick ? "pointer" : "default",
        boxShadow: hov ? "0 0 30px rgba(124,92,252,0.15)" : "none",
        transform: hov ? "translateY(-2px)" : "none",
        ...s,
      }}
    >{children}</div>
  );
}

// ─── TopNav ───────────────────────────────────────────────────────────────────
export function TopNav({ activePath, attempts = [] }) {
  return (
    <nav style={{
      background: "var(--bg2)", borderBottom: "1px solid var(--border)",
      padding: "0 32px", display: "flex", alignItems: "center",
      justifyContent: "space-between", height: 60,
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, background: "var(--purple)", borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 800, animation: "glow 3s ease-in-out infinite",
          }}>⚡</div>
          <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text)" }}>
            Interview<span style={{ color: "var(--purple2)" }}>IQ</span>
          </span>
        </a>
        <div style={{ height: 20, width: 1, background: "var(--border)" }} />
        {[
          { href: "/generate", label: "Practice" },
          { href: "/dashboard", label: "Dashboard" },
        ].map(item => (
          <a key={item.href} href={item.href} style={{
            textDecoration: "none",
            color: activePath === item.href ? "var(--purple2)" : "var(--text2)",
            fontFamily: "var(--font-head)", fontSize: 13, fontWeight: 700,
            letterSpacing: "0.05em", textTransform: "uppercase", padding: "4px 0",
            borderBottom: activePath === item.href ? "2px solid var(--purple)" : "2px solid transparent",
            transition: "all 0.2s",
          }}>{item.label}</a>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text2)" }}>
          <span style={{ color: "var(--purple2)", fontWeight: 700 }}>{attempts}</span> solved
        </span>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "linear-gradient(135deg, var(--purple), var(--cyan))",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 700,
        }}>U</div>
      </div>
    </nav>
  );
}

// ─── ProblemCard ─────────────────────────────────────────────────────────────
export function ProblemCard({ problem, index, onOpen }) {
  const topicIcon = TOPIC_ICONS[problem.topic?.toLowerCase()] || TOPIC_ICONS.default;
  const companyColor = COMPANY_COLORS[problem.company] || "var(--purple)";

  return (
    <Card
      hover
      onClick={() => onOpen(problem)}
      style={{ animation: `slideUp 0.4s ease ${index * 0.1}s both`, cursor: "pointer" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{
          width: 36, height: 36, background: `${companyColor}22`,
          borderRadius: 8, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 18,
        }}>{topicIcon}</div>
        <DiffBadge difficulty={problem.difficulty} />
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>{problem.title}</h3>
      <p style={{
        fontSize: 13, color: "var(--text2)", lineHeight: 1.6, marginBottom: 16,
        display: "-webkit-box", WebkitLineClamp: 3,
        WebkitBoxOrient: "vertical", overflow: "hidden",
      }}>{problem.description}</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        <Badge small>{problem.topic}</Badge>
        <Badge small color="var(--cyan)">⏱ {problem.time_complexity_hint}</Badge>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: companyColor }} />
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text2)" }}>{problem.company}</span>
        </div>
        <span style={{ fontSize: 12, color: "var(--purple2)", fontWeight: 700 }}>Solve →</span>
      </div>
    </Card>
  );
}
