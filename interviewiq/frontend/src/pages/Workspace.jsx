import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LANGUAGES, LANGUAGE_LABELS, CODE_TEMPLATES, COMPANY_COLORS } from "../constants";
import { Button, Select, Badge, DiffBadge, Spinner } from "../components/UI";
import CodeEditor from "../components/CodeEditor";
import FeedbackPanel from "../components/FeedbackPanel";
import { submitSolution } from "../api";

export default function Workspace() {
  const navigate = useNavigate();
  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(CODE_TEMPLATES.python);
  const [feedback, setFeedback] = useState(null);
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [timerActive, setTimerActive] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  // Load problem from sessionStorage
  useEffect(() => {
    const raw = sessionStorage.getItem("activeProblem");
    if (raw) {
      try { setProblem(JSON.parse(raw)); }
      catch { navigate("/generate"); }
    } else {
      navigate("/generate");
    }
  }, [navigate]);

  // Countdown timer
  useEffect(() => {
    if (!timerActive || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timerActive, timeLeft]);

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");
  const isWarning = timeLeft < 300;
  const isExpired = timeLeft <= 0;

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setCode(CODE_TEMPLATES[lang]);
  };

  const handleGetFeedback = async () => {
    if (!problem) return;
    setLoadingFeedback(true);
    setFeedback(null);
    try {
      const fb = await submitSolution({
        problem_id: problem.id || null,
        problem_title: problem.title,
        problem_description: problem.description,
        code,
        language,
        difficulty: problem.difficulty,
        company: problem.company,
        topic: problem.topic,
      });
      setFeedback(fb);
    } catch (e) {
      setFeedback({ error: e.message || "Failed to get feedback. Is the backend running?" });
    }
    setLoadingFeedback(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimerActive(false);
    handleGetFeedback();
  };

  if (!problem) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "calc(100vh - 60px)" }}>
        <Spinner size={32} />
      </div>
    );
  }

  const companyColor = COMPANY_COLORS[problem.company] || "var(--purple)";
  const examples = typeof problem.examples === "string" ? JSON.parse(problem.examples) : (problem.examples || []);
  const constraints = typeof problem.constraints === "string" ? JSON.parse(problem.constraints) : (problem.constraints || []);

  return (
    <div style={{ height: "calc(100vh - 60px)", display: "flex", flexDirection: "column" }}>

      {/* ── Top bar ─────────────────────────────────────────────────────────── */}
      <div style={{
        background: "var(--bg2)", borderBottom: "1px solid var(--border)",
        padding: "10px 24px", display: "flex", alignItems: "center",
        justifyContent: "space-between", gap: 16, flexShrink: 0, flexWrap: "wrap",
      }}>
        {/* Left: back + problem info */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => navigate("/generate")}
            style={{ background: "none", border: "none", color: "var(--text2)", cursor: "pointer", fontSize: 22, lineHeight: 1 }}
          >←</button>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{problem.title}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 4, flexWrap: "wrap" }}>
              <Badge small color={companyColor}>{problem.company}</Badge>
              <DiffBadge difficulty={problem.difficulty} />
              {problem.topic && <Badge small>{problem.topic}</Badge>}
            </div>
          </div>
        </div>

        {/* Right: controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <Select
            value={language}
            onChange={handleLanguageChange}
            options={LANGUAGES.map(l => ({ value: l, label: LANGUAGE_LABELS[l] }))}
          />

          {/* Timer */}
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: 20, fontWeight: 700,
            color: isExpired ? "var(--red)" : isWarning ? "var(--red)" : "var(--text)",
            animation: isWarning && !isExpired ? "timerPulse 1s ease-in-out infinite" : "none",
            background: "var(--bg3)",
            border: `1px solid ${isWarning ? "#FF5C5C44" : "var(--border)"}`,
            borderRadius: 8, padding: "6px 16px", minWidth: 90, textAlign: "center",
          }}>
            {isExpired ? "00:00" : `${mins}:${secs}`}
          </div>

          <Button onClick={handleGetFeedback} loading={loadingFeedback} variant="cyan" disabled={loadingFeedback}>
            {!loadingFeedback && "🤖"} AI Feedback
          </Button>
          <Button onClick={handleSubmit} variant="success" disabled={submitted}>
            {submitted ? "✓ Submitted" : "✓ Submit"}
          </Button>
        </div>
      </div>

      {/* ── Split layout ────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* Left panel: problem description */}
        <div style={{
          width: "38%", borderRight: "1px solid var(--border)",
          overflowY: "auto", padding: 24,
          display: "flex", flexDirection: "column", gap: 20,
        }}>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>{problem.title}</h3>
            <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.8 }}>{problem.description}</p>
          </div>

          {/* Examples */}
          {examples.length > 0 && (
            <div>
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Examples</div>
              {examples.map((ex, i) => (
                <div key={i} style={{
                  background: "var(--bg3)", borderRadius: 8, padding: 14,
                  marginBottom: 10, borderLeft: "3px solid var(--purple)",
                }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, lineHeight: 1.8 }}>
                    <div><span style={{ color: "var(--text3)" }}>Input: </span><span style={{ color: "#C4D4FF" }}>{ex.input}</span></div>
                    <div><span style={{ color: "var(--text3)" }}>Output: </span><span style={{ color: "var(--green)" }}>{ex.output}</span></div>
                    {ex.explanation && <div style={{ color: "var(--text2)", marginTop: 4 }}>{ex.explanation}</div>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Constraints */}
          {constraints.length > 0 && (
            <div>
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Constraints</div>
              {constraints.map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 13, color: "var(--text2)", fontFamily: "var(--font-mono)" }}>
                  <span style={{ color: "var(--purple)" }}>•</span> {c}
                </div>
              ))}
            </div>
          )}

          {/* Complexity hints */}
          <div style={{ display: "flex", gap: 12 }}>
            {[
              ["Time Hint", problem.time_complexity_hint, "var(--yellow)"],
              ["Space Hint", problem.space_complexity_hint, "var(--cyan)"],
            ].map(([label, val, color]) => val && (
              <div key={label} style={{ flex: 1, background: "var(--bg3)", borderRadius: 8, padding: 12, textAlign: "center" }}>
                <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>{label}</div>
                <div style={{ fontFamily: "var(--font-mono)", color, fontWeight: 700 }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Feedback panel */}
          <FeedbackPanel feedback={feedback} loading={loadingFeedback} />
        </div>

        {/* Right panel: Monaco editor */}
        <div style={{ flex: 1, padding: 16, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <CodeEditor code={code} onChange={setCode} language={language} />
        </div>
      </div>
    </div>
  );
}
