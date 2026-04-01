import json
from flask import Blueprint, jsonify
from database import get_db

progress_bp = Blueprint("progress", __name__)

COMPANIES = ["Google", "Amazon", "Meta", "Apple", "Microsoft", "Netflix"]
DIFFICULTIES = ["Easy", "Medium", "Hard"]


def compute_readiness_score(attempts):
    """Weighted readiness score based on attempt count, difficulty, and feedback scores."""
    if not attempts:
        return 0.0

    difficulty_weights = {"Easy": 1.0, "Medium": 1.5, "Hard": 2.0}
    total_weight = 0
    weighted_score = 0

    for a in attempts:
        w = difficulty_weights.get(a["difficulty"], 1.0)
        score = a["success_score"] or 0
        weighted_score += score * w
        total_weight += w * 10  # max score per attempt is 10

    if total_weight == 0:
        return 0.0

    # Normalize to 0-10, boosted slightly by volume
    base = (weighted_score / total_weight) * 10
    volume_boost = min(len(attempts) * 0.1, 1.0)  # up to +1 point for volume
    return round(min(base + volume_boost, 10.0), 2)


def get_readiness_label(score):
    if score >= 8.5:
        return "FAANG Ready"
    elif score >= 7.0:
        return "Strong Candidate"
    elif score >= 5.0:
        return "Interview Ready"
    else:
        return "Beginner"


@progress_bp.route("/progress", methods=["GET"])
def get_progress():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM attempts ORDER BY timestamp DESC")
    rows = cursor.fetchall()
    conn.close()

    attempts = [dict(r) for r in rows]

    # By company
    by_company = {c: 0 for c in COMPANIES}
    for a in attempts:
        if a["company"] in by_company:
            by_company[a["company"]] += 1

    # By difficulty
    by_difficulty = {d: 0 for d in DIFFICULTIES}
    for a in attempts:
        if a["difficulty"] in by_difficulty:
            by_difficulty[a["difficulty"]] += 1

    # Topic frequency
    topic_counts = {}
    for a in attempts:
        t = a.get("topic", "")
        if t:
            topic_counts[t] = topic_counts.get(t, 0) + 1

    # Weak topics = topics attempted least (bottom 3)
    sorted_topics = sorted(topic_counts.items(), key=lambda x: x[1])
    weak_topics = [t for t, _ in sorted_topics[:3]]

    # Scores
    scores = [a["success_score"] for a in attempts if a["success_score"]]
    avg_score = round(sum(scores) / len(scores), 2) if scores else 0
    best_score = round(max(scores), 2) if scores else 0

    readiness_score = compute_readiness_score(attempts)
    readiness_label = get_readiness_label(readiness_score)

    # Recent attempts (last 5, strip code for brevity)
    recent = []
    for a in attempts[:5]:
        recent.append({
            "id": a["id"],
            "problem_title": a["problem_title"],
            "company": a["company"],
            "difficulty": a["difficulty"],
            "topic": a["topic"],
            "language": a["language"],
            "success_score": a["success_score"],
            "timestamp": a["timestamp"],
        })

    return jsonify({
        "total_attempts": len(attempts),
        "by_company": by_company,
        "by_difficulty": by_difficulty,
        "topic_counts": topic_counts,
        "weak_topics": weak_topics,
        "avg_score": avg_score,
        "best_score": best_score,
        "readiness_score": readiness_score,
        "readiness_label": readiness_label,
        "recent_attempts": recent,
    })
