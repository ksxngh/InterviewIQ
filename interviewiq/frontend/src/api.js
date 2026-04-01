const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";
async function apiFetch(path, options = {}) {
  const { headers: extraHeaders, ...restOptions } = options;

  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...extraHeaders,  // merge any extra headers without clobbering Content-Type
    },
    ...restOptions,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "API error");
  return data;
}

export async function generateProblems(company, difficulty) {
  const data = await apiFetch("/generate-problems", {
    method: "POST",
    body: JSON.stringify({ company, difficulty }),
  });
  return data.problems;
}

export async function submitSolution(payload) {
  const data = await apiFetch("/submit-solution", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return data.feedback;
}

export async function getProgress() {
  return apiFetch("/progress");
}