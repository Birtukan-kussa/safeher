"use client";

import { useEffect, useState } from "react";
import {
  fetchLearningProgressSummary,
  fetchQuizzes,
  saveQuizAttemptAnswers,
  startQuizAttempt,
  submitQuizAttempt,
} from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type {
  LearningProgressSummaryDto,
  QuizAttemptDto,
  QuizAttemptResultDto,
  QuizSummaryDto,
} from "@/lib/types";

export function QuizzesPanel() {
  const { language } = useLanguage();
  const [quizzes, setQuizzes] = useState<QuizSummaryDto[]>([]);
  const [progress, setProgress] = useState<LearningProgressSummaryDto | null>(
    null
  );
  const [activeQuiz, setActiveQuiz] = useState<QuizSummaryDto | null>(null);
  const [attempt, setAttempt] = useState<QuizAttemptDto | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>(
    {}
  );
  const [result, setResult] = useState<QuizAttemptResultDto | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchQuizzes(language), fetchLearningProgressSummary()]).then(
      ([qRes, pRes]) => {
        if (cancelled) return;
        setQuizzes(qRes.data);
        setProgress(pRes.data);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [language]);

  const handleStartQuiz = async (quiz: QuizSummaryDto) => {
    setBusy(true);
    setResult(null);
    setSelectedAnswers({});
    try {
      const res = await startQuizAttempt(quiz.id, language);
      setActiveQuiz(quiz);
      setAttempt(res.data);
    } finally {
      setBusy(false);
    }
  };

  const handleSelectOption = async (questionId: number, optionId: number) => {
    const nextAnswers = { ...selectedAnswers, [questionId]: optionId };
    setSelectedAnswers(nextAnswers);
    if (attempt) {
      await saveQuizAttemptAnswers(
        attempt.id,
        Object.entries(nextAnswers).map(([qId, oId]) => ({
          questionId: Number(qId),
          selectedOptionId: oId,
        }))
      );
    }
  };

  const handleSubmitAttempt = async () => {
    if (!attempt) return;
    setBusy(true);
    try {
      const res = await submitQuizAttempt(attempt.id, language);
      setResult(res.data);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {progress ? (
        <section className="grid gap-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] p-5 text-[var(--sh-lavender-text)] sm:grid-cols-3">
          <div>
            <p className="text-2xl font-extrabold">
              {progress.completedLessonsCount} / {progress.totalLessonsCount}
            </p>
            <p className="text-xs font-semibold">Lessons completed</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold">{progress.completionPercent}%</p>
            <p className="text-xs font-semibold">Path completion</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold">{quizzes.length}</p>
            <p className="text-xs font-semibold">Available knowledge checks</p>
          </div>
        </section>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {quizzes.map((quiz) => (
          <article
            key={String(quiz.id)}
            className="flex flex-col justify-between space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs"
          >
            <div className="space-y-1.5">
              <span className="inline-block rounded-full bg-[var(--sh-blue-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sh-blue-text)]">
                Passing score: {quiz.passingScore}%
              </span>
              <h2 className="text-lg font-bold text-[var(--sh-heading)]">
                {quiz.title}
              </h2>
              <p className="text-xs text-[var(--sh-body)]">
                {(quiz.questions ?? []).length} reviewed question(s)
              </p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleStartQuiz(quiz)}
              className="w-fit rounded-full bg-[var(--sh-primary)] px-4 py-2 text-xs font-semibold text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)] disabled:opacity-50"
            >
              Start knowledge check →
            </button>
          </article>
        ))}
      </div>

      {activeQuiz && attempt ? (
        <section className="space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-[var(--sh-heading)]">
              {activeQuiz.title}
            </h2>
            <span className="rounded-full bg-[var(--sh-secondary-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-heading)]">
              {attempt.status}
            </span>
          </div>

          <div className="space-y-4">
            {(activeQuiz.questions ?? []).map((q) => (
              <div key={q.id} className="space-y-2.5">
                <p className="text-sm font-semibold text-[var(--sh-heading)]">
                  {q.sequenceNo}. {q.questionText}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const selected = selectedAnswers[q.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => void handleSelectOption(q.id, opt.id)}
                        className={`w-full rounded-xl border p-3 text-left text-sm transition-colors ${
                          selected
                            ? "border-[var(--sh-primary)] bg-[var(--sh-lavender-bg)] font-medium text-[var(--sh-lavender-text)]"
                            : "border-[var(--sh-border)] bg-[var(--sh-card-muted)] text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
                        }`}
                      >
                        {opt.optionText}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={busy || Object.keys(selectedAnswers).length === 0}
            onClick={() => void handleSubmitAttempt()}
            className="rounded-full bg-[var(--sh-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)] disabled:opacity-50"
          >
            Submit answers
          </button>

          {result ? (
            <div
              role="status"
              className={`rounded-2xl border border-[var(--sh-border)] p-4 text-sm ${
                result.passed
                  ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                  : "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]"
              }`}
            >
              <p className="font-bold">
                Score: {result.score}% ({result.correctCount}/{result.totalQuestions}{" "}
                correct) — {result.passed ? "Passed" : "Review recommended"}
              </p>
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
