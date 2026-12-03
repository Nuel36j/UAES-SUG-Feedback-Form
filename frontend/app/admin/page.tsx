"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Feedback } from "@/types/feedback";
import { SECTIONS, formatAnswer } from "@/lib/questions";
import {
  UnauthorizedError,
  clearToken,
  deleteFeedback,
  getToken,
  listFeedback,
} from "@/lib/adminApi";

const PAGE_SIZE = 20;

export default function AdminPage() {
  const router = useRouter();
  const [items, setItems] = useState<Feedback[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Feedback | null>(null);

  const load = useCallback(async () => {
    if (!getToken()) {
      router.replace("/admin/login");
      return;
    }
    setLoading(true);
    setError("");
    try {
      setItems(await listFeedback(page * PAGE_SIZE, PAGE_SIZE));
    } catch (err) {
      if (err instanceof UnauthorizedError) {
        router.replace("/admin/login");
        return;
      }
      setError("Could not load responses");
    } finally {
      setLoading(false);
    }
  }, [page, router]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleDelete(id: number) {
    if (!confirm("Delete this response permanently?")) return;
    try {
      await deleteFeedback(id);
      setSelected(null);
      await load();
    } catch (err) {
      if (err instanceof UnauthorizedError) {
        router.replace("/admin/login");
        return;
      }
      setError("Could not delete the response");
    }
  }

  function handleLogout() {
    clearToken();
    router.replace("/admin/login");
  }

  return (
    <main className="min-h-screen bg-green-50">
      <header className="flex items-center justify-between bg-green-900 px-6 py-4 text-white">
        <div>
          <h1 className="text-xl font-bold">UAES Student Voice</h1>
          <p className="text-sm text-green-200">Admin: survey responses</p>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-full border border-green-300 px-4 py-1.5 text-sm hover:bg-green-800"
        >
          Log out
        </button>
      </header>

      <section className="mx-auto max-w-5xl p-6">
        {error && <p className="mb-4 text-red-600">{error}</p>}

        <div className="overflow-x-auto rounded-2xl bg-white shadow">
          <table className="w-full text-left text-sm text-gray-900">
            <thead className="bg-green-100 text-green-900">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3">Overall rating</th>
                <th className="px-4 py-3">Met expectations</th>
                <th className="px-4 py-3">Falling short in</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              )}
              {!loading && items.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                    No responses here.
                  </td>
                </tr>
              )}
              {!loading &&
                items.map((item) => (
                  <tr key={item.id} className="border-t border-gray-100">
                    <td className="px-4 py-3">{item.id}</td>
                    <td className="px-4 py-3">
                      {new Date(item.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">{item.rating_overall ?? "-"}</td>
                    <td className="px-4 py-3">
                      {formatAnswer(item.meets_expectations, "choice") || "-"}
                    </td>
                    <td className="px-4 py-3">
                      {formatAnswer(item.falling_short_area, "choice") || "-"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setSelected(item)}
                        className="font-semibold text-green-700 hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0 || loading}
            className="rounded-full border border-green-900 px-5 py-2 text-sm font-semibold text-green-900 disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600">Page {page + 1}</span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={items.length < PAGE_SIZE || loading}
            className="rounded-full bg-green-900 px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-10 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-green-900">
                  Response #{selected.id}
                </h2>
                <p className="text-sm text-gray-500">
                  {new Date(selected.created_at).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-2xl leading-none text-gray-400 hover:text-gray-700"
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            {SECTIONS.map((section) => (
              <div key={section.title} className="mb-5">
                <h3 className="mb-2 font-semibold text-green-800">{section.title}</h3>
                <div className="space-y-3">
                  {section.questions.map((q) => {
                    const answer = formatAnswer(selected[q.key], q.type);
                    return (
                      <div key={q.key}>
                        <p className="text-sm text-gray-500">{q.label}</p>
                        {answer ? (
                          <p className="whitespace-pre-wrap text-gray-900">{answer}</p>
                        ) : (
                          <p className="text-gray-400 italic">Skipped</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            <button
              onClick={() => handleDelete(selected.id)}
              className="rounded-full border border-red-600 px-5 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              Delete this response
            </button>
          </div>
        </div>
      )}
    </main>
  );
}