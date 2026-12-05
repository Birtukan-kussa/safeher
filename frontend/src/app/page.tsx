import Link from "next/link";
import { LessonCard } from "@/components/learning/LessonCard";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-teal-200 bg-white p-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
          Learn. Recognise. Prevent.
        </p>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Prevention and awareness education for communities in Ethiopia
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Explore short 2–5 minute lessons, practical &ldquo;What would you
          do?&rdquo; scenarios, daily challenges, and reviewed guidance in
          English, Amharic (አማርኛ), and Afaan Oromo.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/learn"
            className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Start learning
          </Link>
          <Link
            href="/practice"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Try a scenario
          </Link>
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="space-y-3">
        <h2 id="featured-heading" className="text-lg font-semibold text-slate-900">
          Featured micro-lesson
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <LessonCard
            slug="recognising-everyday-boundaries"
            title="Recognising everyday boundaries and respect"
            durationLabel="3 min lesson"
            summary="Understand respectful communication, consent basics, and early warning signs in everyday settings."
          />
          <article className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                Daily challenge
              </span>
              <span className="font-medium text-slate-600">Aggregate count</span>
            </div>
            <h3 className="text-base font-semibold text-slate-900">
              Today&apos;s prevention action
            </h3>
            <p className="text-sm text-slate-600">
              Complete today&apos;s practical challenge and view community-wide
              completion counts (loaded from <code>GET /api/v1/home</code>).
            </p>
            <div className="pt-2">
              <Link
                href="/challenges"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                View daily challenge
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
