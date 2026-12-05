"use client";

import Link from "next/link";
import { QuizzesPanel } from "@/components/learning/QuizzesPanel";
import { useLanguage } from "@/lib/i18n";

export default function QuizzesPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-2">
        <Link
          href="/learn"
          className="inline-flex items-center text-xs font-semibold text-[var(--sh-primary)] hover:underline"
        >
          ← {t.learn.backToLearn}
        </Link>
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          Knowledge Checks &amp; Quizzes
        </h1>
        <p className="text-sm text-[var(--sh-body)] sm:text-base">
          Review key concepts from the learning paths and track your completion summary.
        </p>
      </div>

      <QuizzesPanel />
    </div>
  );
}
