"use client";

import { useState } from "react";
import { askAssistant } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type { AssistantReply } from "@/lib/types";
import { assistantMessageSchema } from "@/lib/validation";

export function AssistantPanel() {
  const { language, t } = useLanguage();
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
    <section className="space-y-4 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-3">
        <label
          htmlFor="assistant-question"
          className="block text-sm font-semibold text-[var(--sh-heading)]"
        >
          {t.pages.assistantLabel}
        </label>
        <textarea
          id="assistant-question"
          name="message"
          rows={3}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t.pages.assistantPlaceholder}
          className="w-full rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-4 py-3 text-sm text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-[var(--sh-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          {loading ? t.pages.assistantSending : t.pages.assistantSend}
        </button>
      </form>

      {error ? (
        <p
          role="alert"
          className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] p-3 text-sm text-[var(--sh-blush-text)]"
        >
          {error}
        </p>
      ) : null}

      {reply ? (
        <div
          role="status"
          className="space-y-2 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-4 text-sm text-[var(--sh-heading)]"
        >
          {reply.isFallback ? (
            <span className="inline-block rounded-full bg-[var(--sh-blush-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sh-blush-text)]">
              {t.pages.assistantFallbackBadge}
            </span>
          ) : null}
          <p className="leading-relaxed">{reply.answer}</p>
          {reply.sources.length > 0 ? (
            <p className="text-xs text-[var(--sh-body)]">
              {t.pages.assistantSourceLabel}:{" "}
              {reply.sources.map((src) => src.title).join(", ")}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
