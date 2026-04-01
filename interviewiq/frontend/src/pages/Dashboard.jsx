import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { COMPANIES, DIFFICULTIES, COMPANY_COLORS } from "../constants";
import { Button, Card, Badge, DiffBadge, Spinner } from "../components/UI";
import { getProgress } from "../api";

const READINESS_TIERS = [
  { label: "Beginner",         threshold: 0,   color: "var(--text2)",  icon: "🌱" },
  { label: "Interview Ready",  threshold: 5,   color: "var(--yellow)", icon: "📈" },
  { label: "Strong Candidate", threshold: 7,   color: "var(--green)",  icon: "⭐" },
  { label: "FAANG Ready",      threshold: 8.5, color: "var(--cyan)",   icon: "🏆" },
];

function getReadinessTier(score) {
  for (let i = READINESS_TIERS.length - 1; i >= 0; i--) {
    if (score >= READINESS_TIERS[i].threshold) return READINESS_TIERS[i];
  }
  return READINESS_TIERS[0];
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getProgress();
      setStats(data);
    } catch (e) {
      setError(e.message || "Failed to load progress. Is the backend running?");
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "calc(100vh - 60px)", gap: 12 }}>
        <Spinner size={28} />
        <span style={{ color: "var(--text2)", fontFamily: "var(--font-mono)", fontSize: 13 }}>Loading your progress…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: 600, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚠</div>
        <div style={{ color: "var(--red)", fontSize: 14, fontFamily: "var(--font-mono)", marginBottom: 24 }}>{error}</div>
        <Button onClick={fetchStats}>Retry</Button>
      </div>
    );
  }

  const {
    total_attempts = 0,
    by_company = {},
    by_difficulty = {},
    topic_counts = {},
    weak_topics = [],
    avg_score = 0,
    best_score = 0,
    readiness_score = 0,
    readiness_label = "Beginner",
    recent_attempts = [],
  } = stats || {};

  const tier = getReadinessTier(readiness_score);
  const maxCompany = Math.max(...Object.values(by_company), 1);

  return (
    <div style={{ maxWidth: 1060, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ animation: "fadeUp 0.5s ease" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 36, flexWrap: "wrap", gap: 16 }}>
          <div>
            <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 8 }}>Progress Dashboard</h2>
            <p style={{ color: "var(--text2)", fontSize: 14 }}>Track your interview preparation journey</p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <Button onClick={fetchStats} variant="ghost">↻ Refresh</Button>
            <Button onClick={() => navigate("/generate")}>+ Practice More</Button>
          </div>
        </div>

        {/* Empty state */}
        {total_attempts === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "var(--text3)" }}>
            <div style={{ fontSize: 48, marginBottom: 16, animation: "float 3s ease-in-out infinite" }}>📊</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>No attempts yet</div>
            <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", marginBottom: 24 }}>Solve problems and get AI feedback to see your progress here</div>
            <Button onClick={() => navigate("/generate")}>Start Practicing</Button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

            {/* ── Stat cards ── */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
              {[
                { label: "Problems Attempted", value: total_attempts,            icon: "⚡", color: "var(--purple)"  },
                { label: "Average Score",       value: `${avg_score}/10`,         icon: "📊", color: "var(--cyan)"    },
                { label: "Best Score",          value: `${best_score}/10`,        icon: "🏆", color: "var(--yellow)"  },
                { label: "Companies Covered",   value: Object.values(by_company).filter(v => v > 0).length, icon: "🏢", color: "var(--green)" },
              ].map(stat => (
                <Card key={stat.label} style={{ padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{stat.label}</div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: stat.color, fontFamily: "var(--font-mono)" }}>{stat.value}</div>
                    </div>
                    <div style={{ fontSize: 24 }}>{stat.icon}</div>
                  </div>
                </Card>
              ))}
            </div>

            {/* ── Readiness Score ── */}
            <Card style={{
              padding: 28,
              background: "linear-gradient(135deg, var(--bg2), var(--bg3))",
              border: `1px solid ${tier.color}44`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
                <div>
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
                    Interview Readiness Score
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: 48 }}>{tier.icon}</span>
                    <div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: tier.color }}>{readiness_label}</div>
                      <div style={{ fontSize: 13, color: "var(--text2)", fontFamily: "var(--font-mono)", marginTop: 4 }}>
                        Based on {total_attempts} attempt{total_attempts !== 1 ? "s" : ""} · avg {avg_score}/10
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tier ladder */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {READINESS_TIERS.map(t => (
                    <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 10, height: 10, borderRadius: "50%",
                        background: readiness_score >= t.threshold ? t.color : "var(--border2)",
                        boxShadow: readiness_score >= t.threshold ? `0 0 6px ${t.color}` : "none",
                      }} />
                      <span style={{
                        fontSize: 12, fontFamily: "var(--font-mono)",
                        color: readiness_score >= t.threshold ? t.color : "var(--text3)",
                        fontWeight: readiness_score >= t.threshold ? 700 : 400,
                      }}>{t.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* ── Company + Difficulty ── */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

              {/* By Company bar chart */}
              <Card>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 20 }}>Attempts by Company</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {COMPANIES.map(c => (
                    <div key={c}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ width: 8, height: 8, borderRadius: "50%", background: COMPANY_COLORS[c] }} />
                          <span style={{ fontSize: 12, fontFamily: "var(--font-mono)" }}>{c}</span>
                        </div>
                        <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text2)" }}>
                          {by_company[c] || 0}
                        </span>
                      </div>
                      <div style={{ height: 4, background: "var(--border)", borderRadius: 2 }}>
                        <div style={{
                          height: "100%", borderRadius: 2,
                          background: COMPANY_COLORS[c],
                          width: `${((by_company[c] || 0) / maxCompany) * 100}%`,
                          transition: "width 1s ease",
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* By Difficulty + Weak topics */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <Card>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 16 }}>By Difficulty</div>
                  <div style={{ display: "flex", gap: 12 }}>
                    {DIFFICULTIES.map(d => {
                      const colors = { Easy: "var(--green)", Medium: "var(--yellow)", Hard: "var(--red)" };
                      return (
                        <div key={d} style={{ flex: 1, background: "var(--bg3)", borderRadius: 8, padding: 12, textAlign: "center" }}>
                          <div style={{ fontSize: 22, fontWeight: 800, color: colors[d], fontFamily: "var(--font-mono)" }}>
                            {by_difficulty[d] || 0}
                          </div>
                          <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 4 }}>{d}</div>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                {weak_topics.length > 0 && (
                  <Card>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 14 }}>⚠ Weak Topics</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {weak_topics.map(t => (
                        <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ color: "var(--red)", fontSize: 14 }}>◉</span>
                            <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: "var(--text2)" }}>{t}</span>
                          </div>
                          <span style={{ fontSize: 11, color: "var(--red)", fontFamily: "var(--font-mono)" }}>needs work</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Topic breakdown */}
                {Object.keys(topic_counts).length > 0 && (
                  <Card>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 14 }}>Topics Practiced</div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {Object.entries(topic_counts).map(([t, count]) => (
                        <div key={t} style={{ display: "flex", alignItems: "center", gap: 4, background: "var(--bg3)", borderRadius: 6, padding: "4px 10px" }}>
                          <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text2)" }}>{t}</span>
                          <span style={{ fontSize: 11, color: "var(--purple2)", fontWeight: 700 }}>×{count}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
              </div>
            </div>

            {/* ── Recent Attempts ── */}
            {recent_attempts.length > 0 && (
              <Card>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 16 }}>Recent Attempts</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {recent_attempts.map((a, i) => (
                    <div key={i} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "10px 14px", background: "var(--bg3)", borderRadius: 8,
                      animation: `slideUp 0.3s ease ${i * 0.05}s both`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{
                          width: 34, height: 34, borderRadius: 8,
                          background: `${COMPANY_COLORS[a.company] || "var(--purple)"}22`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 13, fontWeight: 800, color: COMPANY_COLORS[a.company] || "var(--purple)",
                        }}>
                          {(a.company || "?")[0]}
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                            {a.problem_title || "Unknown Problem"}
                          </div>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            {a.company && <Badge small color={COMPANY_COLORS[a.company]}>{a.company}</Badge>}
                            {a.difficulty && <DiffBadge difficulty={a.difficulty} />}
                            {a.language && <Badge small color="var(--text3)">{a.language}</Badge>}
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{
                          fontSize: 20, fontWeight: 800, fontFamily: "var(--font-mono)",
                          color: a.success_score >= 8 ? "var(--green)" : a.success_score >= 6 ? "var(--yellow)" : "var(--red)",
                        }}>
                          {(a.success_score || 0).toFixed(1)}
                          <span style={{ fontSize: 12, color: "var(--text3)" }}>/10</span>
                        </div>
                        <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "var(--font-mono)", marginTop: 2 }}>
                          {a.timestamp ? new Date(a.timestamp).toLocaleDateString() : ""}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

          </div>
        )}
      </div>
    </div>
  );
}
