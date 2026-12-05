"use client";

import Link from "next/link";
import { NormsPulse } from "@/components/learning/NormsPulse";
import { useLanguage } from "@/lib/i18n";

export default function NormsPulsePage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link
          href="/learn"
          className="inline-flex items-center text-xs font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          ← {t.learn.backToLearn}
        </Link>
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.normsPulse.title}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.normsPulse.subtitle}
        </p>
      </div>

      <NormsPulse />
    </div>
  );
}
