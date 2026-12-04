import type { Feedback } from "@/types/feedback";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://uaes-sug-feedback-form-api.onrender.com";
const TOKEN_KEY = "admin_token";

export class UnauthorizedError extends Error {}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function clearToken(): void {
  sessionStorage.removeItem(TOKEN_KEY);
}

export async function adminLogin(username: string, password: string): Promise<void> {
  const body = new URLSearchParams({ username, password });
  const res = await fetch(`${API_URL}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (res.status === 401) throw new Error("Incorrect username or password");
  if (!res.ok) throw new Error("Login failed, please try again");
  const data = await res.json();
  sessionStorage.setItem(TOKEN_KEY, data.access_token);
}

async function authFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${getToken()}` },
  });
  if (res.status === 401) {
    clearToken();
    throw new UnauthorizedError();
  }
  return res;
}

export async function listFeedback(skip: number, limit: number): Promise<Feedback[]> {
  const res = await authFetch(`/admin/feedback/?skip=${skip}&limit=${limit}`);
  if (!res.ok) throw new Error("Failed to load responses");
  return res.json();
}

export async function deleteFeedback(id: number): Promise<void> {
  const res = await authFetch(`/admin/feedback/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete response");
}