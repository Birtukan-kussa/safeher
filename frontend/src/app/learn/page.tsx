import { LessonCard } from "@/components/learning/LessonCard";

export default function LearnPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Learn</h1>
        <p className="text-sm text-slate-600">
          Short 2–5 minute micro-lessons with a reflection question and
          reviewed feedback (<code>GET /api/v1/content/paths</code>).
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <LessonCard
          slug="recognising-everyday-boundaries"
          title="Recognising everyday boundaries and respect"
          durationLabel="3 min"
          summary="Starter lesson placeholder ready to connect to /api/v1/content/lessons/:slug."
        />
        <LessonCard
          slug="safe-bystander-support"
          title="Safe bystander support without escalating harm"
          durationLabel="4 min"
          summary="Practical ways peers and community members can support safety."
        />
      </div>
    </div>
  );
}
