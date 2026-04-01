# ⚡ InterviewIQ

> AI-powered technical interview prep tailored to your target companies

---

## What It Does

InterviewIQ is a full-stack mock interview platform that:

- **Generates** company-specific coding problems (Google, Amazon, Meta, Apple, Microsoft, Netflix) using GPT-4o
- **Provides** a VS Code-style Monaco editor with a 45-minute countdown timer
- **Delivers** structured AI feedback scoring correctness, time/space complexity, edge cases, and optimizations
- **Tracks** your progress by company, difficulty, and topic with an Interview Readiness Score

---

## Project Structure

```
interviewiq/
├── backend/
│   ├── app.py                    # Flask entry point
│   ├── database.py               # SQLite schema + helpers
│   ├── company_problem_profiles.py  # Company → topic tendencies
│   ├── requirements.txt
│   ├── .env.example
│   └── routes/
│       ├── generate.py           # POST /generate-problems
│       ├── feedback.py           # POST /submit-solution
│       └── progress.py          # GET  /progress
│
└── frontend/
    ├── package.json
    ├── .env.example
    ├── public/
    │   └── index.html
    └── src/
        ├── App.jsx               # Router shell
        ├── index.js
        ├── api.js                # Fetch helpers → Flask
        ├── constants.js          # Companies, colors, templates
        ├── styles/
        │   └── global.css
        ├── components/
        │   ├── UI.jsx            # Spinner, Button, Card, TopNav, ProblemCard…
        │   ├── CodeEditor.jsx    # Monaco editor with custom theme
        │   └── FeedbackPanel.jsx # AI feedback display
        └── pages/
            ├── Home.jsx
            ├── Generate.jsx
            ├── Workspace.jsx
            └── Dashboard.jsx
```

---

## Quick Start

### 1. Backend

```bash
cd backend

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Add your OpenAI API key
cp .env.example .env
# Edit .env and set OPENAI_API_KEY=sk-...

# Run the server
python app.py
# → Running on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend

# Install dependencies
npm install

# (Optional) copy env file — default proxy points to localhost:5000
cp .env.example .env

# Start the dev server
npm start
# → Running on http://localhost:3000
```

Open **http://localhost:3000** — you're live.

---

## API Reference

| Method | Route               | Description                            |
|--------|---------------------|----------------------------------------|
| POST   | `/generate-problems`| Generate 3 AI problems for company+difficulty |
| POST   | `/submit-solution`  | Evaluate code and return structured feedback |
| GET    | `/progress`         | Return all attempt stats + readiness score |

### POST `/generate-problems`

```json
{ "company": "Google", "difficulty": "Medium" }
```

Returns:
```json
{
  "problems": [
    {
      "id": 1,
      "title": "...",
      "description": "...",
      "examples": [...],
      "constraints": [...],
      "topic": "graphs",
      "time_complexity_hint": "O(V+E)",
      "space_complexity_hint": "O(V)",
      "company": "Google",
      "difficulty": "Medium"
    }
  ]
}
```

### POST `/submit-solution`

```json
{
  "problem_id": 1,
  "problem_title": "...",
  "problem_description": "...",
  "code": "def solution(): ...",
  "language": "python",
  "difficulty": "Medium",
  "company": "Google",
  "topic": "graphs"
}
```

Returns:
```json
{
  "feedback": {
    "score": 7.5,
    "time_complexity": "O(V+E)",
    "space_complexity": "O(V)",
    "correctness": "...",
    "strengths": ["..."],
    "weaknesses": ["..."],
    "edge_cases_missed": ["..."],
    "optimization": "...",
    "better_approach": "...",
    "readability": "..."
  }
}
```

### GET `/progress`

Returns stats JSON including `by_company`, `by_difficulty`, `weak_topics`, `readiness_score`, `readiness_label`, and `recent_attempts`.

---

## Database Schema

SQLite file: `backend/interviewiq.db` (auto-created on first run)

```sql
users    (id, name, email)

problems (id, title, description, examples, constraints,
          topic, time_complexity_hint, space_complexity_hint,
          company, difficulty, created_at)

attempts (id, problem_id, problem_title, company, difficulty,
          topic, language, code, success_score, feedback, timestamp)
```

---

## Deployment

### Backend → Render

1. Push `backend/` to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set **Build Command**: `pip install -r requirements.txt`
4. Set **Start Command**: `gunicorn app:app`
5. Add environment variable: `OPENAI_API_KEY=sk-...`
6. Note your Render URL (e.g. `https://interviewiq-api.onrender.com`)

Add `gunicorn` to `requirements.txt` for Render:
```
gunicorn==21.2.0
```

### Frontend → Vercel

1. Push `frontend/` to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Set environment variable:
   ```
   REACT_APP_API_URL=https://interviewiq-api.onrender.com
   ```
4. Deploy — done.

---

## Demo Flow (Hackathon Script)

1. **Land on Home** → show tagline + company pills
2. **Generate** → select Google + Medium → click Generate → 3 problem cards appear
3. **Open a problem** → workspace loads with Monaco editor + 45-min timer
4. Paste a prepared solution → click **AI Feedback** → score + breakdown slides up
5. Click **Submit** → timer stops, feedback persists to DB
6. Navigate to **Dashboard** → show readiness score, company bars, weak topics

---

## Tech Stack

| Layer     | Tech                        |
|-----------|-----------------------------|
| Frontend  | React 18, React Router v6   |
| Editor    | Monaco Editor (@monaco-editor/react) |
| Backend   | Python 3.11, Flask 3        |
| AI        | OpenAI GPT-4o               |
| Database  | SQLite (via sqlite3)        |
| Deploy FE | Vercel                      |
| Deploy BE | Render                      |
