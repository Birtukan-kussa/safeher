"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { MYTH_OR_FACT_ITEMS } from "@/lib/mock-data";

export function MythOrFactDeck() {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<"card" | "all">("card");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, "MYTH" | "FACT">>({});

  const total = MYTH_OR_FACT_ITEMS.length;
  const activeItem = MYTH_OR_FACT_ITEMS[index] ?? MYTH_OR_FACT_ITEMS[0];
  const answeredCount = Object.keys(answers).length;

  const handleAnswer = (id: string, choice: "MYTH" | "FACT") => {
    setAnswers((prev) => ({ ...prev, [id]: choice }));
  };

  const handleRestart = () => {
    setAnswers({});
    setIndex(0);
  };

  const renderItemCard = (
    item: (typeof MYTH_OR_FACT_ITEMS)[number],
    displayNumber: number
  ) => {
    const selected = answers[item.id];
    const isCorrect = selected === item.answer;

    return (
      <article
        key={item.id}
        className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 font-bold text-[var(--sh-heading)]">
            {item.id}
          </span>
          <span className="font-medium text-[var(--sh-body)]">
            {t.mythOrFact.progressLabel} {displayNumber} / {total}
          </span>
        </div>

        <p className="text-base font-semibold leading-relaxed text-[var(--sh-heading)] sm:text-lg">
          {item.statement}
        </p>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            aria-pressed={selected === "MYTH"}
            onClick={() => handleAnswer(item.id, "MYTH")}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
              selected === "MYTH"
                ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                : "border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
            }`}
          >
            {t.mythOrFact.mythButton}
          </button>

          <button
            type="button"
            aria-pressed={selected === "FACT"}
            onClick={() => handleAnswer(item.id, "FACT")}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
              selected === "FACT"
                ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                : "border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
            }`}
          >
            {t.mythOrFact.factButton}
          </button>
        </div>

        {selected ? (
          <div
            role="status"
            aria-live="polite"
            className={`space-y-1.5 rounded-xl border border-[var(--sh-border)] p-4 ${
              isCorrect
                ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                : "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wide">
              {isCorrect ? t.mythOrFact.correctLabel : t.mythOrFact.reviewLabel} ·{" "}
              {item.answer === "MYTH"
                ? t.mythOrFact.mythButton
                : t.mythOrFact.factButton}
            </p>
            <p className="text-sm leading-relaxed">{item.explanation}</p>
          </div>
        ) : null}
      </article>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] px-4 py-3">
        <p className="text-xs font-semibold text-[var(--sh-body)]">
          {t.mythOrFact.progressLabel}: {answeredCount} / {total}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) => (prev === "card" ? "all" : "card"))
            }
            className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {viewMode === "card"
              ? t.mythOrFact.showAllButton
              : t.mythOrFact.cardModeButton}
          </button>
          {answeredCount > 0 ? (
            <button
              type="button"
              onClick={handleRestart}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--sh-body)] hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.mythOrFact.restartButton}
            </button>
          ) : null}
        </div>
      </div>

      {viewMode === "card" && activeItem ? (
        <div className="space-y-4">
          {renderItemCard(activeItem, index + 1)}

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((prev) => Math.max(0, prev - 1))}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-4 py-2 text-sm font-semibold text-[var(--sh-heading)] transition-colors hover:bg-[var(--sh-secondary-bg)] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              ←
            </button>

            <button
              type="button"
              onClick={() =>
                setIndex((prev) => (prev + 1 < total ? prev + 1 : 0))
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sh-primary)] px-5 py-2 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              <span>{t.mythOrFact.nextButton}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {MYTH_OR_FACT_ITEMS.map((item, idx) => renderItemCard(item, idx + 1))}
        </div>
      )}
    </div>
  );
}
