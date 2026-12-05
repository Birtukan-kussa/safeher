"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const CAMOUFLAGE_KEY = "safeher.camouflage";
const CONSENT_KEY = "safeher.consent.v1";
const SAFETY_CHANGE_EVENT = "safeher-safety-change";
const NEUTRAL_EXIT_URL = "https://www.google.com";

const SAFEHER_FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#7D5E91"/><text x="16" y="21" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#FFFFFF">S</text></svg>'
  );

const CAMOUFLAGE_FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#E5E7EB"/><rect x="8" y="9" width="16" height="3" rx="1.5" fill="#6B7280"/><rect x="8" y="15" width="12" height="3" rx="1.5" fill="#6B7280"/><rect x="8" y="21" width="14" height="3" rx="1.5" fill="#6B7280"/></svg>'
  );

function readCamouflage(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    return window.localStorage.getItem(CAMOUFLAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function readConsent(): boolean {
  if (typeof window === "undefined") {
    return true;
  }
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

function subscribeSafety(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === CAMOUFLAGE_KEY || e.key === CONSENT_KEY) {
      callback();
    }
  };
  const onCustom = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(SAFETY_CHANGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SAFETY_CHANGE_EVENT, onCustom);
  };
}

export function triggerQuickExit(): void {
  if (typeof window === "undefined") {
    return;
  }
  window.location.replace(NEUTRAL_EXIT_URL);
}

interface SafetyContextValue {
  camouflage: boolean;
  toggleCamouflage: () => void;
  setCamouflage: (next: boolean) => void;
  hasConsented: boolean;
  acceptConsent: () => void;
  clearDeviceData: () => void;
}

const SafetyContext = createContext<SafetyContextValue | null>(null);

export function SafetyProvider({ children }: { children: ReactNode }) {
  const camouflage = useSyncExternalStore(
    subscribeSafety,
    readCamouflage,
    () => false
  );
  const hasConsented = useSyncExternalStore(
    subscribeSafety,
    readConsent,
    () => true
  );
  const lastEscRef = useRef<number>(0);

  // Apply neutral browser tab title & favicon when camouflage mode is active.
  useEffect(() => {
    document.title = camouflage
      ? "Daily Learning"
      : "SafeHer — Learn. Recognise. Prevent.";

    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = camouflage ? CAMOUFLAGE_FAVICON : SAFEHER_FAVICON;
  }, [camouflage]);

  // Global Esc twice shortcut for Quick Exit on every screen.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      const now = Date.now();
      if (now - lastEscRef.current <= 750) {
        triggerQuickExit();
        return;
      }
      lastEscRef.current = now;
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const setCamouflage = useCallback((next: boolean) => {
    if (typeof window === "undefined") {
      return;
    }
    try {
      if (next) {
        window.localStorage.setItem(CAMOUFLAGE_KEY, "1");
      } else {
        window.localStorage.removeItem(CAMOUFLAGE_KEY);
      }
    } catch {
      // Ignore storage write errors.
    }
    window.dispatchEvent(new Event(SAFETY_CHANGE_EVENT));
  }, []);

  const toggleCamouflage = useCallback(() => {
    setCamouflage(!camouflage);
  }, [camouflage, setCamouflage]);

  const acceptConsent = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }
    try {
      window.localStorage.setItem(CONSENT_KEY, "accepted");
    } catch {
      // Ignore storage write errors.
    }
    window.dispatchEvent(new Event(SAFETY_CHANGE_EVENT));
  }, []);

  const clearDeviceData = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }
    try {
      window.localStorage.removeItem("safeher.progress.v1");
      window.localStorage.removeItem("safeher.language");
      window.localStorage.removeItem("safeher.theme");
      window.localStorage.removeItem("safeher.admin.session.v1");
      window.localStorage.removeItem("safeher.anon.session.v1");
      window.localStorage.removeItem("safeher.sim.backend.v1");
      window.localStorage.removeItem("safeher.offline.lessons.v1");
      window.localStorage.removeItem(CAMOUFLAGE_KEY);
      if ("caches" in window) {
        void window.caches.delete("safeher-offline-v1");
      }
    } catch {
      // Ignore storage errors.
    }
    window.dispatchEvent(new Event("safeher-language-change"));
    window.dispatchEvent(new Event("safeher-theme-change"));
    window.dispatchEvent(new Event("safeher-admin-auth-change"));
    window.dispatchEvent(new Event("safeher-anon-auth-change"));
    window.dispatchEvent(new Event("safeher-offline-change"));
    window.dispatchEvent(new Event("safeher-sim-backend-change"));
    window.dispatchEvent(new Event(SAFETY_CHANGE_EVENT));
  }, []);

  return (
    <SafetyContext.Provider
      value={{
        camouflage,
        toggleCamouflage,
        setCamouflage,
        hasConsented,
        acceptConsent,
        clearDeviceData,
      }}
    >
      {children}
    </SafetyContext.Provider>
  );
}

export function useSafety(): SafetyContextValue {
  const ctx = useContext(SafetyContext);
  if (!ctx) {
    return {
      camouflage: false,
      toggleCamouflage: () => {},
      setCamouflage: () => {},
      hasConsented: true,
      acceptConsent: () => {},
      clearDeviceData: () => {},
    };
  }
  return ctx;
}
