"use client";

import { useLanguage } from "@/lib/i18n";

export function SafetyBanner() {
  const { t } = useLanguage();

  return <p className="font-medium text-[var(--sh-heading)]">{t.safetyNotice}</p>;
}
