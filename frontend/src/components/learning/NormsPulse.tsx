"use client";

import { useState } from "react";
import { recordNormsPulseCheck } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { NORMS_PULSE_ITEMS } from "@/lib/mock-data";

export function NormsPulse() {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<"before" | "after">("before");
  const [answersByPhase, setAnswersByPhase] = useState<{
    before: Record<string, boolean>;
    after: Record<string, boolean>;
  }>({
    before: {},
    after: {},
  });

  const activeAnswers = answersByPhase[phase];

  const handleSelect = (id: string, value: boolean) => {
    setAnswersByPhase((prev) => ({
      ...prev,
      [phase]: {
        ...prev[phase],
        [id]: value,
      },
    }));
    void recordNormsPulseCheck(phase);
  };

  const handleReset = () => {
    setAnswersByPhase((prev) => ({
      ...prev,
      [phase]: {},
    }));
  };

  const answeredCount = Object.keys(activeAnswers).length;

  return (
    <div className="space-y-6">
      <section className="space-y-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] p-5">
        <p className="text-sm leading-relaxed text-[var(--sh-lavender-text)]">
          {t.normsPulse.introText}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label={t.normsPulse.subtitle}
            className="inline-flex rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] p-1"
          >
            <button
              type="button"
              aria-pressed={phase === "before"}
              onClick={() => setPhase("before")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                phase === "before"
                  ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                  : "text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
              }`}
            >
              {t.normsPulse.beforeLabel}
            </button>
            <button
              type="button"
              aria-pressed={phase === "after"}
              onClick={() => setPhase("after")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                phase === "after"
                  ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                  : "text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
              }`}
            >
              {t.normsPulse.afterLabel}
            </button>
          </div>

          {answeredCount > 0 ? (
            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.normsPulse.resetButton}
            </button>
          ) : null}
        </div>
      </section>

      <div className="space-y-4">
        {NORMS_PULSE_ITEMS.map((item) => {
          const selected = activeAnswers[item.id];
          const hasSelection = typeof selected === "boolean";
          const matchesAnswer = hasSelection && selected === item.isTrue;

          return (
            <article
              key={`${phase}-${item.id}`}
              className="space-y-3 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 font-bold text-[var(--sh-heading)]">
                  {item.id}
                </span>
                <span className="font-medium text-[var(--sh-body)]">
                  {phase === "before"
                    ? t.normsPulse.beforeLabel
                    : t.normsPulse.afterLabel}
                </span>
              </div>

              <p className="text-base font-semibold leading-relaxed text-[var(--sh-heading)]">
                {item.statement}
              </p>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  aria-pressed={selected === true}
                  onClick={() => handleSelect(item.id, true)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                    selected === true
                      ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                      : "border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
                  }`}
                >
                  {t.normsPulse.trueButton}
                </button>
                <button
                  type="button"
                  aria-pressed={selected === false}
                  onClick={() => handleSelect(item.id, false)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                    selected === false
                      ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                      : "border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
                  }`}
                >
                  {t.normsPulse.falseButton}
                </button>
              </div>

              {hasSelection ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`space-y-1 rounded-xl border border-[var(--sh-border)] p-4 ${
                    matchesAnswer
                      ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                      : "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    {t.normsPulse.explanationLabel} · {t.normsPulse.falseButton}
                  </p>
                  <p className="text-sm leading-relaxed">{item.explanation}</p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <aside className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-blue-bg)] p-4 text-xs leading-relaxed text-[var(--sh-blue-text)]">
        {t.normsPulse.privacyNote}
      </aside>
    </div>
  );
}
