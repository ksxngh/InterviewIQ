import { Spinner } from "./UI";

export default function FeedbackPanel({ feedback, loading }) {
  if (!loading && !feedback) return null;

  return (
    <div style={{
      borderTop: "1px solid var(--border)", paddingTop: 20,
      animation: "slideUp 0.4s ease",
    }}>
      <div style={{
        fontSize: 13, fontWeight: 700, marginBottom: 16,
        display: "flex", alignItems: "center", gap: 8,
      }}>
        🤖 AI Feedback
        {loading && <Spinner />}
      </div>

      {loading && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[80, 100, 60, 90].map((w, i) => (
            <div key={i} style={{
              height: 10, background: "var(--border2)", borderRadius: 4,
              width: `${w}%`, animation: "pulse 1.5s ease-in-out infinite",
              animationDelay: `${i * 0.1}s`,
            }} />
          ))}
        </div>
      )}

      {feedback?.error && (
        <div style={{ color: "var(--red)", fontSize: 13, fontFamily: "var(--font-mono)" }}>
          ⚠ {feedback.error}
        </div>
      )}

      {feedback && !feedback.error && !loading && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Score bar */}
          <div style={{
            background: "var(--bg3)", borderRadius: 10, padding: 16,
            border: `1px solid ${feedback.score >= 8 ? "#00E89644" : feedback.score >= 6 ? "#FFD16644" : "#FF5C5C44"}`,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>Overall Score</span>
              <span style={{
                fontSize: 28, fontWeight: 800, fontFamily: "var(--font-mono)",
                color: feedback.score >= 8 ? "var(--green)" : feedback.score >= 6 ? "var(--yellow)" : "var(--red)",
              }}>
                {feedback.score}
                <span style={{ fontSize: 14, color: "var(--text3)" }}>/10</span>
              </span>
            </div>
            <div style={{ marginTop: 10, height: 6, background: "var(--border)", borderRadius: 3 }}>
              <div style={{
                height: "100%", borderRadius: 3,
                width: `${(feedback.score / 10) * 100}%`,
                background: feedback.score >= 8 ? "var(--green)" : feedback.score >= 6 ? "var(--yellow)" : "var(--red)",
                transition: "width 1s ease",
              }} />
            </div>
          </div>

          {/* Complexities */}
          <div style={{ display: "flex", gap: 8 }}>
            {[["Time", feedback.time_complexity, "var(--yellow)"], ["Space", feedback.space_complexity, "var(--cyan)"]].map(([label, val, color]) => (
              <div key={label} style={{
                flex: 1, background: "var(--bg3)", borderRadius: 8, padding: 10, textAlign: "center",
              }}>
                <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{label}</div>
                <div style={{ fontFamily: "var(--font-mono)", color, fontWeight: 700, fontSize: 13 }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Correctness */}
          {feedback.correctness && (
            <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.6, fontStyle: "italic", padding: "10px 12px", background: "var(--bg3)", borderRadius: 8 }}>
              "{feedback.correctness}"
            </div>
          )}

          {/* Strengths */}
          {feedback.strengths?.length > 0 && (
            <div>
              <div style={{ fontSize: 11, color: "var(--green)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>✓ Strengths</div>
              {feedback.strengths.map((s, i) => (
                <div key={i} style={{ fontSize: 12, color: "var(--text2)", marginBottom: 5, paddingLeft: 12, borderLeft: "2px solid var(--green)" }}>{s}</div>
              ))}
            </div>
          )}

          {/* Weaknesses */}
          {feedback.weaknesses?.length > 0 && (
            <div>
              <div style={{ fontSize: 11, color: "var(--red)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>⚠ Weaknesses</div>
              {feedback.weaknesses.map((w, i) => (
                <div key={i} style={{ fontSize: 12, color: "var(--text2)", marginBottom: 5, paddingLeft: 12, borderLeft: "2px solid var(--red)" }}>{w}</div>
              ))}
            </div>
          )}

          {/* Edge cases */}
          {feedback.edge_cases_missed?.length > 0 && (
            <div>
              <div style={{ fontSize: 11, color: "var(--yellow)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>⊛ Edge Cases Missed</div>
              {feedback.edge_cases_missed.map((e, i) => (
                <div key={i} style={{ fontSize: 12, color: "var(--text2)", marginBottom: 5, paddingLeft: 12, borderLeft: "2px solid var(--yellow)" }}>{e}</div>
              ))}
            </div>
          )}

          {/* Optimization */}
          {feedback.optimization && (
            <div style={{ background: "var(--bg3)", borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 11, color: "var(--purple2)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>💡 Optimization</div>
              <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.6 }}>{feedback.optimization}</div>
            </div>
          )}

          {/* Better approach */}
          {feedback.better_approach && feedback.better_approach !== "N/A" && (
            <div style={{ background: "var(--bg3)", borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 11, color: "var(--cyan)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>🔄 Better Approach</div>
              <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.6 }}>{feedback.better_approach}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
