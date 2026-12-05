"use client";

import { useRef, useState } from "react";
import { askAssistant } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type { AssistantMessage } from "@/lib/types";
import { assistantMessageSchema } from "@/lib/validation";

const QUICK_TOPICS = [
  "What counts as consent?",
  "What are warning signs of control?",
  "How can a bystander support safely?",
  "How do we handle non-consensual photos online?",
];

export function AssistantPanel() {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const messageSeqRef = useRef(0);

  const sendQuestion = async (text: string) => {
    setError(null);
    const parsed = assistantMessageSchema.safeParse({
      message: text,
      language,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid question.");
      return;
    }

    messageSeqRef.current += 1;
    const userSeq = messageSeqRef.current;
    const userMsg: AssistantMessage = {
      id: `user-${userSeq}`,
      role: "user",
      content: parsed.data.message,
      createdAt: "",
    };
    setMessages((prev) => [...prev, userMsg]);
    setQuery("");
    setLoading(true);

    try {
      const response = await askAssistant(parsed.data.message, language);
      messageSeqRef.current += 1;
      const botSeq = messageSeqRef.current;
      const botMsg: AssistantMessage = {
        id: `bot-${botSeq}`,
        role: "assistant",
        content: response.data.answer,
        isFallback: response.data.isFallback,
        sources: response.data.sources,
        createdAt: "",
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await sendQuestion(query);
  };

  return (
    <section className="space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap gap-2">
        {QUICK_TOPICS.map((topic) => (
          <button
            key={topic}
            type="button"
            disabled={loading}
            onClick={() => void sendQuestion(topic)}
            className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-heading)] transition-colors hover:bg-[var(--sh-lavender-bg)] disabled:opacity-50"
          >
            {topic}
          </button>
        ))}
      </div>

      {messages.length > 0 ? (
        <div
          aria-live="polite"
          className="space-y-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-4"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl border border-[var(--sh-border)] p-3.5 text-sm ${
                msg.role === "user"
                  ? "ml-auto max-w-[85%] bg-[var(--sh-lavender-bg)] text-[var(--sh-lavender-text)]"
                  : "mr-auto max-w-[92%] bg-[var(--sh-card)] text-[var(--sh-heading)]"
              }`}
            >
              {msg.isFallback ? (
                <span className="mb-1.5 inline-block rounded-full bg-[var(--sh-blush-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sh-blush-text)]">
                  {t.pages.assistantFallbackBadge}
                </span>
              ) : null}
              <p className="leading-relaxed">{msg.content}</p>
              {msg.sources && msg.sources.length > 0 ? (
                <p className="mt-1.5 text-xs text-[var(--sh-body)]">
                  {t.pages.assistantSourceLabel}:{" "}
                  {msg.sources
                    .map((src) => `${src.title} (${src.reviewedBy})`)
                    .join(", ")}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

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
    </section>
  );
}
