"use client";

import { useLanguage } from "@/lib/i18n";

interface CommunityPromptCardProps {
  promptText: string;
  moderationStatus?: "PENDING_REVIEW" | "APPROVED";
}

export function CommunityPromptCard({
  promptText,
  moderationStatus = "PENDING_REVIEW",
}: CommunityPromptCardProps) {
  const { t } = useLanguage();

  return (
    <article className="space-y-3 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[var(--sh-sage-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sh-sage-text)]">
          {t.pages.communityPromptLabel}
        </span>
        <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--sh-heading)]">
          {t.pages.communityHoldLabel}: {moderationStatus}
        </span>
      </div>
      <p className="text-base font-medium leading-relaxed text-[var(--sh-heading)]">
        {promptText}
      </p>
      <p className="text-xs leading-relaxed text-[var(--sh-body)]">
        {t.pages.communityNotice}
      </p>
    </article>
  );
}
