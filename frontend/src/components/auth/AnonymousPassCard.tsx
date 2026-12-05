"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import {
  ApiClientError,
  deleteAnonymousLearner,
  getLocalProgress,
  logoutAnonymousLearner,
  registerAnonymousLearner,
  restoreAnonymousLearner,
} from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import {
  generateNeutralAlias,
  getStoredAnonymousSession,
  subscribeAnonymousSession,
} from "@/lib/simulated-backend";
import {
  anonymousRegisterSchema,
  anonymousRestoreSchema,
} from "@/lib/validation";

export function AnonymousPassCard() {
  const { t } = useLanguage();
  const session = useSyncExternalStore(
    subscribeAnonymousSession,
    getStoredAnonymousSession,
    () => null
  );

  const [mode, setMode] = useState<"create" | "restore">("create");
  const [alias, setAlias] = useState(() => generateNeutralAlias());
  const [pin, setPin] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [restorePin, setRestorePin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setStatusMessage(null);

    const parsed = anonymousRegisterSchema.safeParse({ alias, pin });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the fields.");
      return;
    }

    setBusy(true);
    try {
      await registerAnonymousLearner(parsed.data.alias, parsed.data.pin);
      setPin("");
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError("Unable to complete signup right now.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setStatusMessage(null);

    const parsed = anonymousRestoreSchema.safeParse({
      identifier,
      pin: restorePin,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the fields.");
      return;
    }

    setBusy(true);
    try {
      await restoreAnonymousLearner(parsed.data.identifier, parsed.data.pin);
      setRestorePin("");
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError("Unable to restore your signup.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await deleteAnonymousLearner();
      setStatusMessage(t.anonymousAuth.deletedMessage);
    } finally {
      setBusy(false);
    }
  };

  if (session) {
    const progress = getLocalProgress();

    return (
      <div className="mx-auto max-w-xl space-y-5">
        <section className="space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[var(--sh-sage-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-sage-text)]">
              ✓ {t.anonymousAuth.activeTitle}
            </span>
            <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-lavender-text)]">
              {t.anonymousAuth.badge}
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[var(--sh-heading)]">
              {session.alias}
            </h1>
            <p className="text-xs text-[var(--sh-body)]">
              ID: {session.anonymousId} ·{" "}
              {progress.completedLessonIds.length} lessons ·{" "}
              {progress.completedChallengeIds.length} challenges saved
            </p>
          </div>

          <div className="space-y-1.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] p-4 text-[var(--sh-lavender-text)]">
            <p className="text-xs font-semibold uppercase tracking-wide">
              {t.anonymousAuth.recoveryCodeLabel}
            </p>
            <p className="font-mono text-xl font-extrabold tracking-wider">
              {session.recoveryCode}
            </p>
            <p className="text-xs opacity-90">{t.anonymousAuth.recoveryHint}</p>
          </div>

          <div className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-blue-bg)] p-4 text-xs leading-relaxed text-[var(--sh-blue-text)]">
            {t.anonymousAuth.privacyWarning}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/learn"
              className="rounded-full bg-[var(--sh-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)]"
            >
              {t.nav.learn} →
            </Link>
            <button
              type="button"
              disabled={busy}
              onClick={() => void logoutAnonymousLearner()}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
            >
              {t.anonymousAuth.signOutButton}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleDelete()}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--sh-blush-text)] hover:opacity-90"
            >
              {t.anonymousAuth.deleteButton}
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <section className="space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-sm sm:p-8">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-[var(--sh-lavender-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-lavender-text)]">
            {t.anonymousAuth.badge}
          </span>
          <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
            {t.anonymousAuth.title}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--sh-body)]">
            {t.anonymousAuth.subtitle}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-blue-bg)] p-4 text-xs leading-relaxed text-[var(--sh-blue-text)]">
          {t.anonymousAuth.privacyWarning}
        </div>

        {statusMessage ? (
          <p
            role="status"
            className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--sh-sage-text)]"
          >
            {statusMessage}
          </p>
        ) : null}

        <div className="inline-flex rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-1">
          <button
            type="button"
            aria-pressed={mode === "create"}
            onClick={() => {
              setMode("create");
              setError(null);
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              mode === "create"
                ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                : "text-[var(--sh-heading)]"
            }`}
          >
            {t.anonymousAuth.createTab}
          </button>
          <button
            type="button"
            aria-pressed={mode === "restore"}
            onClick={() => {
              setMode("restore");
              setError(null);
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              mode === "restore"
                ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                : "text-[var(--sh-heading)]"
            }`}
          >
            {t.anonymousAuth.restoreTab}
          </button>
        </div>

        {mode === "create" ? (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="anon-alias"
                  className="text-xs font-semibold text-[var(--sh-heading)]"
                >
                  {t.anonymousAuth.aliasLabel}
                </label>
                <button
                  type="button"
                  onClick={() => setAlias(generateNeutralAlias())}
                  className="text-xs font-semibold text-[var(--sh-primary)] hover:underline"
                >
                  {t.anonymousAuth.generateAliasButton}
                </button>
              </div>
              <input
                id="anon-alias"
                type="text"
                autoComplete="off"
                value={alias}
                onChange={(event) => setAlias(event.target.value)}
                className="w-full rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-4 py-2.5 text-sm text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="anon-pin"
                className="block text-xs font-semibold text-[var(--sh-heading)]"
              >
                {t.anonymousAuth.pinLabel}
              </label>
              <input
                id="anon-pin"
                type="password"
                autoComplete="new-password"
                value={pin}
                onChange={(event) => setPin(event.target.value)}
                placeholder="4+ characters"
                className="w-full rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-4 py-2.5 text-sm text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              />
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--sh-blush-text)]"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[var(--sh-primary)] px-6 py-3 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-60"
            >
              {busy
                ? t.anonymousAuth.creatingButton
                : t.anonymousAuth.createButton}
            </button>

            <p className="text-center text-xs text-[var(--sh-body)]">
              <button
                type="button"
                onClick={() => {
                  setMode("restore");
                  setError(null);
                }}
                className="font-semibold text-[var(--sh-primary)] hover:underline"
              >
                {t.anonymousAuth.restoreTab} →
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRestore} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="anon-identifier"
                className="block text-xs font-semibold text-[var(--sh-heading)]"
              >
                {t.anonymousAuth.identifierLabel}
              </label>
              <input
                id="anon-identifier"
                type="text"
                autoComplete="off"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                placeholder="Calm-Olive-428 or SH-DAWN-1234"
                className="w-full rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-4 py-2.5 text-sm text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="anon-restore-pin"
                className="block text-xs font-semibold text-[var(--sh-heading)]"
              >
                {t.anonymousAuth.pinLabel}
              </label>
              <input
                id="anon-restore-pin"
                type="password"
                autoComplete="off"
                value={restorePin}
                onChange={(event) => setRestorePin(event.target.value)}
                className="w-full rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-4 py-2.5 text-sm text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              />
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--sh-blush-text)]"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[var(--sh-primary)] px-6 py-3 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-60"
            >
              {busy
                ? t.anonymousAuth.restoringButton
                : t.anonymousAuth.restoreButton}
            </button>

            <p className="text-center text-xs text-[var(--sh-body)]">
              <button
                type="button"
                onClick={() => {
                  setMode("create");
                  setError(null);
                }}
                className="font-semibold text-[var(--sh-primary)] hover:underline"
              >
                {t.anonymousAuth.createTab} →
              </button>
            </p>
          </form>
        )}
      </section>
    </div>
  );
}
