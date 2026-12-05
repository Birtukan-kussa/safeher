"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchScenarios } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockScenarios } from "@/lib/mock-data";
import type { Scenario } from "@/lib/types";

export default function PracticePage() {
  const { language, t } = useLanguage();
  const [scenarios, setScenarios] = useState<Scenario[]>(() =>
    getMockScenarios()
  );

  useEffect(() => {
    let cancelled = false;
    fetchScenarios(language).then((res) => {
      if (!cancelled) {
        setScenarios(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.practice.title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.practice.subtitle}
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/myth-or-fact"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] px-4 py-2 text-xs font-semibold text-[var(--sh-lavender-text)] transition-colors hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          <span>{t.nav.mythOrFact}</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link
          href="/norms-pulse"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-blue-bg)] px-4 py-2 text-xs font-semibold text-[var(--sh-blue-text)] transition-colors hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          <span>{t.nav.normsPulse}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((scenario) => (
          <article
            key={scenario.id}
            className="flex flex-col justify-between space-y-4 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs"
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  {scenario.code ? (
                    <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-2.5 py-0.5 font-bold text-[var(--sh-heading)]">
                      {scenario.code}
                    </span>
                  ) : null}
                  <span className="rounded-full bg-[var(--sh-blue-bg)] px-2.5 py-0.5 font-medium text-[var(--sh-blue-text)]">
                    {scenario.setting}
                  </span>
                </div>
                <span className="font-medium text-[var(--sh-body)]">
                  {scenario.durationMinutes} {t.minutesUnit}
                </span>
              </div>

              <h2 className="text-lg font-bold text-[var(--sh-heading)]">
                {scenario.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--sh-body)]">
                {scenario.summary}
              </p>

              {scenario.contentWarning ? (
                <p className="text-xs font-medium text-[var(--sh-blush-text)]">
                  • {t.practice.warningTitle}
                </p>
              ) : null}
            </div>

            <div>
              <Link
                href={`/practice/${encodeURIComponent(scenario.id)}`}
                className="inline-flex items-center rounded-full bg-[var(--sh-primary)] px-4 py-2 text-sm font-medium text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.practice.openScenario}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
