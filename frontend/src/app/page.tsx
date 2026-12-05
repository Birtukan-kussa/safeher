"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchHomeData, getLocalProgress } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockHomeData } from "@/lib/mock-data";
import type { HomeData } from "@/lib/types";

export default function HomePage() {
  const { language, t } = useLanguage();
  const [homeData, setHomeData] = useState<HomeData>(() =>
    getMockHomeData("en")
  );
  const [hasResumeHistory, setHasResumeHistory] = useState(false);
  const [isFeaturedLessonDone, setIsFeaturedLessonDone] = useState(false);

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
    impactSnapshot,
  } = homeData;

  return (
    <div className="space-y-6">
      {/* Hero section */}
      <section className="space-y-4 rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 p-6 text-white shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-100">
          {t.home.heroEyebrow}
        </p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          {t.home.heroTitle}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-teal-50 sm:text-base">
          {t.home.heroSubtitle}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href={`/learn/${encodeURIComponent(featuredLesson.slug)}`}
            className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-teal-900 shadow-xs transition-colors hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.home.startLessonCta}
          </Link>
          <Link
            href={`/practice/${encodeURIComponent(featuredScenario.id)}`}
            className="inline-flex items-center rounded-xl border border-teal-200/60 bg-teal-800/40 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.home.browsePracticeCta}
          </Link>
        </div>
      </section>

      {/* Core cards grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Continue Learning card */}
        <article className="flex flex-col justify-between space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-wide text-teal-800">
                {t.home.continueLearningTitle}
              </span>
              <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-medium text-stone-700">
                {featuredLesson.durationMinutes} {t.minutesUnit}
              </span>
            </div>
            <p className="text-xs font-medium text-stone-500">
              {hasResumeHistory
                ? t.home.continueLearningResume
                : t.home.continueLearningStart}
            </p>
            <h2 className="text-lg font-bold text-stone-900">
              {featuredLesson.title}
            </h2>
            <p className="text-sm leading-relaxed text-stone-600">
              {featuredLesson.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <Link
              href={`/learn/${encodeURIComponent(featuredLesson.slug)}`}
              className="inline-flex items-center rounded-xl bg-teal-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            >
              {t.learn.openLesson}
            </Link>
            {isFeaturedLessonDone ? (
              <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900">
                ✓ {t.home.completedBadge}
              </span>
            ) : null}
          </div>
        </article>

        {/* Daily Challenge card */}
        <article className="flex flex-col justify-between space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-wide text-teal-800">
                {t.home.dailyChallengeTitle}
              </span>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-950">
                {dailyChallenge.completionCount} {t.challenges.completionsLabel}
              </span>
            </div>
            <h2 className="text-lg font-bold text-stone-900">
              {dailyChallenge.title}
            </h2>
            <p className="text-sm leading-relaxed text-stone-600">
              {dailyChallenge.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <Link
              href="/challenges"
              className="inline-flex items-center rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            >
              {t.home.dailyChallengeAction}
            </Link>
            {dailyChallenge.completedBySession ? (
              <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900">
                ✓ {t.home.completedBadge}
              </span>
            ) : null}
          </div>
        </article>
      </div>

      {/* Featured Scenario card */}
      <article className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wide text-teal-800">
              {t.home.featuredScenarioTitle}
            </span>
            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-medium text-stone-700">
              {featuredScenario.setting} • {featuredScenario.durationMinutes}{" "}
              {t.minutesUnit}
            </span>
          </div>
          <h2 className="text-lg font-bold text-stone-900">
            {featuredScenario.title}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-stone-600">
            {featuredScenario.summary}
          </p>
        </div>

        <Link
          href={`/practice/${encodeURIComponent(featuredScenario.id)}`}
          className="shrink-0 self-start rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:self-center"
        >
          {t.home.featuredScenarioAction}
        </Link>
      </article>

      {/* Impact Snapshot (Demo data) */}
      <section
        aria-labelledby="impact-snapshot-heading"
        className="space-y-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="impact-snapshot-heading"
            className="text-base font-semibold text-stone-900"
          >
            {t.home.impactTitle}
          </h2>
          <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-950">
            {t.demoDataLabel}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-stone-50 p-3">
            <p className="text-xl font-bold text-stone-900 sm:text-2xl">
              {impactSnapshot.learnersReached}
            </p>
            <p className="text-xs text-stone-600">{t.home.impactLearners}</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-3">
            <p className="text-xl font-bold text-stone-900 sm:text-2xl">
              {impactSnapshot.lessonsCompleted}
            </p>
            <p className="text-xs text-stone-600">{t.home.impactLessons}</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-3">
            <p className="text-xl font-bold text-stone-900 sm:text-2xl">
              {impactSnapshot.challengesCompleted}
            </p>
            <p className="text-xs text-stone-600">{t.home.impactChallenges}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
