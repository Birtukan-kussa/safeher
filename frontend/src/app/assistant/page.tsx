"use client";

import { AssistantPanel } from "@/components/assistant/AssistantPanel";
import { useLanguage } from "@/lib/i18n";

export default function AssistantPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.pages.assistantTitle}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.pages.assistantSubtitle}
        </p>
      </header>

      <AssistantPanel />
    </div>
  );
}
