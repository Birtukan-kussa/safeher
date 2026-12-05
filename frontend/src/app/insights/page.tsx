"use client";

import { InsightsView } from "@/components/insights/InsightsView";
import { useLanguage } from "@/lib/i18n";

export default function InsightsPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.insightsPage.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.insightsPage.subtitle}
        </p>
      </header>

      <InsightsView />
    </div>
  );
}
