"use client";

import Link from "next/link";
import { useState } from "react";
import { submitScenarioAnswer } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type { Scenario, ScenarioAnswerResult } from "@/lib/types";

interface ScenarioCardProps {
  scenario: Scenario;
}

export function ScenarioCard({ scenario }: ScenarioCardProps) {
  const { language, t } = useLanguage();
  const hasWarning = Boolean(scenario.contentWarning);

  const [revealed, setRevealed] = useState(!hasWarning);
  const [skipped, setSkipped] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [result, setResult] = useState<ScenarioAnswerResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSelectChoice = async (choiceId: string) => {
    setSelectedChoiceId(choiceId);
    setSubmitting(true);
    try {
      const response = await submitScenarioAnswer(scenario.id, choiceId, language);
      setResult(response.data);
    } finally {
      setSubmitting(false);
    }
  };

  if (skipped) {
    return (
      <section className="space-y-4 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-xs">
        <h2 className="text-lg font-semibold text-[var(--sh-heading)]">
          {t.practice.skippedTitle}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--sh-body)]">
          {t.practice.skippedBody}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/practice"
            className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-4 py-2 text-sm font-medium text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {t.practice.backToPractice}
          </Link>
          <Link
            href="/learn"
            className="rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-medium text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {t.nav.learn}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {scenario.code ? (
              <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 font-bold text-[var(--sh-heading)]">
                {scenario.code}
              </span>
            ) : null}
            <span className="rounded-full bg-[var(--sh-blue-bg)] px-2.5 py-0.5 font-medium text-[var(--sh-blue-text)]">
              {scenario.setting}
            </span>
          </div>
          <span className="font-medium text-[var(--sh-body)]">
            {scenario.durationMinutes} {t.minutesUnit}
          </span>
        </div>
        <h2 className="text-xl font-bold text-[var(--sh-heading)]">
          {scenario.title}
        </h2>
      </div>

      {!revealed && scenario.contentWarning ? (
        <div className="space-y-4 rounded-xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] p-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-[var(--sh-blush-text)]">
              {t.practice.warningTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--sh-blush-text)]">
              {scenario.contentWarning}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-medium text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.practice.continueButton}
            </button>
            <button
              type="button"
              onClick={() => setSkipped(true)}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-4 py-2 text-sm font-medium text-[var(--sh-heading)] transition-colors hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.practice.skipButton}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-4">
            <p className="text-sm leading-relaxed text-[var(--sh-heading)] sm:text-base">
              {scenario.context}
            </p>
          </div>

          <fieldset className="space-y-3">
            <legend className="text-base font-semibold text-[var(--sh-heading)]">
              {scenario.prompt || t.practice.chooseActionHeading}
            </legend>

            <div className="space-y-2.5 pt-1">
              {scenario.choices.map((choice) => {
                const isSelected = selectedChoiceId === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={submitting}
                    onClick={() => handleSelectChoice(choice.id)}
                    aria-pressed={isSelected}
                    className={`w-full rounded-xl border p-3.5 text-left text-sm leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                      isSelected
                        ? "border-[var(--sh-primary)] bg-[var(--sh-lavender-bg)] font-medium text-[var(--sh-lavender-text)]"
                        : "border-[var(--sh-border)] bg-[var(--sh-card)] text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
                    }`}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {result ? (
            <div
              role="status"
              aria-live="polite"
              className={`space-y-3 rounded-xl border border-[var(--sh-border)] p-4 ${
                result.isSafeChoice
                  ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                  : "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]"
              }`}
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide">
                  {t.practice.feedbackHeading}
                </p>
                <p className="text-sm leading-relaxed">{result.feedback}</p>
              </div>
              <div className="border-t border-[var(--sh-border)] pt-2.5">
                <p className="text-xs font-semibold">
                  {t.practice.preventionTipHeading}:{" "}
                  <span className="font-normal">{result.preventionTip}</span>
                </p>
              </div>
            </div>
          ) : null}

          {scenario.takeaway || scenario.relatedLessonSlug ? (
            <div className="space-y-2 rounded-xl border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] p-4">
              {scenario.takeaway ? (
                <p className="text-xs font-semibold text-[var(--sh-lavender-text)]">
                  {t.practice.takeawayHeading}:{" "}
                  <span className="font-normal">{scenario.takeaway}</span>
                </p>
              ) : null}
              {scenario.relatedLessonSlug ? (
                <div>
                  <Link
                    href={`/learn/${encodeURIComponent(scenario.relatedLessonSlug)}`}
                    className="inline-flex items-center text-xs font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
                  >
                    {t.practice.relatedLessonLabel}:{" "}
                    {scenario.relatedLessonCode ?? scenario.relatedLessonSlug} →
                  </Link>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
