"use client";

import Link from "next/link";
import { useState } from "react";
import { ApiClientError, loginAdmin } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { DEMO_STAFF_ACCOUNTS } from "@/lib/simulated-backend";
import { adminLoginSchema } from "@/lib/validation";

export function AdminLoginCard() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsed = adminLoginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your credentials.");
      return;
    }

    setSubmitting(true);
    try {
      await loginAdmin(parsed.data.email, parsed.data.password);
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(`${err.message} (${err.code})`);
      } else {
        setError("Unable to sign in right now.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <section className="space-y-5 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-sm sm:p-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--sh-lavender-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-lavender-text)]">
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path strokeLinecap="round" d="M8 11V7a4 4 0 1 1 8 0v4" />
            </svg>
            <span>{t.adminAuth.portalBadge}</span>
          </div>

          <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
            {t.adminAuth.signInTitle}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--sh-body)]">
            {t.adminAuth.signInSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wide text-[var(--sh-heading)]"
            >
              {t.adminAuth.emailLabel}
            </label>
            <input
              id="admin-email"
              name="identifier"
              type="text"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@safeher.et or +251..."
              className="w-full rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-4 py-2.5 text-sm text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wide text-[var(--sh-heading)]"
            >
              {t.adminAuth.passwordLabel}
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-4 py-2.5 text-sm text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] px-4 py-3 text-xs font-semibold text-[var(--sh-blush-text)]"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[var(--sh-primary)] px-6 py-3 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {submitting ? t.adminAuth.signingInButton : t.adminAuth.signInButton}
          </button>
        </form>

        <details className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-4">
          <summary className="cursor-pointer text-xs font-semibold text-[var(--sh-heading)]">
            {t.adminAuth.demoAccountsTitle}
          </summary>
          <div className="mt-3 space-y-2.5">
            <p className="text-xs text-[var(--sh-body)]">
              {t.adminAuth.demoAccountsNote}
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {DEMO_STAFF_ACCOUNTS.map((acct) => (
                <button
                  key={acct.user.id}
                  type="button"
                  onClick={() => {
                    setEmail(acct.user.email);
                    setPassword(acct.password);
                    setError(null);
                  }}
                  className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-2.5 text-left transition-colors hover:bg-[var(--sh-lavender-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
                >
                  <p className="text-xs font-bold text-[var(--sh-heading)]">
                    {acct.user.roleLabel}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[var(--sh-body)]">
                    {acct.user.email}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </details>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] px-5 py-3.5 text-xs text-[var(--sh-sage-text)]">
        <span>{t.adminAuth.learnerNote}</span>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/pass"
            className="font-semibold underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {t.nav.anonymousPass} →
          </Link>
          <Link
            href="/learn"
            className="font-semibold underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {t.nav.learn} →
          </Link>
        </div>
      </div>
    </div>
  );
}
