import Link from "next/link";
import type { LessonSummary } from "@/lib/types";

interface LessonCardProps {
  lesson: LessonSummary;
  pathTitle?: string;
  minutesUnit: string;
  ctaLabel: string;
  completedLabel?: string;
  comingSoonLabel?: string;
  warningLabel?: string;
  isCompleted?: boolean;
}

export function LessonCard({
  lesson,
  pathTitle,
  minutesUnit,
  ctaLabel,
  completedLabel = "Completed",
  comingSoonLabel = "Coming soon",
  warningLabel,
  isCompleted = false,
}: LessonCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-xs transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {lesson.code ? (
            <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 font-bold text-[var(--sh-heading)]">
              {lesson.code}
            </span>
          ) : null}
          <span className="rounded-full bg-[var(--sh-lavender-bg)] px-3 py-1 font-semibold text-[var(--sh-lavender-text)]">
            {lesson.topicLabel}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {lesson.comingSoon ? (
            <span className="rounded-full bg-[var(--sh-blue-bg)] px-2.5 py-0.5 font-semibold text-[var(--sh-blue-text)]">
              {comingSoonLabel}
            </span>
          ) : isCompleted ? (
            <span className="rounded-full bg-[var(--sh-sage-bg)] px-2.5 py-0.5 font-semibold text-[var(--sh-sage-text)]">
              ✓ {completedLabel}
            </span>
          ) : null}
          <span className="font-medium text-[var(--sh-body)]">
            {lesson.durationMinutes} {minutesUnit}
          </span>
        </div>
      </div>

      <div className="mt-4 flex-1 space-y-2">
        {pathTitle ? (
          <p className="text-xs font-medium text-[var(--sh-body)]">{pathTitle}</p>
        ) : null}
        <h2 className="text-lg font-bold leading-snug text-[var(--sh-heading)]">
          {lesson.title}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--sh-body)]">
          {lesson.summary}
        </p>
        {lesson.contentWarning && warningLabel ? (
          <p className="text-xs font-medium text-[var(--sh-blush-text)]">
            • {warningLabel}
          </p>
        ) : null}
        {lesson.comingSoon && lesson.comingSoonNote ? (
          <p className="text-xs leading-relaxed text-[var(--sh-body)]">
            {lesson.comingSoonNote}
          </p>
        ) : null}
      </div>

      <div className="mt-auto pt-5">
        {lesson.comingSoon ? (
          <span
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-4 py-2 text-sm font-semibold text-[var(--sh-body)]"
          >
            {comingSoonLabel}
          </span>
        ) : (
          <Link
            href={`/learn/${encodeURIComponent(lesson.slug)}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            <span>{ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}
