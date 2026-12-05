export default function ChallengesPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Daily Challenges</h1>
        <p className="text-sm text-slate-600">
          Practical prevention actions with aggregate completion counts (
          <code>GET /api/v1/challenges</code>,{" "}
          <code>POST /api/v1/challenges/:id/complete</code>).
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900">
            Today&apos;s challenge
          </h2>
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-900">
            Aggregate count only
          </span>
        </div>
        <p className="text-sm text-slate-700">
          Share one verified prevention resource or practice an active-listening
          check-in with a friend—without asking anyone to disclose personal
          experiences.
        </p>
      </section>
    </div>
  );
}
