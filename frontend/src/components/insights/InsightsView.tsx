"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchInsightsSnapshot } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { ALL_STATISTICS } from "@/lib/mock-data";
import type { InsightsSnapshot, StatId } from "@/lib/types";

type StatFilter = "all" | "confirmed" | "prevalence" | "access";

const PREVALENCE_IDS: StatId[] = ["A", "B", "C", "F"];
const ACCESS_IDS: StatId[] = ["D", "E", "G", "H"];

const ACCENT_STYLES = [
  "bg-[var(--sh-lavender-bg)] text-[var(--sh-lavender-text)]",
  "bg-[var(--sh-blue-bg)] text-[var(--sh-blue-text)]",
  "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]",
  "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]",
];

export function InsightsView() {
  const { language, t } = useLanguage();
  const [snapshot, setSnapshot] = useState<InsightsSnapshot>({
    isDemoData: true,
    statistics: ALL_STATISTICS,
    platformTotals: {
      lessonsCompleted: 915,
      scenariosCompleted: 612,
      challengesCompleted: 148,
      approvedReflections: 3,
      normsPulseResponses: 0,
      anonymousLearnersCount: 0,
    },
    normsThresholdHidden: true,
  });
  const [filter, setFilter] = useState<StatFilter>("all");

  useEffect(() => {
    let cancelled = false;
    fetchInsightsSnapshot(language).then((res) => {
      if (!cancelled) {
        setSnapshot(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const filteredStats = snapshot.statistics.filter((stat) => {
    if (filter === "confirmed") {
      return stat.confirmed;
    }
    if (filter === "prevalence") {
      return PREVALENCE_IDS.includes(stat.id);
    }
    if (filter === "access") {
      return ACCESS_IDS.includes(stat.id);
    }
    return true;
  });

  const filters: Array<{ id: StatFilter; label: string }> = [
    { id: "all", label: t.insightsPage.filterAll },
    { id: "confirmed", label: t.insightsPage.filterConfirmed },
    { id: "prevalence", label: t.insightsPage.filterPrevalence },
    { id: "access", label: t.insightsPage.filterAccess },
  ];

  return (
    <div className="space-y-12">
      {/* Key Visual Comparisons */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[var(--sh-heading)] sm:text-2xl">
            {t.insightsPage.comparisonHeading}
          </h2>
          <p className="text-sm text-[var(--sh-body)]">
            {t.insightsPage.comparisonSubtitle}
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Card 1: Soft Blush - Rural vs Urban */}
          <article className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] p-6 text-[var(--sh-blush-text)]">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-white/60 px-2.5 py-0.5 font-bold text-[var(--sh-blush-text)] dark:bg-black/20">
                F · {t.insightsPage.confirmedBadge}
              </span>
              <span className="font-semibold">2016 data</span>
            </div>
            <h3 className="text-lg font-bold">
              Refusing wife-beating: Rural vs urban women
            </h3>
            <div className="space-y-3 text-xs font-semibold">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Rural women</span>
                  <span>24.5%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full rounded-full bg-[var(--sh-primary)]"
                    style={{ width: "24.5%" }}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Urban women</span>
                  <span>54.2%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full rounded-full bg-[var(--sh-primary)]"
                    style={{ width: "54.2%" }}
                  />
                </div>
              </div>
            </div>
            <p className="text-xs opacity-90">
              Source: Gurmu and Endale, BMC International Health and Human Rights (2017)
            </p>
          </article>

          {/* Card 2: Lavender - Attitude Shift Over Time */}
          <article className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] p-6 text-[var(--sh-lavender-text)]">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-white/60 px-2.5 py-0.5 font-bold text-[var(--sh-lavender-text)] dark:bg-black/20">
                C · {t.insightsPage.confirmedBadge}
              </span>
              <span className="font-semibold">2024–25 vs 2016</span>
            </div>
            <h3 className="text-lg font-bold">
              Women believing wife-beating is justified for ≥1 reason
            </h3>
            <div className="space-y-3 text-xs font-semibold">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>2016 (needs checking in full report)</span>
                  <span>63%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full rounded-full bg-[var(--sh-primary)] opacity-60"
                    style={{ width: "63%" }}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>2024–25 (Confirmed)</span>
                  <span>55%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full rounded-full bg-[var(--sh-primary)]"
                    style={{ width: "55%" }}
                  />
                </div>
              </div>
            </div>
            <p className="text-xs opacity-90">
              Source: Ethiopia DHS 2024-25 summary report
            </p>
          </article>

          {/* Card 3: Trust Blue - Help-Seeking & Mobile Internet Gap */}
          <article className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-blue-bg)] p-6 text-[var(--sh-blue-text)]">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-white/60 px-2.5 py-0.5 font-bold text-[var(--sh-blue-text)] dark:bg-black/20">
                E &amp; H
              </span>
              <span className="font-semibold">Help-seeking &amp; digital access</span>
            </div>
            <h3 className="text-lg font-bold">
              Why low-barrier, offline-friendly formats matter
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/60 p-3.5 dark:bg-black/20">
                <p className="text-2xl font-extrabold">19.75%</p>
                <p className="mt-1 text-xs font-medium">
                  About 1 in 5 women who experienced partner violence in 2016 sought help (PLoS ONE 2023, Confirmed).
                </p>
              </div>
              <div className="rounded-2xl bg-white/60 p-3.5 dark:bg-black/20">
                <p className="text-2xl font-extrabold">36%</p>
                <p className="mt-1 text-xs font-medium">
                  Gender gap in mobile internet use in Ethiopia (GSMA 2026 — check in full report).
                </p>
              </div>
            </div>
          </article>

          {/* Card 4: Sage - Platform Learning Snapshot & Norms Pulse Privacy Rule */}
          <article className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] p-6 text-[var(--sh-sage-text)]">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-white/60 px-2.5 py-0.5 font-bold text-[var(--sh-sage-text)] dark:bg-black/20">
                {t.demoDataLabel}
              </span>
              <span className="font-semibold">
                {t.insightsPage.platformHeading}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-white/60 p-3 dark:bg-black/20">
                <p className="text-2xl font-extrabold">
                  {snapshot.platformTotals.lessonsCompleted}
                </p>
                <p className="text-[11px] font-semibold">Lessons</p>
              </div>
              <div className="rounded-xl bg-white/60 p-3 dark:bg-black/20">
                <p className="text-2xl font-extrabold">
                  {snapshot.platformTotals.scenariosCompleted}
                </p>
                <p className="text-[11px] font-semibold">Scenarios</p>
              </div>
              <div className="rounded-xl bg-white/60 p-3 dark:bg-black/20">
                <p className="text-2xl font-extrabold">
                  {snapshot.platformTotals.challengesCompleted}
                </p>
                <p className="text-[11px] font-semibold">Challenges</p>
              </div>
              <div className="rounded-xl bg-white/60 p-3 dark:bg-black/20">
                <p className="text-2xl font-extrabold">
                  {snapshot.platformTotals.anonymousLearnersCount}
                </p>
                <p className="text-[11px] font-semibold">Anon passes</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed opacity-90">
              {t.insightsPage.normsHiddenNote}
            </p>
          </article>
        </div>
      </section>

      {/* Complete Ethiopian Evidence Register (A–H) */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-[var(--sh-heading)] sm:text-2xl">
            {t.insightsPage.researchHeading}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--sh-body)]">
            {t.insightsPage.researchSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                  active
                    ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                    : "border border-[var(--sh-border)] bg-[var(--sh-card)] text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredStats.map((stat, idx) => {
            const tint = ACCENT_STYLES[idx % ACCENT_STYLES.length];
            return (
              <article
                key={stat.id}
                className={`flex flex-col justify-between space-y-4 rounded-[24px] border border-[var(--sh-border)] p-6 shadow-xs ${tint}`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-white/70 px-2.5 py-0.5 font-bold dark:bg-black/25">
                      {stat.id}
                    </span>
                    <span className="rounded-full bg-white/70 px-2.5 py-0.5 font-semibold dark:bg-black/25">
                      {stat.confirmed
                        ? t.insightsPage.confirmedBadge
                        : t.insightsPage.verifyNoteBadge}
                    </span>
                  </div>

                  <p className="text-3xl font-extrabold tracking-tight">
                    {stat.figure}
                  </p>
                  <p className="text-sm font-medium leading-relaxed">
                    {stat.statement}
                  </p>
                </div>

                <div className="space-y-1 border-t border-black/10 pt-3 text-xs opacity-90 dark:border-white/15">
                  <p>
                    <span className="font-semibold">{t.statLabels.year}:</span>{" "}
                    {stat.year}
                  </p>
                  <p>
                    <span className="font-semibold">{t.statLabels.group}:</span>{" "}
                    {stat.group}
                  </p>
                  <p>
                    <span className="font-semibold">{t.statLabels.source}:</span>{" "}
                    {stat.source}
                  </p>
                  {stat.note ? (
                    <p className="pt-0.5 font-semibold">{stat.note}</p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Action CTA Footer */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-xs">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-[var(--sh-heading)]">
            {t.home.startLessonCta}
          </h2>
          <p className="text-sm text-[var(--sh-body)]">
            Explore the 3-minute lessons, Norms Pulse check, and Myth or Fact deck.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/learn"
            className="rounded-full bg-[var(--sh-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)]"
          >
            {t.nav.learn} →
          </Link>
          <Link
            href="/norms-pulse"
            className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
          >
            {t.nav.normsPulse} →
          </Link>
        </div>
      </section>
    </div>
  );
}
