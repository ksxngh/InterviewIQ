import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { COMPANIES, DIFFICULTIES } from "../constants";
import { Button, Select, Card, Badge } from "../components/UI";
import { ProblemCard } from "../components/UI";
import { generateProblems } from "../api";

const QUESTION_TYPES = ["DSA", "System Design"];

const TOPIC_HINTS = {
  Google: ["graphs", "dfs", "dynamic programming", "binary search"],
  Amazon: ["arrays", "hashmaps", "strings", "two pointers"],
  Meta: ["trees", "recursion", "graphs", "bfs"],
  Apple: ["sorting", "arrays", "linked lists", "system design"],
  Microsoft: ["dynamic programming", "trees", "strings", "bfs"],
  Netflix: ["arrays", "hashing", "greedy", "divide & conquer"],
};

export default function Generate() {
  const navigate = useNavigate();
  const [company, setCompany] = useState("Google");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionType, setQuestionType] = useState("DSA");
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setProblems([]);

    try {
      const ps = await generateProblems(company, difficulty, questionType);
      setProblems(ps);
    } catch (e) {
      setError(e.message || "Failed to generate problems. Is the backend running?");
    }

    setLoading(false);
  };

  const openProblem = (problem) => {
    sessionStorage.setItem("activeProblem", JSON.stringify(problem));
    navigate("/workspace");
  };

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ animation: "fadeUp 0.5s ease" }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 8 }}>
          Generate Problems
        </h2>

        <p style={{ color: "var(--text2)", marginBottom: 36, fontSize: 14 }}>
          Select a company, difficulty, and question type to get AI-tailored interview questions
        </p>

        <Card style={{ marginBottom: 32, padding: 24 }}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end" }}>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text3)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 8,
                }}
              >
                Company
              </div>
              <Select value={company} onChange={setCompany} options={COMPANIES} />
            </div>

            <div>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text3)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 8,
                }}
              >
                Difficulty
              </div>
              <Select value={difficulty} onChange={setDifficulty} options={DIFFICULTIES} />
            </div>

            <div>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text3)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 8,
                }}
              >
                Question Type
              </div>
              <Select value={questionType} onChange={setQuestionType} options={QUESTION_TYPES} />
            </div>

            <Button onClick={handleGenerate} loading={loading} disabled={loading}>
              {!loading && "⚡"} Generate Problems
            </Button>
          </div>

          <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "var(--text3)", fontFamily: "var(--font-mono)" }}>
              Topics:
            </span>
            {(TOPIC_HINTS[company] || []).map((t) => (
              <Badge key={t} small>
                {t}
              </Badge>
            ))}
          </div>
        </Card>

        {error && (
          <div
            style={{
              background: "#FF5C5C11",
              border: "1px solid #FF5C5C44",
              borderRadius: 8,
              padding: 16,
              marginBottom: 24,
              color: "#FF5C5C",
              fontSize: 13,
              fontFamily: "var(--font-mono)",
            }}
          >
            ⚠ {error}
          </div>
        )}

        {loading && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 24,
                  height: 220,
                  animation: "pulse 1.5s ease-in-out infinite",
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                <div style={{ width: "60%", height: 16, background: "var(--border2)", borderRadius: 4, marginBottom: 12 }} />
                <div style={{ width: "100%", height: 10, background: "var(--border)", borderRadius: 4, marginBottom: 8 }} />
                <div style={{ width: "85%", height: 10, background: "var(--border)", borderRadius: 4, marginBottom: 8 }} />
                <div style={{ width: "70%", height: 10, background: "var(--border)", borderRadius: 4 }} />
              </div>
            ))}
          </div>
        )}

        {!loading && problems.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {problems.map((p, i) => (
              <ProblemCard key={i} problem={p} index={i} onOpen={openProblem} />
            ))}
          </div>
        )}

        {!loading && problems.length === 0 && !error && (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "var(--text3)" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚡</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Ready to generate</div>
            <div style={{ fontSize: 13, fontFamily: "var(--font-mono)" }}>
              Select a company, difficulty, and question type above
            </div>
          </div>
        )}
      </div>
    </div>
  );
}