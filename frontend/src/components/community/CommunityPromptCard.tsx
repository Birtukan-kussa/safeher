"use client";

import { useLanguage } from "@/lib/i18n";
import type { CommunityPost, CommunityPrompt } from "@/lib/types";

interface CommunityPromptCardProps {
  prompt: CommunityPrompt;
  approvedPosts: CommunityPost[];
  isSelected: boolean;
  onSelectPrompt: (promptId: string) => void;
}

export function CommunityPromptCard({
  prompt,
  approvedPosts,
  isSelected,
  onSelectPrompt,
}: CommunityPromptCardProps) {
  const { t } = useLanguage();

  return (
    <article className="space-y-4 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[var(--sh-sage-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sh-sage-text)]">
            {prompt.topic}
          </span>
          <span className="rounded-full bg-[var(--sh-lavender-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sh-lavender-text)]">
            {approvedPosts.length} approved
          </span>
        </div>
        <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--sh-heading)]">
          {t.pages.communityHoldLabel}
        </span>
      </div>

      <div className="space-y-1">
        <h2 className="text-lg font-bold text-[var(--sh-heading)]">
          {prompt.title}
        </h2>
        <p className="text-base font-medium leading-relaxed text-[var(--sh-heading)]">
          {prompt.promptText}
        </p>
      </div>

      {approvedPosts.length > 0 ? (
        <div className="space-y-2 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--sh-body)]">
            Moderator-approved reflections
          </p>
          <ul className="space-y-2">
            {approvedPosts.map((post) => (
              <li
                key={post.id}
                className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--sh-heading)]"
              >
                {post.body}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="max-w-lg text-xs leading-relaxed text-[var(--sh-body)]">
          {t.pages.communityNotice}
        </p>
        <button
          type="button"
          onClick={() => onSelectPrompt(prompt.id)}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
            isSelected
              ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
              : "border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
          }`}
        >
          Share a prevention reflection
        </button>
      </div>
    </article>
  );
}
