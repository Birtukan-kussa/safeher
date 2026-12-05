"use client";

import { useEffect, useState } from "react";
import { LessonCard } from "@/components/learning/LessonCard";
import { fetchLearningPaths, getLocalProgress } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockPaths } from "@/lib/mock-data";
import type { LearningPath, TopicId } from "@/lib/types";

const TOPIC_OPTIONS: Array<"all" | TopicId> = [
  "all",
  "boundaries",
  "relationships",
  "bystander",
  "digital",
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

      <div className="space-y-6">
        {filteredPaths.map((path) => (
          <section
            key={path.id}
            aria-labelledby={`path-${path.id}`}
            className="space-y-4 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)]/55 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="space-y-1">
                <h2
                  id={`path-${path.id}`}
                  className="text-lg font-bold text-[var(--sh-heading)]"
                >
                  {path.title}
                </h2>
                <p className="text-sm text-[var(--sh-body)]">
                  {path.description}
                </p>
              </div>
              <span className="text-xs font-medium text-[var(--sh-body)]">
                {path.lessonCount} {t.learn.lessonCountLabel} ·{" "}
                {path.estimatedMinutes} {t.minutesUnit}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {path.lessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  minutesUnit={t.minutesUnit}
                  ctaLabel={t.learn.openLesson}
                  completedLabel={t.learn.completedLabel}
                  isCompleted={completedIds.includes(lesson.id)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
