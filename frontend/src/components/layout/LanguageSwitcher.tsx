"use client";

import { useState } from "react";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_LABELS,
  SUPPORTED_LANGUAGES,
  type Language,
} from "@/lib/i18n";

interface LanguageSwitcherProps {
  value?: Language;
  onChange?: (language: Language) => void;
}

export function LanguageSwitcher({
  value = DEFAULT_LANGUAGE,
  onChange,
}: LanguageSwitcherProps) {
  const [selected, setSelected] = useState<Language>(value);

  const handleSelect = (lang: Language) => {
    setSelected(lang);
    onChange?.(lang);
  };

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-lg border border-slate-300 bg-white p-1"
    >
      {SUPPORTED_LANGUAGES.map((lang) => {
        const isActive = selected === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => handleSelect(lang)}
            aria-pressed={isActive}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              isActive
                ? "bg-teal-700 text-white"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {LANGUAGE_LABELS[lang]}
          </button>
        );
      })}
    </div>
  );
}
