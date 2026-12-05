"use client";

import { DemoMetricsGrid } from "@/components/dashboard/DemoMetricsGrid";
import { useLanguage } from "@/lib/i18n";

export default function AdminPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.pages.adminTitle}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.pages.adminSubtitle}
        </p>
      </header>

      <DemoMetricsGrid />
    </div>
  );
}
