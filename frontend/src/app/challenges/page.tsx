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
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-stone-900">
          {t.challenges.title}
        </h1>
        <p className="text-sm leading-relaxed text-stone-600">
          {t.challenges.subtitle}
        </p>
      </header>

      <section className="space-y-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">
            {challenge.dateLabel} • {challenge.durationMinutes} {t.minutesUnit}
          </span>

          <div
            aria-live="polite"
            className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950"
          >
            {challenge.completionCount} {t.challenges.completionsLabel}
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-stone-900">
            {challenge.title}
          </h2>
          <p className="text-sm leading-relaxed text-stone-700">
            {challenge.description}
          </p>
        </div>

        <div className="space-y-2.5 rounded-xl border border-stone-200 bg-stone-50/80 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-700">
            {t.challenges.stepsHeading}
          </h3>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-stone-800">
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
            className="w-full rounded-xl bg-teal-800 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-900 disabled:bg-emerald-800 disabled:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:w-auto"
          >
            {challenge.completedBySession
              ? `✓ ${t.challenges.completedButton}`
              : t.challenges.completeButton}
          </button>

          {challenge.completedBySession ? (
            <p role="status" className="text-sm font-medium text-emerald-900">
              {t.challenges.completedHelper}
            </p>
          ) : null}

          <p className="text-xs text-stone-500">{t.challenges.privacyNote}</p>
        </div>
      </section>
    </div>
  );
}
