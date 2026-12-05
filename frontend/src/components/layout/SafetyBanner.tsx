import { DEFAULT_LANGUAGE, getDictionary } from "@/lib/i18n";

export function SafetyBanner() {
  const dict = getDictionary(DEFAULT_LANGUAGE);

  return (
    <aside
      aria-label="Platform scope notice"
      className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-950"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2">
        <p>
          <strong className="font-semibold">Scope notice:</strong>{" "}
          {dict.safetyNotice}
        </p>
      </div>
    </aside>
  );
}
