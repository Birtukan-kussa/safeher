import Link from "next/link";

interface LessonCardProps {
  slug: string;
  title: string;
  durationLabel: string;
  summary: string;
  statusLabel?: string;
}

export function LessonCard({
  slug,
  title,
  durationLabel,
  summary,
  statusLabel = "Ready",
}: LessonCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-medium text-teal-900">
            {durationLabel}
          </span>
          <span className="font-medium text-slate-600">{statusLabel}</span>
        </div>
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600">{summary}</p>
      </div>

      <div className="mt-4">
        <Link
          href={`/learn?lesson=${encodeURIComponent(slug)}`}
          className="inline-flex items-center rounded-lg bg-teal-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Open micro-lesson
        </Link>
      </div>
    </article>
  );
}
