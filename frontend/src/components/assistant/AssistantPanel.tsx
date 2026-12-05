"use client";

import { useState } from "react";
import { askAssistant } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type { AssistantReply } from "@/lib/types";
import { assistantMessageSchema } from "@/lib/validation";

export function AssistantPanel() {
  const { language } = useLanguage();
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [reply, setReply] = useState<AssistantReply | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsed = assistantMessageSchema.safeParse({
      message: query,
      language,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid question.");
      return;
    }

    setLoading(true);
    try {
      const response = await askAssistant(parsed.data.message, language);
      setReply(response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-stone-900">Ask SafeHer</h2>
        <p className="text-sm text-stone-600">
          Answers come only from reviewed prevention and education knowledge
          sources. Raw chat content is not stored by default.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label
          htmlFor="assistant-question"
          className="block text-sm font-medium text-stone-800"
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
          className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-teal-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-900 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          {loading ? "Checking reviewed sources..." : "Send question"}
        </button>
      </form>

      {error ? (
        <p
          role="alert"
          className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950"
        >
          {error}
        </p>
      ) : null}

      {reply ? (
        <div
          role="status"
          className="space-y-2 rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm text-stone-800"
        >
          {reply.isFallback ? (
            <span className="inline-block rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-950">
              Safe fallback response
            </span>
          ) : null}
          <p className="leading-relaxed">{reply.answer}</p>
          {reply.sources.length > 0 ? (
            <p className="text-xs text-stone-600">
              Source: {reply.sources.map((src) => src.title).join(", ")}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
