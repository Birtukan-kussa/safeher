"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { updateMyPreferences } from "@/lib/api-client";
import {
  DEFAULT_LANGUAGE,
  getDictionary,
  isSupportedLanguage,
  type TranslationDictionary,
} from "@/lib/i18n/translations";
import type { Language } from "@/lib/types";

const STORAGE_KEY = "safeher.language";
const LANGUAGE_CHANGE_EVENT = "safeher-language-change";

function readStoredLanguage(): Language {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw && isSupportedLanguage(raw)) {
      return raw;
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }
  return DEFAULT_LANGUAGE;
}

function subscribeToLanguage(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();

  window.addEventListener("storage", handleStorage);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, handleCustom);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, handleCustom);
  };
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (next: Language) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    readStoredLanguage,
    () => DEFAULT_LANGUAGE
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    if (typeof window === "undefined") {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
    void updateMyPreferences({ languageCode: next });
  }, []);

  const value: LanguageContextValue = {
    language,
    setLanguage,
    t: getDictionary(language),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: DEFAULT_LANGUAGE,
      setLanguage: () => {},
      t: getDictionary(DEFAULT_LANGUAGE),
    };
  }
  return context;
}
