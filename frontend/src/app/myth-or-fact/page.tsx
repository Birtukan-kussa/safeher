"use client";

import Link from "next/link";
import { MythOrFactDeck } from "@/components/learning/MythOrFactDeck";
import { useLanguage } from "@/lib/i18n";

export default function MythOrFactPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/learn"
          className="inline-flex items-center text-xs font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          ← {t.learn.backToLearn}
        </Link>
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.mythOrFact.title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.mythOrFact.subtitle}
        </p>
      </div>

      <MythOrFactDeck />
    </div>
  );
}
