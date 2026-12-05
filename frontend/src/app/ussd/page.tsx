"use client";

import { UssdSimulator } from "@/components/safety/UssdSimulator";
import { useLanguage } from "@/lib/i18n";

export default function UssdSimulationPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <span className="inline-block rounded-full bg-[var(--sh-lavender-bg)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--sh-lavender-text)]">
          {t.ussd.badge}
        </span>
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.ussd.title}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.ussd.subtitle}
        </p>
      </header>

      <UssdSimulator />
    </div>
  );
}
