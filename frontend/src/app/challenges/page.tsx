"use client";

import { useEffect, useState } from "react";
import { Award, Users } from "lucide-react";
import {
  completeChallenge,
  fetchChallengeRooms,
  fetchDailyChallenge,
  fetchMyAchievements,
  joinChallengeRoom,
} from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockDailyChallenge } from "@/lib/mock-data";
import type { Challenge } from "@/lib/types";

export default function ChallengesPage() {
  const { language, t } = useLanguage();
  const [challenge, setChallenge] = useState<Challenge>(() =>
    getMockDailyChallenge("en")
  );
  const [submitting, setSubmitting] = useState(false);
  const [achievements, setAchievements] = useState<
    Array<{ id: string; title: string; description: string; unlocked: boolean }>
  >([]);
  const [rooms, setRooms] = useState<
    Array<{ id: string; name: string; participantsCount: number; status: string }>
  >([]);
  const [joinedRoomIds, setJoinedRoomIds] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetchDailyChallenge(language),
      fetchMyAchievements(),
      fetchChallengeRooms(),
    ]).then(([chRes, achRes, roomRes]) => {
      if (!cancelled) {
        setChallenge(chRes.data);
        setAchievements(achRes);
        setRooms(roomRes);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const handleJoinRoom = async (roomId: string) => {
    if (joinedRoomIds.includes(roomId)) return;
    await joinChallengeRoom(roomId);
    setJoinedRoomIds((prev) => [...prev, roomId]);
  };

  const handleComplete = async () => {
    if (challenge.completedBySession) {
      return;
    }
    setSubmitting(true);
    try {
      const result = await completeChallenge(challenge.id, language);
      setChallenge((prev) => ({
        ...prev,
        completionCount: result.data.completionCount,
        completedBySession: result.data.completed,
      }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.challenges.title}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.challenges.subtitle}
        </p>
      </header>

      <section className="space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--sh-sage-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-sage-text)]">
            {challenge.dateLabel} · {challenge.durationMinutes} {t.minutesUnit}
          </span>

          <div
            aria-live="polite"
            className="rounded-full bg-[var(--sh-lavender-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-lavender-text)]"
          >
            {challenge.completionCount} {t.challenges.completionsLabel}
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[var(--sh-heading)]">
            {challenge.title}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
            {challenge.description}
          </p>
        </div>

        <div className="space-y-2.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-4 sm:p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--sh-heading)]">
            {t.challenges.stepsHeading}
          </h3>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--sh-heading)]">
            {challenge.actionSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            disabled={submitting || challenge.completedBySession}
            onClick={handleComplete}
            className="w-full rounded-full bg-[var(--sh-primary)] px-5 py-3 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] sm:w-auto"
          >
            {challenge.completedBySession
              ? `✓ ${t.challenges.completedButton}`
              : t.challenges.completeButton}
          </button>

          {challenge.completedBySession ? (
            <p role="status" className="text-sm font-medium text-[var(--sh-sage-text)]">
              {t.challenges.completedHelper}
            </p>
          ) : null}

          <p className="text-xs text-[var(--sh-body)]">
            {t.challenges.privacyNote}
          </p>
        </div>
      </section>

      {achievements.length > 0 ? (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--sh-heading)]">
            <Award size={18} aria-hidden="true" />
            <span>Learning Milestones</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {achievements.map((ach) => (
              <article
                key={ach.id}
                className={`space-y-1.5 rounded-2xl border border-[var(--sh-border)] p-4 ${
                  ach.unlocked
                    ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                    : "bg-[var(--sh-card)] text-[var(--sh-body)]"
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-wide">
                  {ach.unlocked ? "✓ Unlocked" : "In progress"}
                </p>
                <h3 className="text-sm font-bold text-[var(--sh-heading)]">
                  {ach.title}
                </h3>
                <p className="text-xs leading-relaxed">{ach.description}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {rooms.length > 0 ? (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--sh-heading)]">
            <Users size={18} aria-hidden="true" />
            <span>Peer Prevention Circles</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {rooms.map((room) => {
              const joined = joinedRoomIds.includes(room.id);
              return (
                <article
                  key={room.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-4 shadow-xs"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[var(--sh-heading)]">
                      {room.name}
                    </h3>
                    <p className="text-xs text-[var(--sh-body)]">
                      {room.participantsCount + (joined ? 1 : 0)} learners · {room.status}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={joined}
                    onClick={() => void handleJoinRoom(room.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      joined
                        ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                        : "bg-[var(--sh-primary)] text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)]"
                    }`}
                  >
                    {joined ? "✓ Joined" : "Join"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
