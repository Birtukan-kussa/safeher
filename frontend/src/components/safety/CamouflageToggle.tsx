"use client";

import { useLanguage } from "@/lib/i18n";
import { useSafety } from "@/lib/safety/SafetyContext";

export function CamouflageToggle({ compact = false }: { compact?: boolean }) {
  const { camouflage, toggleCamouflage } = useSafety();
  const { t } = useLanguage();

  return (
    <div className={compact ? "flex items-center" : "space-y-1"}>
      <button
        type="button"
        onClick={toggleCamouflage}
        aria-pressed={camouflage}
        title={t.safety.camouflageDescription}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
          camouflage
            ? "border-[var(--sh-primary)] bg-[var(--sh-lavender-bg)] text-[var(--sh-lavender-text)]"
            : "border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
        }`}
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 21 12c-1.2 2.2-3 4-5.2 5.2M6.7 6.7C4.5 8 2.9 9.9 2 12c1.8 3.6 5.6 6 10 6 1.5 0 2.9-.3 4.2-.8"
          />
        </svg>
        <span>{compact ? t.safety.camouflageLabel : `${t.safety.camouflageLabel}: ${camouflage ? "On" : "Off"}`}</span>
      </button>
      {!compact ? (
        <p className="text-xs text-[var(--sh-body)]">
          {t.safety.camouflageDescription}
        </p>
      ) : null}
    </div>
  );
}
