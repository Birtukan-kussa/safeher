"use client";

import { useLanguage } from "@/lib/i18n";
import type { AdminOverview } from "@/lib/types";

interface DemoMetricsGridProps {
  overview: AdminOverview | null;
}

export function DemoMetricsGrid({ overview }: DemoMetricsGridProps) {
  const { t } = useLanguage();

  const cards = [
    {
      label: "Lessons completed",
      value: overview ? String(overview.metrics.lessonsCompleted) : "—",
      note: "Aggregate completions across learning paths",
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
      <div className="flex flex-wrap items-center justify-between gap-2">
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

      {overview ? (
        <div className="grid gap-4 md:grid-cols-2">
          <article className="space-y-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[var(--sh-heading)]">
                Language usage share
              </h3>
              <span className="text-xs font-medium text-[var(--sh-body)]">
                {t.demoDataLabel}
              </span>
            </div>
            <div className="space-y-2.5">
              {overview.languageBreakdown.map((item) => (
                <div key={item.language} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[var(--sh-heading)]">
                    <span>{item.label}</span>
                    <span>{item.sharePercent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--sh-secondary-bg)]">
                    <div
                      className="h-full rounded-full bg-[var(--sh-primary)]"
                      style={{ width: `${item.sharePercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="space-y-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[var(--sh-heading)]">
                Active partner pipeline ({overview.metrics.activePartnerInquiries})
              </h3>
              <span className="text-xs font-medium text-[var(--sh-body)]">
                {t.demoDataLabel}
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {overview.partnerPipeline.map((bucket) => (
                <div
                  key={bucket.stage}
                  className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-3"
                >
                  <p className="text-2xl font-bold text-[var(--sh-heading)]">
                    {bucket.count}
                  </p>
                  <p className="text-xs text-[var(--sh-body)]">{bucket.stage}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      ) : null}
    </section>
  );
}
