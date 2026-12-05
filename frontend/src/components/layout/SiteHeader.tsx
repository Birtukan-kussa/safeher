"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { CamouflageToggle } from "@/components/safety/CamouflageToggle";
import { QuickExitButton } from "@/components/safety/QuickExitButton";
import { useLanguage } from "@/lib/i18n";
import { useSafety } from "@/lib/safety/SafetyContext";
import {
  getStoredAdminSession,
  getStoredAnonymousSession,
  subscribeAdminSession,
  subscribeAnonymousSession,
} from "@/lib/simulated-backend";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { camouflage } = useSafety();
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const adminSession = useSyncExternalStore(
    subscribeAdminSession,
    getStoredAdminSession,
    () => null
  );
  const anonSession = useSyncExternalStore(
    subscribeAnonymousSession,
    getStoredAnonymousSession,
    () => null
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const primaryLinks = [
    { href: "/", label: t.nav.home },
    { href: "/learn", label: t.nav.learn },
    { href: "/practice", label: t.nav.practice },
    { href: "/community", label: t.nav.community },
    { href: "/challenges", label: t.nav.challenges },
    { href: "/assistant", label: t.nav.ask },
  ];

  const secondaryLinks = [
    { href: "/insights", label: t.nav.insights },
    { href: "/myth-or-fact", label: t.nav.mythOrFact },
    { href: "/norms-pulse", label: t.nav.normsPulse },
    { href: "/directory", label: t.nav.directory },
    { href: "/partners", label: t.nav.partners },
    { href: "/ussd", label: t.nav.ussd },
    {
      href: "/pass",
      label: anonSession ? `${t.nav.anonymousPass}: ${anonSession.alias}` : t.nav.anonymousPass,
    },
  ];

  const isSecondaryActive =
    secondaryLinks.some((item) => isActivePath(pathname, item.href)) ||
    isActivePath(pathname, "/admin");

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--sh-border)] bg-[var(--sh-card)]/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          {!camouflage ? (
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--sh-primary)] text-sm font-bold text-[var(--sh-button-text)] shadow-xs"
            >
              S
            </span>
          ) : null}
          <span className="text-lg font-bold tracking-tight text-[var(--sh-heading)]">
            {camouflage ? t.safety.camouflageBrand : t.brandName}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {primaryLinks.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                  active
                    ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                    : "font-medium text-[var(--sh-body)] hover:bg-[var(--sh-secondary-bg)] hover:text-[var(--sh-heading)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                isSecondaryActive || moreOpen
                  ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                  : "font-medium text-[var(--sh-body)] hover:bg-[var(--sh-secondary-bg)] hover:text-[var(--sh-heading)]"
              }`}
            >
              <span>{t.nav.more}</span>
              <svg
                className={`h-3.5 w-3.5 transition-transform ${
                  moreOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {moreOpen ? (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-2 shadow-lg"
              >
                {secondaryLinks.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className={`block rounded-xl px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                        active
                          ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                          : "font-medium text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="my-1.5 border-t border-[var(--sh-border)]" />
                <div className="px-2 py-1.5">
                  <CamouflageToggle />
                </div>
                <div className="my-1.5 border-t border-[var(--sh-border)]" />
                <Link
                  href="/admin"
                  role="menuitem"
                  onClick={() => setMoreOpen(false)}
                  className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                    isActivePath(pathname, "/admin")
                      ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                      : "font-medium text-[var(--sh-body)] hover:bg-[var(--sh-secondary-bg)] hover:text-[var(--sh-heading)]"
                  }`}
                >
                  <span>
                    {adminSession ? t.nav.admin : t.adminAuth.portalBadge}
                  </span>
                  {adminSession ? (
                    <span className="rounded-full bg-[var(--sh-sage-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--sh-sage-text)]">
                      {adminSession.user.role}
                    </span>
                  ) : null}
                </Link>
              </div>
            ) : null}
          </div>
        </nav>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <QuickExitButton />
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
