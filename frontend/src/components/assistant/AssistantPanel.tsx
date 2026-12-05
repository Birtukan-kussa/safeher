"use client";

import { useState } from "react";
import { assistantMessageSchema } from "@/lib/validation";

export function AssistantPanel() {
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = assistantMessageSchema.safeParse({
      message: query,
      language: "en",
    });

    if (!parsed.success) {
      setFeedback(parsed.error.issues[0]?.message ?? "Invalid question.");
      return;
    }

    setFeedback(
      "Ready to connect to POST /api/v1/assistant/messages. Responses are grounded only in reviewed knowledge sources with a safe fallback."
    );
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-900">Ask SafeHer</h2>
        <p className="text-sm text-slate-600">
          Answers come from an approved prevention and education knowledge set.
          Raw chat content is not stored by default.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label
          htmlFor="assistant-question"
          className="block text-sm font-medium text-slate-800"
        >
          Ask a general prevention or awareness question
        </label>
        <textarea
          id="assistant-question"
          name="message"
          rows={3}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Example: How can bystanders support someone safely without escalating harm?"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        />
        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Send question
        </button>
      </form>

      {feedback ? (
        <p
          role="status"
          className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700"
        >
          {feedback}
        </p>
      ) : null}
    </section>
  );
}
