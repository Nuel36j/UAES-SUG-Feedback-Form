const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://uaes-sug-feedback-form-api.onrender.com";

export async function submitSurvey(
  answers: Record<string, string | number>
): Promise<void> {
  const res = await fetch(`${API_URL}/feedback/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(answers),
  });

  if (res.status === 429) {
    throw new Error("Too many submissions from your network. Please try again later.");
  }
  if (res.status === 422) {
    throw new Error("Please answer at least one question before submitting.");
  }
  if (!res.ok) {
    throw new Error("Something went wrong. Please try again.");
  }
}