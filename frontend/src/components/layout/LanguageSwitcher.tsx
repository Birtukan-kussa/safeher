"use client";

import {
  LANGUAGE_LABELS,
  LANGUAGE_SHORT_LABELS,
  SUPPORTED_LANGUAGES,
  useLanguage,
} from "@/lib/i18n";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-0.5"
    >
      {SUPPORTED_LANGUAGES.map((lang) => {
        const isActive = language === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={isActive}
            aria-label={LANGUAGE_LABELS[lang]}
            title={LANGUAGE_LABELS[lang]}
            className={`rounded-full px-2 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] sm:px-2.5 ${
              isActive
                ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)] shadow-xs"
                : "text-[var(--sh-heading)] hover:bg-[var(--sh-card)]/60"
            }`}
          >
            {LANGUAGE_SHORT_LABELS[lang]}
          </button>
        );
      })}
    </div>
  );
}
