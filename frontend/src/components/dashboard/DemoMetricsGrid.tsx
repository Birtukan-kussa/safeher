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
      tint: "bg-[var(--sh-lavender-bg)] text-[var(--sh-lavender-text)]",
    },
    {
      label: "Scenarios completed",
      value: overview ? String(overview.metrics.scenariosCompleted) : "—",
      note: "Fictional scenario practice sessions",
      tint: "bg-[var(--sh-blue-bg)] text-[var(--sh-blue-text)]",
    },
    {
      label: "Daily challenges completed",
      value: overview ? String(overview.metrics.dailyChallengesCompleted) : "—",
      note: "No individual learner tracking",
      tint: "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]",
    },
    {
      label: "Moderation queue (PENDING_REVIEW)",
      value: overview ? String(overview.metrics.pendingCommunityPosts) : "—",
      note: "Community posts awaiting moderator review",
      tint: "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]",
    },
  ];

  return (
    <section aria-label="Admin overview metrics" className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-[var(--sh-heading)]">
          Platform overview
        </h2>
        <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-lavender-text)]">
          {t.demoDataLabel}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((metric) => (
          <article
            key={metric.label}
            className={`space-y-1.5 rounded-2xl border border-[var(--sh-border)] p-5 shadow-xs ${metric.tint}`}
          >
            <p className="text-xs font-semibold opacity-90">{metric.label}</p>
            <p className="text-3xl font-bold">{metric.value}</p>
            <p className="text-xs opacity-80">{metric.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
