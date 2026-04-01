# Company-specific topic tendencies used to guide AI problem generation.
# Simulates company-aware dataset intelligence for the prompt engine.

company_patterns = {
    "Google": [
        "graphs",
        "dfs",
        "dynamic programming",
        "binary search",
        "segment trees",
    ],
    "Amazon": [
        "arrays",
        "hashmaps",
        "strings",
        "two pointers",
        "sliding window",
    ],
    "Meta": [
        "trees",
        "recursion",
        "graphs",
        "bfs",
        "backtracking",
    ],
    "Apple": [
        "sorting",
        "arrays",
        "linked lists",
        "system design",
        "bit manipulation",
    ],
    "Microsoft": [
        "dynamic programming",
        "trees",
        "strings",
        "bfs",
        "divide and conquer",
    ],
    "Netflix": [
        "arrays",
        "hashing",
        "greedy",
        "divide and conquer",
        "priority queues",
    ],
}


def get_topics_for_company(company: str) -> list[str]:
    """Return topic list for a given company, defaulting to generic topics."""
    return company_patterns.get(company, ["arrays", "strings", "hashmaps"])
