"use client";

import { useLanguage } from "@/lib/i18n";

export function SafetyBanner() {
  const { t } = useLanguage();

  return (
    <aside
      aria-label="Platform scope notice"
      className="border-b border-amber-200/80 bg-amber-50/90 px-4 py-2 text-xs text-amber-950"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2">
        <p className="leading-relaxed">{t.safetyNotice}</p>
      </div>
    </aside>
  );
}
