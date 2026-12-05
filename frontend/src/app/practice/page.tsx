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
    getMockScenarios("en")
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
        <h1 className="text-2xl font-bold text-stone-900">
          {t.practice.title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-stone-600">
          {t.practice.subtitle}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {scenarios.map((scenario) => (
          <article
            key={scenario.id}
            className="flex flex-col justify-between space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-medium text-teal-900">
                  {scenario.setting}
                </span>
                <span className="font-medium text-stone-600">
                  {scenario.durationMinutes} {t.minutesUnit}
                </span>
              </div>

              <h2 className="text-lg font-bold text-stone-900">
                {scenario.title}
              </h2>
              <p className="text-sm leading-relaxed text-stone-600">
                {scenario.summary}
              </p>

              {scenario.contentWarning ? (
                <p className="text-xs font-medium text-amber-900">
                  • {t.practice.warningTitle}
                </p>
              ) : null}
            </div>

            <div>
              <Link
                href={`/practice/${encodeURIComponent(scenario.id)}`}
                className="inline-flex items-center rounded-xl bg-teal-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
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
