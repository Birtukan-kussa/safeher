"use client";

import { useEffect, useState } from "react";
import { CamouflageToggle } from "@/components/safety/CamouflageToggle";
import { useLanguage } from "@/lib/i18n";
import { useSafety } from "@/lib/safety/SafetyContext";

export function DeviceDataModal() {
  const { clearDeviceData } = useSafety();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleClear = () => {
    clearDeviceData();
    setCleared(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setCleared(false);
          setOpen(true);
        }}
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--sh-heading)] transition-colors hover:bg-[var(--sh-lavender-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
      >
        <span>{t.safety.deviceDataButton}</span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="device-data-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md space-y-4 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="device-data-title"
                className="text-lg font-bold text-[var(--sh-heading)]"
              >
                {t.safety.deviceDataTitle}
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[var(--sh-secondary-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.nav.closeMenu}
              </button>
            </div>

            <p className="text-xs leading-relaxed text-[var(--sh-body)]">
              {t.safety.deviceDataIntro}
            </p>

            <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--sh-heading)]">
              {t.safety.savedItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-3.5">
              <CamouflageToggle />
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleClear}
                className="w-full rounded-full bg-[var(--sh-blush-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--sh-blush-text)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                {t.safety.clearMyData}
              </button>

              {cleared ? (
                <p
                  role="status"
                  className="rounded-xl bg-[var(--sh-sage-bg)] p-2.5 text-center text-xs font-semibold text-[var(--sh-sage-text)]"
                >
                  {t.safety.dataClearedMessage}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
