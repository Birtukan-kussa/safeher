interface MetricItem {
  label: string;
  value: string;
  note: string;
}

const DEMO_METRICS: MetricItem[] = [
  {
    label: "Lessons completed",
    value: "Demo data",
    note: "Aggregate count from GET /api/v1/admin/overview",
  },
  {
    label: "Daily challenges completed",
    value: "Demo data",
    note: "No individual learner tracking",
  },
  {
    label: "Moderation queue (PENDING_REVIEW)",
    value: "Demo data",
    note: "Community posts awaiting moderator review",
  },
  {
    label: "Partner enquiries",
    value: "Demo data",
    note: "Universities, NGOs, schools and employers",
  },
];

export function DemoMetricsGrid() {
  return (
    <section aria-label="Admin overview metrics" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-900">
          Platform overview
        </h2>
        <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-950">
          Demo data
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {DEMO_METRICS.map((metric) => (
          <article
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-white p-4 space-y-1"
          >
            <p className="text-xs font-medium text-slate-600">{metric.label}</p>
            <p className="text-xl font-bold text-slate-900">{metric.value}</p>
            <p className="text-xs text-slate-500">{metric.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
