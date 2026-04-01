import json
import os
from flask import Blueprint, request, jsonify
from groq import Groq
from database import get_db

feedback_bp = Blueprint("feedback", __name__)
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))


@feedback_bp.route("/submit-solution", methods=["POST"])
def submit_solution():
    data = request.get_json()
    problem_id = data.get("problem_id")
    problem_title = data.get("problem_title", "Unknown Problem")
    problem_description = data.get("problem_description", "")
    code = data.get("code", "")
    language = data.get("language", "python")
    difficulty = data.get("difficulty", "Medium")
    company = data.get("company", "Google")

    lang_labels = {
        "python": "Python",
        "javascript": "JavaScript",
        "java": "Java",
        "cpp": "C++",
    }
    lang_display = lang_labels.get(language, language)

    prompt = f"""Act as a senior FAANG technical interviewer reviewing a candidate's solution.

Problem: {problem_title}
{problem_description}

Candidate's {lang_display} solution:
```
{code if code.strip() else "(No code submitted)"}
```

Target company: {company}
Difficulty: {difficulty}

Return ONLY a valid JSON object (no markdown, no explanation) with exactly this structure:
{{
  "score": 7.5,
  "time_complexity": "O(n)",
  "space_complexity": "O(n)",
  "correctness": "Brief 1-2 sentence correctness evaluation",
  "strengths": ["strength 1", "strength 2"],
  "weaknesses": ["weakness 1", "weakness 2"],
  "edge_cases_missed": ["edge case 1", "edge case 2"],
  "optimization": "How to optimize this solution in 1-2 sentences",
  "better_approach": "Describe a better approach if one exists",
  "readability": "Brief code quality and readability comments"
}}"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": "You are a senior FAANG technical interviewer. Always respond with ONLY valid JSON, no markdown fences, no extra text.",
                },
                {"role": "user", "content": prompt},
            ],
            temperature=0.4,
        )

        raw = response.choices[0].message.content.strip()
        raw = raw.replace("```json", "").replace("```", "").strip()
        feedback = json.loads(raw)

        # Save attempt to DB
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute(
            """INSERT INTO attempts
               (problem_id, problem_title, company, difficulty, topic, language, code, success_score, feedback)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                problem_id,
                problem_title,
                company,
                difficulty,
                data.get("topic", ""),
                language,
                code,
                feedback.get("score", 0),
                json.dumps(feedback),
            ),
        )
        conn.commit()
        conn.close()

        return jsonify({"feedback": feedback})

    except json.JSONDecodeError as e:
        return jsonify({"error": f"Failed to parse AI response: {str(e)}"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500
