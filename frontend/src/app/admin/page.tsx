import { DemoMetricsGrid } from "@/components/dashboard/DemoMetricsGrid";

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Admin Overview</h1>
        <p className="text-sm text-slate-600">
          Staff and admin dashboard (protected on the server by JWT and role
          checks). All synthetic metrics are labelled <strong>Demo data</strong>.
        </p>
      </header>

      <DemoMetricsGrid />
    </div>
  );
}
