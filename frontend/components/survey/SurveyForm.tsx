"use client";

import { useState } from "react";
import type { AnswerKey } from "@/types/feedback";
import { SURVEY_PAGES } from "@/lib/surveyConfig";
import { submitSurvey } from "@/lib/surveyApi";
import RatingScale from "./RatingScale";
import ChoiceGroup from "./ChoiceGroup";

type Answers = Partial<Record<AnswerKey, string | number>>;

export default function SurveyForm() {
  const [pageIndex, setPageIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const totalPages = SURVEY_PAGES.length;
  const isLast = pageIndex === totalPages - 1;
  const progress = Math.round(((pageIndex + 1) / totalPages) * 100);
  const questions = SURVEY_PAGES[pageIndex];
  const startNumber =
    SURVEY_PAGES.slice(0, pageIndex).reduce((n, p) => n + p.length, 0) + 1;
  const pairChoices = questions.filter((q) => q.type === "choice").length === 2;

  // Clicking the selected rating/choice again clears it (every question is skippable)
  function toggleAnswer(key: AnswerKey, value: string | number) {
    setAnswers((prev) => {
      const next = { ...prev };
      if (next[key] === value) delete next[key];
      else next[key] = value;
      return next;
    });
  }

  function setText(key: AnswerKey, value: string) {
    setAnswers((prev) => {
      const next = { ...prev };
      if (value.trim() === "") delete next[key];
      else next[key] = value;
      return next;
    });
  }

  function goToPage(index: number) {
    setError("");
    setPageIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit() {
    setError("");
    if (Object.keys(answers).length === 0) {
      setError("Please answer at least one question before submitting.");
      return;
    }

    const payload: Record<string, string | number> = {};
    for (const [key, value] of Object.entries(answers)) {
      payload[key] = typeof value === "string" ? value.trim() : value;
    }

    setSubmitting(true);
    try {
      await submitSurvey(payload);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-xl">
        <h2 className="text-2xl font-bold text-green-900">Thank you!</h2>
        <p className="mt-2 text-gray-600">
          Your feedback has been submitted anonymously. Together for a Better UAES.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl rounded-3xl bg-white p-4 shadow-xl sm:p-8">
      <div className="mb-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-green-950">
            SUG Performance and Accountability Survey
          </h2>
          <p className="text-sm text-gray-500">
            Rate, choose and share your thoughts on the current SUG administration.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-900">
          Page {pageIndex + 1} of {totalPages}
        </span>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <div className="h-2.5 flex-1 rounded-full bg-gray-200">
          <div
            className="h-2.5 rounded-full bg-green-700 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-bold text-gray-800">{progress}%</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {questions.map((q, i) => (
          <div
            key={q.key}
            className={`rounded-xl border border-gray-200 p-4 ${
              q.type === "rating" || (q.type === "choice" && pairChoices)
                ? ""
                : "md:col-span-2"
            }`}
          >
            <p className="mb-3 flex gap-3 font-semibold text-gray-900">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-700 text-sm text-white">
                {startNumber + i}
              </span>
              {q.text}
            </p>

            {q.type === "rating" && (
              <RatingScale
                value={answers[q.key] as number | undefined}
                onToggle={(v) => toggleAnswer(q.key, v)}
              />
            )}

            {q.type === "choice" && (
              <ChoiceGroup
                options={q.options}
                value={answers[q.key] as string | undefined}
                onToggle={(v) => toggleAnswer(q.key, v)}
              />
            )}

            {q.type === "text" && (
              <textarea
                rows={3}
                placeholder="Type your answer here..."
                value={(answers[q.key] as string | undefined) ?? ""}
                onChange={(e) => setText(q.key, e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-green-600"
              />
            )}
          </div>
        ))}
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => goToPage(pageIndex - 1)}
          disabled={pageIndex === 0 || submitting}
          className="rounded-full border border-green-900 px-6 py-2.5 font-semibold text-green-900 disabled:opacity-40"
        >
          Previous
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="rounded-full bg-green-900 px-6 py-2.5 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => goToPage(pageIndex + 1)}
            className="rounded-full bg-green-900 px-6 py-2.5 font-semibold text-white hover:bg-green-800"
          >
            Next Page
          </button>
        )}
      </div>
    </div>
  );
}