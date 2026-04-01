import json
import os
from flask import Blueprint, request, jsonify
from groq import Groq
from database import get_db
from company_problem_profiles import get_topics_for_company

generate_bp = Blueprint("generate", __name__)
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))


@generate_bp.route("/generate-problems", methods=["POST"])
def generate_problems():
    data = request.get_json()

    if not data:
        return jsonify({"error": "Request body is missing or not valid JSON"}), 400

    company = data.get("company", "Google")
    difficulty = data.get("difficulty", "Medium")
    question_type = data.get("question_type", "DSA")

    VALID_DIFFICULTIES = {"Easy", "Medium", "Hard"}
    VALID_QUESTION_TYPES = {"DSA", "System Design"}

    if difficulty not in VALID_DIFFICULTIES:
        return jsonify({"error": "Invalid difficulty"}), 400

    if question_type not in VALID_QUESTION_TYPES:
        return jsonify({"error": "Invalid question_type"}), 400

    topics = get_topics_for_company(company)
    topics_str = ", ".join(topics)

    if question_type == "DSA":
        prompt = f"""Generate 3 technical interview problems similar to ones asked at {company} interviews.
Difficulty: {difficulty}
Focus strictly on DSA-style problems.
{company} commonly focuses on these topics: {topics_str}

Return ONLY a valid JSON array (no markdown, no explanation) with exactly this structure:
[
  {{
    "title": "Problem Title",
    "description": "Clear problem statement in 2-3 sentences describing the task",
    "examples": [
      {{"input": "example input", "output": "example output", "explanation": "brief explanation"}}
    ],
    "constraints": ["constraint 1", "constraint 2", "constraint 3"],
    "topic": "primary topic tag",
    "time_complexity_hint": "O(n)",
    "space_complexity_hint": "O(1)"
  }}
]"""
    else:
        prompt = f"""Generate 3 system design interview questions similar to ones asked at {company}.
Difficulty: {difficulty}

Return ONLY a valid JSON array (no markdown, no explanation) with exactly this structure:
[
  {{
    "title": "System Design Question",
    "description": "Describe a real-world system to design in 2-3 sentences",
    "examples": [],
    "constraints": ["scalability", "availability", "consistency"],
    "topic": "system design",
    "time_complexity_hint": "",
    "space_complexity_hint": ""
  }}
]"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": "You are a technical interview problem generator. Always respond with ONLY valid JSON, no markdown fences, no extra text.",
                },
                {"role": "user", "content": prompt},
            ],
            temperature=0.8,
        )

        raw = response.choices[0].message.content.strip()
        raw = raw.replace("```json", "").replace("```", "").strip()
        problems = json.loads(raw)

        conn = get_db()
        cursor = conn.cursor()
        saved_problems = []
        for p in problems:
            cursor.execute(
                """INSERT INTO problems
                   (title, description, examples, constraints, topic,
                    time_complexity_hint, space_complexity_hint, company, difficulty)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (
                    p["title"],
                    p["description"],
                    json.dumps(p.get("examples", [])),
                    json.dumps(p.get("constraints", [])),
                    p.get("topic", ""),
                    p.get("time_complexity_hint", ""),
                    p.get("space_complexity_hint", ""),
                    company,
                    difficulty,
                ),
            )
            p["id"] = cursor.lastrowid
            p["company"] = company
            p["difficulty"] = difficulty
            saved_problems.append(p)

        conn.commit()
        conn.close()

        return jsonify({"problems": saved_problems})

    except json.JSONDecodeError as e:
        return jsonify({"error": f"Failed to parse AI response: {str(e)}"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500