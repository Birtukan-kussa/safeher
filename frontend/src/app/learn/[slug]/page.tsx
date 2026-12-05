"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import {
  completeLesson,
  fetchLessonBySlug,
  getLocalProgress,
  rememberLastLesson,
} from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockLessonBySlug } from "@/lib/mock-data";
import type { Lesson } from "@/lib/types";

export default function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { language, t } = useLanguage();

  const [lesson, setLesson] = useState<Lesson | null>(() =>
    getMockLessonBySlug(slug, "en")
  );
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    rememberLastLesson(slug);
    let cancelled = false;
    fetchLessonBySlug(slug, language).then((res) => {
      if (cancelled) {
        return;
      }
      setLesson(res.data);
      if (res.data) {
        setCompleted(
          getLocalProgress().completedLessonIds.includes(res.data.id)
        );
      }
    });
    return () => {
      cancelled = true;
    };
  }, [slug, language]);

  if (!lesson) {
    return (
      <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6">
        <p className="text-sm text-stone-700">{t.learn.lessonNotFound}</p>
        <Link
          href="/learn"
          className="inline-flex items-center rounded-xl bg-teal-800 px-4 py-2 text-sm font-medium text-white hover:bg-teal-900"
        >
          {t.learn.backToLearn}
        </Link>
      </div>
    );
  }

  const selectedOption =
    lesson.question.options.find((opt) => opt.id === selectedOptionId) ?? null;

  const handleComplete = async () => {
    setCompleting(true);
    try {
      await completeLesson(lesson.id);
      setCompleted(true);
    } finally {
      setCompleting(false);
    }
  };

  return (
    <article className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <Link
          href="/learn"
          className="inline-flex items-center text-xs font-semibold text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          ← {t.learn.backToLearn}
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-medium text-teal-900">
            {lesson.topicLabel}
          </span>
          <span className="font-medium text-stone-600">
            {lesson.durationMinutes} {t.minutesUnit}
          </span>
          {completed ? (
            <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-900">
              ✓ {t.learn.completedLabel}
            </span>
          ) : null}
        </div>

        <h1 className="text-2xl font-bold text-stone-900">{lesson.title}</h1>
      </div>

      {/* Short Concept */}
      <section className="space-y-2 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-800">
          {t.learn.conceptHeading}
        </h2>
        <p className="text-sm leading-relaxed text-stone-800 sm:text-base">
          {lesson.concept}
        </p>
      </section>

      {/* Realistic Example */}
      <section className="space-y-2 rounded-2xl border border-teal-200/80 bg-teal-50/60 p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-900">
          {t.learn.exampleHeading}
        </h2>
        <p className="text-sm leading-relaxed text-stone-800">
          {lesson.example}
        </p>
      </section>

      {/* Multiple-choice question + supportive feedback */}
      <section className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-700">
          {t.learn.questionHeading}
        </h2>
        <p className="text-base font-semibold text-stone-900">
          {lesson.question.prompt}
        </p>

        <div className="space-y-2.5" role="radiogroup" aria-label={lesson.question.prompt}>
          {lesson.question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedOptionId(option.id)}
                className={`w-full rounded-xl border p-3.5 text-left text-sm leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                  isSelected
                    ? "border-teal-800 bg-teal-50 font-medium text-stone-900"
                    : "border-stone-200 bg-white text-stone-800 hover:bg-stone-50"
                }`}
              >
                {option.text}
              </button>
            );
          })}
        </div>

        {selectedOption ? (
          <div
            role="status"
            aria-live="polite"
            className={`space-y-1 rounded-xl border p-4 ${
              selectedOption.isRecommended
                ? "border-emerald-300 bg-emerald-50/80"
                : "border-amber-300 bg-amber-50/80"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-800">
              {t.learn.feedbackHeading}
            </p>
            <p className="text-sm leading-relaxed text-stone-900">
              {selectedOption.feedback}
            </p>
          </div>
        ) : null}
      </section>

      {/* Completion button */}
      <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={completing || completed}
            onClick={handleComplete}
            className="rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-900 disabled:bg-emerald-800 disabled:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          >
            {completed
              ? `✓ ${t.learn.completedLabel}`
              : t.learn.completeButton}
          </button>

          {lesson.nextLessonSlug ? (
            <Link
              href={`/learn/${encodeURIComponent(lesson.nextLessonSlug)}`}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            >
              {t.learn.nextLessonButton} →
            </Link>
          ) : null}
        </div>

        {completed ? (
          <p role="status" className="text-sm text-emerald-900">
            {t.learn.completedMessage}
          </p>
        ) : null}
      </section>
    </article>
  );
}
