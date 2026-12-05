"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LessonCard } from "@/components/learning/LessonCard";
import { fetchLearningPaths, getLocalProgress } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockPaths } from "@/lib/mock-data";
import type { LearningPath, TopicId } from "@/lib/types";

const TOPIC_OPTIONS: Array<"all" | TopicId> = [
  "all",
  "understand-gbv",
  "healthy-relationships",
  "challenge-norms",
  "support-someone",
  "respect-school-work-online",
];

export default function LearnPage() {
  const { language, t } = useLanguage();
  const [paths, setPaths] = useState<LearningPath[]>(() => getMockPaths("en"));
  const [selectedTopic, setSelectedTopic] = useState<"all" | TopicId>("all");
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetchLearningPaths(language).then((res) => {
      if (cancelled) {
        return;
      }
      setPaths(res.data);
      setCompletedIds(getLocalProgress().completedLessonIds);
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const filteredPaths =
    selectedTopic === "all"
      ? paths
      : paths.filter((path) => path.topic === selectedTopic);

  const visibleLessons = filteredPaths.flatMap((path) =>
    path.lessons.map((lesson) => ({
      lesson,
      pathTitle: path.title,
    }))
  );

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.learn.title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.learn.subtitle}
        </p>
      </header>

      <div
        role="group"
        aria-label={t.learn.filterLabel}
        className="flex flex-wrap gap-2"
      >
        {TOPIC_OPTIONS.map((topic) => {
          const isActive = selectedTopic === topic;
          const label =
            topic === "all" ? t.learn.allTopics : t.learn.topics[topic];
          return (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                isActive
                  ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                  : "border border-[var(--sh-border)] bg-[var(--sh-card)] text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/myth-or-fact"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] px-4 py-2 text-xs font-semibold text-[var(--sh-lavender-text)] transition-colors hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          <span>{t.nav.mythOrFact}</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link
          href="/norms-pulse"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-blue-bg)] px-4 py-2 text-xs font-semibold text-[var(--sh-blue-text)] transition-colors hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          <span>{t.nav.normsPulse}</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link
          href="/quizzes"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] px-4 py-2 text-xs font-semibold text-[var(--sh-sage-text)] transition-colors hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          <span>Quizzes</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid items-stretch gap-5 md:grid-cols-2">
        {visibleLessons.map(({ lesson, pathTitle }) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            pathTitle={pathTitle}
            minutesUnit={t.minutesUnit}
            ctaLabel={t.learn.openLesson}
            completedLabel={t.learn.completedLabel}
            comingSoonLabel={t.learn.comingSoonLabel}
            warningLabel={t.learn.warningTitle}
            isCompleted={completedIds.includes(lesson.id)}
          />
        ))}
      </div>
    </div>
  );
}
