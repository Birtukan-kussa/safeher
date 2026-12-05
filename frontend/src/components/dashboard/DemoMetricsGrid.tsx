"use client";

import { useEffect, useState } from "react";
import { fetchAdminOverview } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type { AdminOverview } from "@/lib/types";

export function DemoMetricsGrid() {
  const { t } = useLanguage();
  const [overview, setOverview] = useState<AdminOverview | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAdminOverview().then((res) => {
      if (!cancelled) {
        setOverview(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const cards = [
    {
      label: "Lessons completed",
      value: overview ? String(overview.metrics.lessonsCompleted) : "—",
      note: "Aggregate count from GET /api/v1/admin/overview",
    },
    {
      label: "Scenarios completed",
      value: overview ? String(overview.metrics.scenariosCompleted) : "—",
      note: "Fictional scenario practice sessions",
    },
    {
      label: "Daily challenges completed",
      value: overview ? String(overview.metrics.dailyChallengesCompleted) : "—",
      note: "No individual learner tracking",
    },
    {
      label: "Moderation queue (PENDING_REVIEW)",
      value: overview ? String(overview.metrics.pendingCommunityPosts) : "—",
      note: "Community posts awaiting moderator review",
    },
  ];

  return (
    <section aria-label="Admin overview metrics" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-stone-900">
          Platform overview
        </h2>
        <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-950">
          {t.demoDataLabel}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((metric) => (
          <article
            key={metric.label}
            className="space-y-1 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs"
          >
            <p className="text-xs font-medium text-stone-600">{metric.label}</p>
            <p className="text-2xl font-bold text-stone-900">{metric.value}</p>
            <p className="text-xs text-stone-500">{metric.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
