"use client";

import { useLanguage } from "@/lib/i18n";
import { triggerQuickExit, useSafety } from "@/lib/safety/SafetyContext";

export function ConsentModal() {
  const { hasConsented, acceptConsent } = useSafety();
  const { t } = useLanguage();

  if (hasConsented) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-xl sm:p-7">
        <div className="space-y-4">
          <h2
            id="consent-modal-title"
            className="text-xl font-bold text-[var(--sh-heading)]"
          >
            {t.safety.consentTitle}
          </h2>

          <div className="space-y-3 text-sm leading-relaxed">
            <div className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] p-3.5 text-[var(--sh-lavender-text)]">
              <p className="font-semibold">{t.safety.consentStoredHeading}</p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {t.safety.consentStoredBody}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] p-3.5 text-[var(--sh-sage-text)]">
              <p className="font-semibold">{t.safety.consentNotStoredHeading}</p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {t.safety.consentNotStoredBody}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] p-3.5 text-[var(--sh-blush-text)]">
              <p className="font-semibold">{t.safety.consentWarningHeading}</p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {t.safety.consentWarningBody}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={acceptConsent}
              className="rounded-full bg-[var(--sh-primary)] px-6 py-3 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.safety.consentAcceptButton}
            </button>

            <button
              type="button"
              onClick={triggerQuickExit}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-blush-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.safety.quickExit}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
