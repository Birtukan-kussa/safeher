"use client";

import { useEffect, useState } from "react";
import { completeChallenge, fetchDailyChallenge } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockDailyChallenge } from "@/lib/mock-data";
import type { Challenge } from "@/lib/types";

export default function ChallengesPage() {
  const { language, t } = useLanguage();
  const [challenge, setChallenge] = useState<Challenge>(() =>
    getMockDailyChallenge("en")
  );
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchDailyChallenge(language).then((res) => {
      if (!cancelled) {
        setChallenge(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const handleComplete = async () => {
    if (challenge.completedBySession) {
      return;
    }
    setSubmitting(true);
    try {
      const result = await completeChallenge(challenge.id, language);
      setChallenge((prev) => ({
        ...prev,
        completionCount: result.data.completionCount,
        completedBySession: result.data.completed,
      }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.challenges.title}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.challenges.subtitle}
        </p>
      </header>

      <section className="space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--sh-sage-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-sage-text)]">
            {challenge.dateLabel} · {challenge.durationMinutes} {t.minutesUnit}
          </span>

          <div
            aria-live="polite"
            className="rounded-full bg-[var(--sh-lavender-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-lavender-text)]"
          >
            {challenge.completionCount} {t.challenges.completionsLabel}
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[var(--sh-heading)]">
            {challenge.title}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
            {challenge.description}
          </p>
        </div>

        <div className="space-y-2.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-4 sm:p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--sh-heading)]">
            {t.challenges.stepsHeading}
          </h3>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--sh-heading)]">
            {challenge.actionSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            disabled={submitting || challenge.completedBySession}
            onClick={handleComplete}
            className="w-full rounded-full bg-[var(--sh-primary)] px-5 py-3 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] sm:w-auto"
          >
            {challenge.completedBySession
              ? `✓ ${t.challenges.completedButton}`
              : t.challenges.completeButton}
          </button>

          {challenge.completedBySession ? (
            <p role="status" className="text-sm font-medium text-[var(--sh-sage-text)]">
              {t.challenges.completedHelper}
            </p>
          ) : null}

          <p className="text-xs text-[var(--sh-body)]">
            {t.challenges.privacyNote}
          </p>
        </div>
      </section>
    </div>
  );
}
