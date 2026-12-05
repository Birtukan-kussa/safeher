export default function PartnersPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">
          Partners &amp; Events
        </h1>
        <p className="text-sm text-slate-600">
          Universities, NGOs, schools and employers can partner with SafeHer for
          community training (P1, <code>GET /api/v1/events</code>,{" "}
          <code>POST /api/v1/partner-inquiries</code>).
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
        <h2 className="text-base font-semibold text-slate-900">
          Organisation partnership enquiry
        </h2>
        <p className="text-sm text-slate-600">
          Validated client-side via <code>partnerInquirySchema</code> in{" "}
          <code>src/lib/validation.ts</code>. Connect the form to{" "}
          <code>POST /api/v1/partner-inquiries</code>.
        </p>
      </section>
    </div>
  );
}
