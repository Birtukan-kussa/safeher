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
    <article className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-medium text-teal-900">
            {lesson.topicLabel}
          </span>
          <div className="flex items-center gap-2">
            {isCompleted ? (
              <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-900">
                ✓ {completedLabel}
              </span>
            ) : null}
            <span className="font-medium text-stone-600">
              {lesson.durationMinutes} {minutesUnit}
            </span>
          </div>
        </div>

        <h3 className="text-base font-semibold text-stone-900">{lesson.title}</h3>
        <p className="text-sm leading-relaxed text-stone-600">{lesson.summary}</p>
      </div>

      <div className="mt-4">
        <Link
          href={`/learn/${encodeURIComponent(lesson.slug)}`}
          className="inline-flex items-center rounded-xl bg-teal-800 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          {ctaLabel}
        </Link>
      </div>
    </article>
  );
}
