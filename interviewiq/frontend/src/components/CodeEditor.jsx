import Editor from "@monaco-editor/react";

const MONACO_THEME = {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "comment",   foreground: "4A5878", fontStyle: "italic" },
    { token: "keyword",   foreground: "9B7EFD", fontStyle: "bold" },
    { token: "string",    foreground: "00E896" },
    { token: "number",    foreground: "FFD166" },
    { token: "type",      foreground: "00D4FF" },
    { token: "function",  foreground: "C4AFFE" },
    { token: "variable",  foreground: "E8EEFF" },
    { token: "operator",  foreground: "7C5CFC" },
  ],
  colors: {
    "editor.background":           "#080C14",
    "editor.foreground":           "#C4D4FF",
    "editor.lineHighlightBackground": "#0E1420",
    "editorLineNumber.foreground": "#4A5878",
    "editorLineNumber.activeForeground": "#7C5CFC",
    "editor.selectionBackground":  "#7C5CFC44",
    "editorCursor.foreground":     "#9B7EFD",
    "editorIndentGuide.background":"#1E2A40",
    "editorGutter.background":     "#080C14",
    "scrollbar.shadow":            "#00000000",
    "scrollbarSlider.background":  "#7C5CFC44",
    "scrollbarSlider.hoverBackground": "#7C5CFC88",
  },
};

const LANG_MAP = { cpp: "cpp", python: "python", javascript: "javascript", java: "java" };

export default function CodeEditor({ code, onChange, language }) {
  const handleMount = (editor, monaco) => {
    monaco.editor.defineTheme("interviewiq", MONACO_THEME);
    monaco.editor.setTheme("interviewiq");
  };

  return (
    <div style={{
      height: "100%", display: "flex", flexDirection: "column",
      background: "#080C14", borderRadius: 8, overflow: "hidden",
      border: "1px solid var(--border)",
    }}>
      {/* Fake traffic lights header */}
      <div style={{
        background: "#0D1220", padding: "8px 16px",
        display: "flex", alignItems: "center", gap: 8,
        borderBottom: "1px solid var(--border)", flexShrink: 0,
      }}>
        {["#FF5C5C", "#FFD166", "#00E896"].map(c => (
          <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
        ))}
        <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text3)", marginLeft: 8 }}>
          solution.{language === "cpp" ? "cpp" : language === "javascript" ? "js" : language}
        </span>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <Editor
          height="100%"
          language={LANG_MAP[language] || "python"}
          value={code}
          onChange={val => onChange(val || "")}
          onMount={handleMount}
          options={{
            fontSize: 13,
            fontFamily: "'DM Mono', monospace",
            lineHeight: 1.8,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            tabSize: 2,
            insertSpaces: true,
            renderLineHighlight: "line",
            cursorStyle: "line",
            cursorBlinking: "smooth",
            smoothScrolling: true,
            padding: { top: 12, bottom: 12 },
            scrollbar: { verticalScrollbarSize: 4, horizontalScrollbarSize: 4 },
          }}
        />
      </div>
    </div>
  );
}
