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
      <section className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
        <h2 className="text-lg font-semibold text-stone-900">
          {t.practice.skippedTitle}
        </h2>
        <p className="text-sm leading-relaxed text-stone-600">
          {t.practice.skippedBody}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/practice"
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          >
            {t.practice.backToPractice}
          </Link>
          <Link
            href="/learn"
            className="rounded-xl bg-teal-800 px-4 py-2 text-sm font-medium text-white hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          >
            {t.nav.learn}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-medium text-teal-900">
            {scenario.setting}
          </span>
          <span className="font-medium text-stone-600">
            {scenario.durationMinutes} {t.minutesUnit}
          </span>
        </div>
        <h2 className="text-xl font-bold text-stone-900">{scenario.title}</h2>
      </div>

      {!revealed && scenario.contentWarning ? (
        <div className="space-y-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-amber-950">
              {t.practice.warningTitle}
            </h3>
            <p className="text-sm leading-relaxed text-amber-950">
              {scenario.contentWarning}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="rounded-xl bg-teal-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            >
              {t.practice.continueButton}
            </button>
            <button
              type="button"
              onClick={() => setSkipped(true)}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            >
              {t.practice.skipButton}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-4">
            <p className="text-sm leading-relaxed text-stone-800">
              {scenario.context}
            </p>
          </div>

          <fieldset className="space-y-3">
            <legend className="text-base font-semibold text-stone-900">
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
                    className={`w-full rounded-xl border p-3.5 text-left text-sm leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                      isSelected
                        ? "border-teal-800 bg-teal-50/80 font-medium text-stone-900"
                        : "border-stone-200 bg-white text-stone-800 hover:border-stone-300 hover:bg-stone-50"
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
              className={`space-y-3 rounded-xl border p-4 ${
                result.isSafeChoice
                  ? "border-emerald-300 bg-emerald-50/80"
                  : "border-amber-300 bg-amber-50/80"
              }`}
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-800">
                  {t.practice.feedbackHeading}
                </p>
                <p className="text-sm leading-relaxed text-stone-900">
                  {result.feedback}
                </p>
              </div>
              <div className="border-t border-stone-200/80 pt-2.5">
                <p className="text-xs font-semibold text-stone-700">
                  {t.practice.preventionTipHeading}:{" "}
                  <span className="font-normal text-stone-800">
                    {result.preventionTip}
                  </span>
                </p>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
