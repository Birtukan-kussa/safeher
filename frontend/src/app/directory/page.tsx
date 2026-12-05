"use client";

import { useLanguage } from "@/lib/i18n";

export default function DirectoryPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.pages.directoryTitle}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.pages.directorySubtitle}
        </p>
      </header>

      <section className="space-y-2 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
        <span className="inline-block rounded-full bg-[var(--sh-blue-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-blue-text)]">
          {t.pages.directoryCardTitle}
        </span>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.pages.directoryCardBody}
        </p>
      </section>
    </div>
  );
}
