"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { ScenarioCard } from "@/components/scenarios/ScenarioCard";
import { fetchScenarioById } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockScenarioById } from "@/lib/mock-data";
import type { Scenario } from "@/lib/types";

export default function ScenarioDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { language, t } = useLanguage();
  const [scenario, setScenario] = useState<Scenario | null>(() =>
    getMockScenarioById(id, "en")
  );

  useEffect(() => {
    let cancelled = false;
    fetchScenarioById(id, language).then((res) => {
      if (!cancelled) {
        setScenario(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id, language]);

  if (!scenario) {
    return (
      <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6">
        <p className="text-sm text-stone-700">{t.practice.scenarioNotFound}</p>
        <Link
          href="/practice"
          className="inline-flex items-center rounded-xl bg-teal-800 px-4 py-2 text-sm font-medium text-white hover:bg-teal-900"
        >
          {t.practice.backToPractice}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <Link
        href="/practice"
        className="inline-flex items-center text-xs font-semibold text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
      >
        ← {t.practice.backToPractice}
      </Link>

      <ScenarioCard key={`${scenario.id}-${language}`} scenario={scenario} />
    </div>
  );
}
