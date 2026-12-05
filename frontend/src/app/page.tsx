"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  completeChallenge,
  fetchHomeData,
  getLocalProgress,
} from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockHomeData } from "@/lib/mock-data";
import { useSafety } from "@/lib/safety/SafetyContext";
import type { HomeData } from "@/lib/types";

const STAT_INDEX_STORAGE_KEY = "safeher.stat_idx";
let pageLoadStatIndex: number | null = null;

function subscribeNoop(): () => void {
  return () => {};
}

function getNextReloadStatIndex(total: number): number {
  if (typeof window === "undefined" || total <= 0) {
    return 0;
  }
  if (pageLoadStatIndex !== null) {
    return pageLoadStatIndex % total;
  }
  let next = 0;
  try {
    const raw = window.localStorage.getItem(STAT_INDEX_STORAGE_KEY);
    const parsed = raw !== null ? Number.parseInt(raw, 10) : -1;
    next = Number.isFinite(parsed) && parsed >= 0 ? (parsed + 1) % total : 0;
    window.localStorage.setItem(STAT_INDEX_STORAGE_KEY, String(next));
  } catch {
    next = 0;
  }
  pageLoadStatIndex = next;
  return next;
}

function QuickNavIcon({
  kind,
}: {
  kind: "ask" | "community" | "support" | "partner";
}) {
  const cls = "h-5 w-5";
  switch (kind) {
    case "ask":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8m-8 4h5m-9 6 2.3-3.4A8 8 0 1 1 20 12a8 8 0 0 1-11.7 7.1L4 20Z" />
        </svg>
      );
    case "community":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 14a4 4 0 0 1 4 4v1H4v-1a4 4 0 0 1 4-4m8-6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      );
    case "support":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20s7-4.4 7-10a4.5 4.5 0 0 0-7-3.7A4.5 4.5 0 0 0 5 10c0 5.6 7 10 7 10Z" />
        </svg>
      );
    case "partner":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 11l3-3a3 3 0 0 1 4.2 0L17 11m-9 5l2.5 2.5a2.5 2.5 0 0 0 3.5 0L18 14.5M4 13l3-3m13 3-3-3" />
        </svg>
      );
  }
}

export default function HomePage() {
  const { language, t } = useLanguage();
  const { camouflage } = useSafety();
  const [homeData, setHomeData] = useState<HomeData>(() =>
    getMockHomeData("en")
  );
  const [hasResumeHistory, setHasResumeHistory] = useState(false);
  const [isFeaturedLessonDone, setIsFeaturedLessonDone] = useState(false);
  const [videoNotesOpen, setVideoNotesOpen] = useState(false);
  const [completingChallenge, setCompletingChallenge] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const statIndex = useSyncExternalStore(
    subscribeNoop,
    () => getNextReloadStatIndex(t.ethiopiaStats.length),
    () => 0
  );
  const activeStat = t.ethiopiaStats[statIndex] ?? t.ethiopiaStats[0];

  useEffect(() => {
    let cancelled = false;
    fetchHomeData(language).then((res) => {
      if (cancelled) {
        return;
      }
      const progress = getLocalProgress();
      setHomeData(res.data);
      setHasResumeHistory(Boolean(progress.lastLessonSlug));
      setIsFeaturedLessonDone(
        progress.completedLessonIds.includes(res.data.featuredLesson.id)
      );
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const {
    featuredLesson,
    dailyChallenge,
    featuredScenario,
    featuredVideo,
    impactSnapshot,
  } = homeData;

  const handleQuickCompleteChallenge = async () => {
    if (dailyChallenge.completedBySession || completingChallenge) {
      return;
    }
    setCompletingChallenge(true);
    try {
      const result = await completeChallenge(dailyChallenge.id, language);
      setHomeData((prev) => ({
        ...prev,
        dailyChallenge: {
          ...prev.dailyChallenge,
          completionCount: result.data.completionCount,
          completedBySession: result.data.completed,
        },
        impactSnapshot: {
          ...prev.impactSnapshot,
          challengesCompleted: result.data.completionCount,
        },
      }));
    } finally {
      setCompletingChallenge(false);
    }
  };

  const quickNavLinks = [
    {
      href: "/assistant",
      kind: "ask" as const,
      title: t.home.quickNav.askTitle,
      description: t.home.quickNav.askDesc,
      iconBg: "bg-[var(--sh-lavender-bg)]",
      iconText: "text-[var(--sh-lavender-text)]",
    },
    {
      href: "/community",
      kind: "community" as const,
      title: t.home.quickNav.communityTitle,
      description: t.home.quickNav.communityDesc,
      iconBg: "bg-[var(--sh-sage-bg)]",
      iconText: "text-[var(--sh-sage-text)]",
    },
    {
      href: "/directory",
      kind: "support" as const,
      title: t.home.quickNav.supportTitle,
      description: t.home.quickNav.supportDesc,
      iconBg: "bg-[var(--sh-blue-bg)]",
      iconText: "text-[var(--sh-blue-text)]",
    },
    {
      href: "/partners",
      kind: "partner" as const,
      title: t.home.quickNav.partnerTitle,
      description: t.home.quickNav.partnerDesc,
      iconBg: "bg-[var(--sh-blush-bg)]",
      iconText: "text-[var(--sh-blush-text)]",
    },
  ];

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* 1. Opening Real Ethiopian Statistic + Warm Hero */}
      <section className="relative space-y-8 pt-2 sm:pt-4">
        <div
          aria-hidden="true"
          className="animate-pulse-halo pointer-events-none absolute -left-16 -top-8 h-72 w-72 rounded-full bg-[var(--sh-lavender-bg)] opacity-75 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-pulse-halo pointer-events-none absolute right-0 top-6 h-72 w-72 rounded-full bg-[var(--sh-blush-bg)] opacity-65 blur-3xl"
        />

        {/* Real Ethiopian statistic opening (rotates on each reload) */}
        {!camouflage && activeStat ? (
          <div
            key={statIndex}
            className="animate-fade-up relative flex flex-col gap-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)]/90 px-5 py-4 shadow-xs sm:flex-row sm:items-center sm:gap-5"
          >
            <span className="shrink-0 text-3xl font-extrabold tracking-tight text-[var(--sh-primary)] sm:text-4xl">
              {activeStat.figure}
            </span>
            <div className="space-y-1">
              <p className="text-sm font-medium leading-relaxed text-[var(--sh-heading)]">
                {activeStat.statement}
              </p>
              <p className="text-xs text-[var(--sh-body)]">
                <span className="font-semibold">{t.statLabels.year}:</span>{" "}
                {activeStat.year} ·{" "}
                <span className="font-semibold">{t.statLabels.group}:</span>{" "}
                {activeStat.group} ·{" "}
                <span className="font-semibold">{t.statLabels.source}:</span>{" "}
                {activeStat.source}
              </p>
              {activeStat.note ? (
                <p className="text-xs text-[var(--sh-body)]">
                  {activeStat.note}
                </p>
              ) : null}
              <Link
                href="/insights"
                className="inline-block pt-1 text-xs font-semibold text-[var(--sh-primary)] hover:underline"
              >
                {t.nav.insights} →
              </Link>
            </div>
          </div>
        ) : null}

        <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-6">
            <h1 className="animate-fade-up text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--sh-heading)] sm:text-5xl lg:text-[3.4rem]">
              {camouflage ? t.safety.camouflageBrand : t.home.heroTitle}
            </h1>

            <p className="animate-fade-up-delay-1 max-w-xl text-base leading-relaxed text-[var(--sh-body)] sm:text-lg">
              {t.home.heroSubtitle}
            </p>

            <div className="animate-fade-up-delay-2 flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center">
              <Link
                href={`/learn/${encodeURIComponent(featuredLesson.slug)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--sh-primary)] px-7 py-3.5 text-sm font-semibold text-[var(--sh-button-text)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                <span>{t.home.startLessonCta}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href={`/practice/${encodeURIComponent(featuredScenario.id)}`}
                className="inline-flex items-center justify-center rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-6 py-3.5 text-sm font-semibold text-[var(--sh-heading)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.home.browsePracticeCta}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--sh-body)]">
              <span>{t.home.noSignupNote}</span>
              <Link
                href="/myth-or-fact"
                className="font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.nav.mythOrFact} →
              </Link>
              <Link
                href="/norms-pulse"
                className="font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.nav.normsPulse} →
              </Link>
              <Link
                href="/insights"
                className="font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.nav.insights} →
              </Link>
              <Link
                href="/pass"
                className="font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.nav.anonymousPass} →
              </Link>
              <Link
                href="/ussd"
                className="font-semibold text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.nav.ussd} →
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-[32px] border border-[var(--sh-border)] shadow-md">
              <Image
                src="/images/hero-community.jpg"
                alt="Young people and supportive peers learning together in a calm courtyard"
                width={1200}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="animate-float-slow mt-3 inline-flex items-center gap-2.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)]/95 px-4 py-2 text-xs font-semibold text-[var(--sh-heading)] shadow-sm sm:absolute sm:-bottom-4 sm:left-6 sm:mt-0">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[var(--sh-sage-text)]"
              />
              <span>
                {dailyChallenge.completionCount} {t.home.dailyChallengeCompletedBy}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Continue Learning + Daily Challenge */}
      <section
        aria-label="Continue learning and daily challenge"
        className="grid items-stretch gap-6 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-xs sm:p-8 lg:col-span-7">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[var(--sh-body)]">
              {hasResumeHistory
                ? t.home.continueLearningResume
                : t.home.continueLearningStart}{" "}
              · {featuredLesson.durationMinutes} {t.minutesUnit}
            </p>
            <h2 className="text-2xl font-bold leading-snug text-[var(--sh-heading)]">
              {featuredLesson.title}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
              {featuredLesson.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link
              href={`/learn/${encodeURIComponent(featuredLesson.slug)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--sh-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-button-text)] transition-all hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              <span>{t.learn.openLesson}</span>
              <span aria-hidden="true">→</span>
            </Link>

            {isFeaturedLessonDone ? (
              <span className="rounded-full bg-[var(--sh-sage-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-sage-text)]">
                ✓ {t.home.completedBadge}
              </span>
            ) : (
              <Link
                href="/learn"
                className="text-sm font-medium text-[var(--sh-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.learn.allTopics} →
              </Link>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[var(--sh-sage-text)]">
              {t.home.dailyChallengeTitle} · {dailyChallenge.durationMinutes}{" "}
              {t.minutesUnit}
            </p>
            <h2 className="text-xl font-bold leading-snug text-[var(--sh-sage-text)]">
              {dailyChallenge.title}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--sh-sage-text)] opacity-90">
              {dailyChallenge.description}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <div className="flex -space-x-1.5" aria-hidden="true">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--sh-card)] bg-[var(--sh-lavender-bg)] text-[11px] font-bold text-[var(--sh-lavender-text)]">
                  S
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--sh-card)] bg-[var(--sh-blush-bg)] text-[11px] font-bold text-[var(--sh-blush-text)]">
                  A
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--sh-card)] bg-[var(--sh-blue-bg)] text-[11px] font-bold text-[var(--sh-blue-text)]">
                  H
                </span>
              </div>
              <span aria-live="polite" className="text-xs font-semibold text-[var(--sh-sage-text)]">
                {dailyChallenge.completionCount} {t.home.dailyChallengeCompletedBy}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={completingChallenge || dailyChallenge.completedBySession}
              onClick={handleQuickCompleteChallenge}
              className="inline-flex items-center justify-center rounded-full bg-[var(--sh-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {dailyChallenge.completedBySession
                ? `✓ ${t.home.completedBadge}`
                : t.challenges.completeButton}
            </button>
            <Link
              href="/challenges"
              className="rounded-full bg-[var(--sh-card)] px-4 py-2.5 text-xs font-semibold text-[var(--sh-heading)] transition-colors hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.home.dailyChallengeAction} →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Real-Life Scenario Split */}
      <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="overflow-hidden rounded-[28px] border border-[var(--sh-border)] shadow-sm lg:col-span-6">
          <Image
            src="/images/scenario-dialogue.jpg"
            alt="University students having a supportive conversation at a campus study table"
            width={1200}
            height={800}
            className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>

        <div className="space-y-4 lg:col-span-6">
          <p className="text-xs font-medium text-[var(--sh-body)]">
            {featuredScenario.setting} · {featuredScenario.durationMinutes}{" "}
            {t.minutesUnit}
          </p>

          <h2 className="text-2xl font-bold leading-snug text-[var(--sh-heading)] sm:text-3xl">
            {featuredScenario.title}
          </h2>

          <blockquote className="border-l-4 border-[var(--sh-primary)] pl-4 text-base leading-relaxed text-[var(--sh-body)]">
            {featuredScenario.summary}
          </blockquote>

          <div className="pt-2">
            <Link
              href={`/practice/${encodeURIComponent(featuredScenario.id)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--sh-primary)] px-6 py-3 text-sm font-semibold text-[var(--sh-button-text)] transition-all hover:-translate-y-0.5 hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              <span>{t.home.featuredScenarioAction}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Educational Video Split */}
      <section className="grid items-center gap-8 rounded-[32px] border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 lg:col-span-6">
          <p className="text-xs font-medium text-[var(--sh-body)]">
            {featuredVideo.durationMinutes} {t.minutesUnit} ·{" "}
            {featuredVideo.captionsLabel}
          </p>

          <h2 className="text-2xl font-bold leading-snug text-[var(--sh-heading)] sm:text-3xl">
            {featuredVideo.title}
          </h2>

          <p className="text-base leading-relaxed text-[var(--sh-body)]">
            {featuredVideo.summary}
          </p>

          {videoNotesOpen ? (
            <div
              role="status"
              className="animate-fade-up rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-4 text-sm leading-relaxed text-[var(--sh-heading)] shadow-xs"
            >
              <strong className="font-semibold">
                {t.home.featuredVideoTakeawayLabel}:
              </strong>{" "}
              {featuredVideo.keyTakeaway}
            </div>
          ) : null}

          <div className="pt-1">
            <button
              type="button"
              aria-expanded={videoNotesOpen}
              onClick={() => setVideoNotesOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-heading)] shadow-xs transition-all hover:bg-[var(--sh-card-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              <span>
                {videoNotesOpen
                  ? t.home.featuredVideoHideCta
                  : t.home.featuredVideoWatchCta}
              </span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <button
            type="button"
            aria-expanded={videoNotesOpen}
            onClick={() => setVideoNotesOpen((prev) => !prev)}
            className="group relative block w-full overflow-hidden rounded-[26px] border border-[var(--sh-border)] text-left shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            <Image
              src="/images/video-poster.jpg"
              alt="Two friends walking and talking warmly on a tree-lined campus path"
              width={1200}
              height={675}
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/25">
              <span
                aria-hidden="true"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--sh-primary)] text-[var(--sh-button-text)] shadow-lg ring-4 ring-white/90 transition-transform duration-200 group-hover:scale-110"
              >
                <svg className="ml-1 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                </svg>
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 5. Community Impact (Sample Data) */}
      <section aria-labelledby="community-impact-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="community-impact-heading"
            className="text-xl font-bold text-[var(--sh-heading)] sm:text-2xl"
          >
            {t.home.impactTitle}
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-[var(--sh-body)]">
              ({t.home.sampleDataLabel})
            </span>
            <Link
              href="/insights"
              className="text-xs font-semibold text-[var(--sh-primary)] hover:underline"
            >
              {t.nav.insights} →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[24px] bg-[var(--sh-lavender-bg)] p-6 text-[var(--sh-lavender-text)]">
            <p className="text-4xl font-extrabold tracking-tight">
              {impactSnapshot.learnersReached}+
            </p>
            <p className="mt-1.5 text-sm font-semibold">
              {t.home.impactLearners}
            </p>
          </div>
          <div className="rounded-[24px] bg-[var(--sh-sage-bg)] p-6 text-[var(--sh-sage-text)]">
            <p className="text-4xl font-extrabold tracking-tight">
              {impactSnapshot.lessonsCompleted}+
            </p>
            <p className="mt-1.5 text-sm font-semibold">
              {t.home.impactLessons}
            </p>
          </div>
          <div className="rounded-[24px] bg-[var(--sh-blue-bg)] p-6 text-[var(--sh-blue-text)]">
            <p className="text-4xl font-extrabold tracking-tight">
              {impactSnapshot.challengesCompleted}+
            </p>
            <p className="mt-1.5 text-sm font-semibold">
              {t.home.impactChallenges}
            </p>
          </div>
        </div>
      </section>

      {/* 6. Quick Answers & Other Places to Go */}
      <section className="grid gap-10 border-t border-[var(--sh-border)] pt-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 lg:col-span-6">
          <h2 className="text-xl font-bold text-[var(--sh-heading)]">
            {t.home.faqHeading}
          </h2>
          <div className="divide-y divide-[var(--sh-border)] border-y border-[var(--sh-border)]">
            {t.home.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.q} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
                  >
                    <span>{faq.q}</span>
                    <span
                      aria-hidden="true"
                      className={`shrink-0 text-lg text-[var(--sh-primary)] transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen ? (
                    <p className="animate-fade-up mt-2 pr-6 text-sm leading-relaxed text-[var(--sh-body)]">
                      {faq.a}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <h2 className="text-xl font-bold text-[var(--sh-heading)]">
            {t.home.quickNavHeading}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {quickNavLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-start gap-3.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sh-secondary-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg} ${item.iconText}`}
                >
                  <QuickNavIcon kind={item.kind} />
                </span>
                <div className="min-w-0 space-y-0.5">
                  <h3 className="text-sm font-bold text-[var(--sh-heading)] group-hover:text-[var(--sh-primary)]">
                    {item.title} →
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--sh-body)]">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
