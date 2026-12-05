export default function DirectoryPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Support Directory</h1>
        <p className="text-sm text-slate-600">
          Verified support information only (P1, <code>GET /api/v1/services</code>
          ). Every entry requires a documented source and{" "}
          <code>last_verified_at</code> date.
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
        <h2 className="text-base font-semibold text-slate-900">
          Verified listings placeholder
        </h2>
        <p className="text-sm text-slate-600">
          No unverified hotlines or facilities are displayed here. Connect this
          page to the verified backend directory endpoint once listings are
          reviewed.
        </p>
      </section>
    </div>
  );
}
