"use client";

import { useCallback, useEffect, useState } from "react";
import { CommunityPromptCard } from "@/components/community/CommunityPromptCard";
import { TopicCard } from "@/components/community/TopicCard";
import {
  fetchApprovedCommunityPosts,
  fetchCommunityPrompts,
  submitCommunityPost,
} from "@/lib/api-client";
import { COMMUNITY_TOPICS } from "@/lib/community-topics";
import { useLanguage } from "@/lib/i18n";
import { getMockCommunityPrompts } from "@/lib/mock-data";
import type { CommunityPost, CommunityPrompt } from "@/lib/types";
import { communityPostSchema } from "@/lib/validation";

export default function CommunityPage() {
  const { language, t } = useLanguage();
  const [prompts, setPrompts] = useState<CommunityPrompt[]>(() =>
    getMockCommunityPrompts("en")
  );
  const [approvedPosts, setApprovedPosts] = useState<CommunityPost[]>([]);
  const [pendingReceipts, setPendingReceipts] = useState<CommunityPost[]>([]);
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    "prompt-campus-safety"
  );
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const refreshCommunity = useCallback(async () => {
    const [promptRes, postRes] = await Promise.all([
      fetchCommunityPrompts(language),
      fetchApprovedCommunityPosts(),
    ]);
    setPrompts(promptRes.data);
    setApprovedPosts(postRes.data);
  }, [language]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetchCommunityPrompts(language),
      fetchApprovedCommunityPosts(),
    ]).then(([promptRes, postRes]) => {
      if (cancelled) {
        return;
      }
      setPrompts(promptRes.data);
      setApprovedPosts(postRes.data);
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsed = communityPostSchema.safeParse({
      promptId: selectedPromptId,
      body,
      language,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your reflection.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitCommunityPost(
        parsed.data.promptId,
        parsed.data.body,
        language
      );
      setPendingReceipts((prev) => [res.data, ...prev]);
      setBody("");
      await refreshCommunity();
    } finally {
      setSubmitting(false);
    }
  };

  const selectedPrompt =
    prompts.find((p) => p.id === selectedPromptId) ?? prompts[0];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.pages.communityTitle}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.pages.communitySubtitle}
        </p>
      </header>

      <section aria-labelledby="prompts-heading" className="space-y-4">
        <h2
          id="prompts-heading"
          className="text-xl font-semibold text-[var(--sh-heading)]"
        >
          Discussion prompts
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_TOPICS.map((topic) => (
            <li key={topic.id} className="flex">
              <div className="flex w-full flex-col">
                <TopicCard topic={topic} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="space-y-4">
        {prompts.map((prompt) => (
          <CommunityPromptCard
            key={prompt.id}
            prompt={prompt}
            approvedPosts={approvedPosts.filter(
              (post) => post.promptId === prompt.id
            )}
            isSelected={selectedPromptId === prompt.id}
            onSelectPrompt={(id) => {
              setSelectedPromptId(id);
              setError(null);
            }}
          />
        ))}
      </div>

      <section className="space-y-4 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-[var(--sh-lavender-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-lavender-text)]">
            {t.pages.communityPromptLabel}
          </span>
          <h2 className="text-lg font-bold text-[var(--sh-heading)]">
            Submit a reflection for moderator review
          </h2>
          {selectedPrompt ? (
            <p className="text-xs font-medium text-[var(--sh-body)]">
              Topic: {selectedPrompt.title} — {selectedPrompt.promptText}
            </p>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <label
            htmlFor="community-reflection"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--sh-heading)]"
          >
            Your prevention idea (no names, phone numbers, or personal details)
          </label>
          <textarea
            id="community-reflection"
            rows={3}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Share a practical idea for safer classrooms, campuses, or online spaces..."
            className="w-full rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-4 py-3 text-sm text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          />

          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--sh-blush-text)]"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[var(--sh-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {submitting ? "Submitting to moderation queue..." : "Submit for review"}
          </button>
        </form>

        {pendingReceipts.length > 0 ? (
          <div
            role="status"
            aria-live="polite"
            className="space-y-2 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-blue-bg)] p-4 text-xs text-[var(--sh-blue-text)]"
          >
            <p className="font-semibold">
              Submitted for review — held until approved ({pendingReceipts.length})
            </p>
            {pendingReceipts.map((item) => (
              <p key={item.id} className="leading-relaxed">
                “{item.body}” — queued for review by a human moderator before publishing.
              </p>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}
