import Link from "next/link";
import type { LessonSummary } from "@/lib/types";

interface LessonCardProps {
  lesson: LessonSummary;
  minutesUnit: string;
  ctaLabel: string;
  completedLabel?: string;
  isCompleted?: boolean;
}

export function LessonCard({
  lesson,
  minutesUnit,
  ctaLabel,
  completedLabel = "Completed",
  isCompleted = false,
}: LessonCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-[var(--sh-lavender-bg)] px-2.5 py-0.5 font-medium text-[var(--sh-lavender-text)]">
            {lesson.topicLabel}
          </span>
          <div className="flex items-center gap-2">
            {isCompleted ? (
              <span className="rounded-full bg-[var(--sh-sage-bg)] px-2.5 py-0.5 font-semibold text-[var(--sh-sage-text)]">
                ✓ {completedLabel}
              </span>
            ) : null}
            <span className="font-medium text-[var(--sh-body)]">
              {lesson.durationMinutes} {minutesUnit}
            </span>
          </div>
        </div>

        <h3 className="text-base font-semibold text-[var(--sh-heading)]">
          {lesson.title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--sh-body)]">
          {lesson.summary}
        </p>
      </div>

      <div className="mt-4">
        <Link
          href={`/learn/${encodeURIComponent(lesson.slug)}`}
          className="inline-flex items-center rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-medium text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          {ctaLabel}
        </Link>
      </div>
    </article>
  );
}
