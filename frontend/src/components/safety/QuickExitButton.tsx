"use client";

import { useLanguage } from "@/lib/i18n";
import { triggerQuickExit } from "@/lib/safety/SafetyContext";

export function QuickExitButton() {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={triggerQuickExit}
      title={t.safety.quickExitHint}
      aria-label={`${t.safety.quickExit} — ${t.safety.quickExitHint}`}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--sh-blush-text)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
    >
      <svg
        className="h-3.5 w-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4m-5-4 5-5-5-5m5 5H3"
        />
      </svg>
      <span>{t.safety.quickExit}</span>
    </button>
  );
}
