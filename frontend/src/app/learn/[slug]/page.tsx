"use client";

import Link from "next/link";
import { use, useEffect, useState, useSyncExternalStore } from "react";
import { Check, Download } from "lucide-react";
import { LessonAudioPlayer } from "@/components/learning/LessonAudioPlayer";
import {
  completeLesson,
  fetchLessonBySlug,
  getLocalProgress,
  rememberLastLesson,
} from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockLessonBySlug } from "@/lib/mock-data";
import {
  downloadOfflineLessonsHtml,
  getOfflineLessonsMap,
  registerOfflineServiceWorker,
  removeLessonOffline,
  saveLessonOffline,
  subscribeOfflineLessons,
} from "@/lib/offline-lessons";
import type { Lesson } from "@/lib/types";

const EMPTY_OFFLINE_MAP: Record<string, Lesson> = {};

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
  const [warningChoices, setWarningChoices] = useState<
    Record<string, "continue" | "skip">
  >({});

  const offlineMap = useSyncExternalStore(
    subscribeOfflineLessons,
    getOfflineLessonsMap,
    () => EMPTY_OFFLINE_MAP
  );

  useEffect(() => {
    registerOfflineServiceWorker();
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
      <div className="space-y-4 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-6">
        <p className="text-sm text-[var(--sh-body)]">{t.learn.lessonNotFound}</p>
        <Link
          href="/learn"
          className="inline-flex items-center rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-medium text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)]"
        >
          {t.learn.backToLearn}
        </Link>
      </div>
    );
  }

  const selectedOption =
    lesson.question.options.find((opt) => opt.id === selectedOptionId) ?? null;

  const warningChoice = warningChoices[lesson.id];
  const needsWarningGate =
    Boolean(lesson.contentWarning) && warningChoice !== "continue";

  if (lesson.comingSoon) {
    return (
      <article className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {lesson.code ? (
            <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 font-bold text-[var(--sh-heading)]">
              {lesson.code}
            </span>
          ) : null}
          <span className="rounded-full bg-[var(--sh-blue-bg)] px-2.5 py-0.5 font-semibold text-[var(--sh-blue-text)]">
            {t.learn.comingSoonLabel}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-[var(--sh-heading)]">
          {lesson.title}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)]">
          {lesson.comingSoonNote || lesson.summary}
        </p>
        <Link
          href="/learn"
          className="inline-flex items-center rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-medium text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)]"
        >
          ← {t.learn.backToLearn}
        </Link>
      </article>
    );
  }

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
    <article className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2.5">
        <Link
          href="/learn"
          className="inline-flex items-center text-xs font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          ← {t.learn.backToLearn}
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {lesson.code ? (
            <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 font-bold text-[var(--sh-heading)]">
              {lesson.code}
            </span>
          ) : null}
          <span className="rounded-full bg-[var(--sh-lavender-bg)] px-2.5 py-0.5 font-medium text-[var(--sh-lavender-text)]">
            {lesson.topicLabel}
          </span>
          <span className="font-medium text-[var(--sh-body)]">
            {lesson.durationMinutes} {t.minutesUnit}
          </span>
          {completed ? (
            <span className="rounded-full bg-[var(--sh-sage-bg)] px-2.5 py-0.5 font-semibold text-[var(--sh-sage-text)]">
              ✓ {t.learn.completedLabel}
            </span>
          ) : null}
        </div>

        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {lesson.title}
        </h1>

        {lesson.expertReviewNote ? (
          <p className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-blue-bg)] px-4 py-2.5 text-xs leading-relaxed text-[var(--sh-blue-text)]">
            <span className="font-semibold">{t.learn.expertReviewLabel}: </span>
            {lesson.expertReviewNote}
          </p>
        ) : null}
      </div>

      {warningChoice === "skip" ? (
        <section className="space-y-4 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-[var(--sh-heading)]">
            {t.learn.skippedTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--sh-body)]">
            {t.learn.skippedBody}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/learn"
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-4 py-2 text-sm font-medium text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
            >
              {t.learn.backToLearn}
            </Link>
            {lesson.nextLessonSlug ? (
              <Link
                href={`/learn/${encodeURIComponent(lesson.nextLessonSlug)}`}
                className="rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-medium text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)]"
              >
                {t.learn.nextLessonButton} →
              </Link>
            ) : null}
          </div>
        </section>
      ) : needsWarningGate && lesson.contentWarning ? (
        <section className="space-y-4 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] p-6">
          <div className="space-y-1.5">
            <h2 className="text-sm font-semibold text-[var(--sh-blush-text)]">
              {t.learn.warningTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--sh-blush-text)]">
              {lesson.contentWarning}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() =>
                setWarningChoices((prev) => ({
                  ...prev,
                  [lesson.id]: "continue",
                }))
              }
              className="rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-medium text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.learn.continueButton}
            </button>
            <button
              type="button"
              onClick={() =>
                setWarningChoices((prev) => ({
                  ...prev,
                  [lesson.id]: "skip",
                }))
              }
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-4 py-2 text-sm font-medium text-[var(--sh-heading)] transition-colors hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.learn.skipButton}
            </button>
          </div>
        </section>
      ) : (
        <>
      <LessonAudioPlayer lesson={lesson} />

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            if (lesson.slug in offlineMap) {
              removeLessonOffline(lesson.slug);
            } else {
              saveLessonOffline(lesson);
            }
          }}
          aria-pressed={lesson.slug in offlineMap}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            lesson.slug in offlineMap
              ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
              : "border border-[var(--sh-border)] bg-[var(--sh-card)] text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
          }`}
        >
          {lesson.slug in offlineMap ? (
            <>
              <Check size={14} aria-hidden="true" />
              <span>{t.learn.offlineSavedLabel}</span>
            </>
          ) : (
            <>
              <Download size={14} aria-hidden="true" />
              <span>{t.learn.offlineSaveButton}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() =>
            downloadOfflineLessonsHtml([lesson], `${lesson.slug}.html`)
          }
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-4 py-2 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
        >
          <Download size={14} aria-hidden="true" />
          <span>{t.learn.offlineDownloadSingleButton}</span>
        </button>
      </div>

      <section className="space-y-2 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--sh-primary)]">
          {t.learn.conceptHeading}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--sh-heading)] sm:text-base">
          {lesson.concept}
        </p>
      </section>

      <section className="space-y-2 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] p-5 sm:p-6">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--sh-lavender-text)]">
          {t.learn.exampleHeading}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--sh-lavender-text)] sm:text-base">
          {lesson.example}
        </p>
      </section>

      <section className="space-y-4 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--sh-body)]">
          {t.learn.questionHeading}
        </h2>
        <p className="text-base font-semibold text-[var(--sh-heading)]">
          {lesson.question.prompt}
        </p>

        <div
          className="space-y-2.5"
          role="radiogroup"
          aria-label={lesson.question.prompt}
        >
          {lesson.question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedOptionId(option.id)}
                className={`w-full rounded-xl border p-3.5 text-left text-sm leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                  isSelected
                    ? "border-[var(--sh-primary)] bg-[var(--sh-lavender-bg)] font-medium text-[var(--sh-lavender-text)]"
                    : "border-[var(--sh-border)] bg-[var(--sh-card)] text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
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
            className={`space-y-1 rounded-xl border border-[var(--sh-border)] p-4 ${
              selectedOption.isRecommended
                ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                : "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wide">
              {t.learn.feedbackHeading}
            </p>
            <p className="text-sm leading-relaxed">{selectedOption.feedback}</p>
          </div>
        ) : null}
      </section>

      <section className="space-y-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={completing || completed}
            onClick={handleComplete}
            className="rounded-full bg-[var(--sh-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {completed
              ? `✓ ${t.learn.completedLabel}`
              : t.learn.completeButton}
          </button>

          {lesson.nextLessonSlug ? (
            <Link
              href={`/learn/${encodeURIComponent(lesson.nextLessonSlug)}`}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.learn.nextLessonButton} →
            </Link>
          ) : null}
        </div>

        {completed ? (
          <p role="status" className="text-sm font-medium text-[var(--sh-sage-text)]">
            {t.learn.completedMessage}
          </p>
        ) : null}
      </section>

      {lesson.takeaway ? (
        <section className="space-y-1.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] p-5 sm:p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--sh-sage-text)]">
            {t.learn.takeawayHeading}
          </h2>
          <p className="text-sm font-semibold leading-relaxed text-[var(--sh-sage-text)] sm:text-base">
            {lesson.takeaway}
          </p>
        </section>
      ) : null}
        </>
      )}
    </article>
  );
}
