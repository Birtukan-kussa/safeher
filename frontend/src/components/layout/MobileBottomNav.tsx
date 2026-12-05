"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { CamouflageToggle } from "@/components/safety/CamouflageToggle";
import { useLanguage } from "@/lib/i18n";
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

function NavIcon({
  name,
  active,
}: {
  name: "home" | "learn" | "practice" | "community" | "ask" | "more";
  active: boolean;
}) {
  const common = "h-5 w-5";
  const stroke = active ? 2.2 : 1.7;
  switch (name) {
    case "home":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
      );
    case "learn":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5C9.8 5 6.8 4.5 4 5v13c2.8-.5 5.8 0 8 1.5m0-13C14.2 5 17.2 4.5 20 5v13c-2.8-.5-5.8 0-8 1.5m0-13v13" />
        </svg>
      );
    case "practice":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      );
    case "community":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19m16 0v-1.5a3 3 0 0 0-2.2-2.9M14.5 7.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm4.5 1a2.5 2.5 0 1 1-5 0" />
        </svg>
      );
    case "ask":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8m-8 4h5m-9 6 2.3-3.4A8 8 0 1 1 20 12a8 8 0 0 1-11.7 7.1L4 20Z" />
        </svg>
      );
    case "more":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} aria-hidden="true">
          <circle cx="6" cy="12" r="1.5" fill="currentColor" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <circle cx="18" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [moreOpen, setMoreOpen] = useState(false);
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
    if (!moreOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [moreOpen]);

  const primaryItems = [
    { href: "/", label: t.nav.home, icon: "home" as const },
    { href: "/learn", label: t.nav.learn, icon: "learn" as const },
    { href: "/practice", label: t.nav.practice, icon: "practice" as const },
    { href: "/community", label: t.nav.community, icon: "community" as const },
    { href: "/assistant", label: t.nav.ask, icon: "ask" as const },
  ];

  const moreItems = [
    { href: "/insights", label: t.nav.insights },
    { href: "/challenges", label: t.nav.challenges },
    { href: "/myth-or-fact", label: t.nav.mythOrFact },
    { href: "/norms-pulse", label: t.nav.normsPulse },
    { href: "/directory", label: t.nav.directory },
    { href: "/partners", label: t.nav.partners },
    { href: "/ussd", label: t.nav.ussd },
    {
      href: "/pass",
      label: anonSession ? `${t.nav.anonymousPass} (${anonSession.alias})` : t.nav.anonymousPass,
    },
  ];

  const isMoreRouteActive =
    moreItems.some((item) => isActivePath(pathname, item.href)) ||
    isActivePath(pathname, "/admin");

  return (
    <>
      {moreOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMoreOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      {moreOpen ? (
        <div
          id="mobile-more-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.more}
          className="fixed inset-x-0 bottom-20 z-50 mx-4 rounded-3xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-3 shadow-xl lg:hidden"
        >
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-[var(--sh-body)]">
              {t.nav.more}
            </span>
            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              className="rounded-full bg-[var(--sh-secondary-bg)] px-2.5 py-1 text-xs font-medium text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {t.nav.closeMenu}
            </button>
          </div>
          <ul className="space-y-1">
            {moreItems.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-2xl px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                      active
                        ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                        : "font-medium text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-[var(--sh-border)] px-2 py-2">
              <CamouflageToggle />
            </li>
            <li className="border-t border-[var(--sh-border)] pt-1">
              <Link
                href="/admin"
                onClick={() => setMoreOpen(false)}
                aria-current={isActivePath(pathname, "/admin") ? "page" : undefined}
                className={`block rounded-2xl px-3.5 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                  isActivePath(pathname, "/admin")
                    ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                    : "font-medium text-[var(--sh-body)] hover:bg-[var(--sh-secondary-bg)]"
                }`}
              >
                {adminSession
                  ? `${t.nav.admin} (${adminSession.user.role})`
                  : t.adminAuth.portalBadge}
              </Link>
            </li>
          </ul>
        </div>
      ) : null}

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden">
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto mx-auto max-w-md rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)]/95 px-1.5 py-1.5 shadow-lg backdrop-blur-md"
        >
          <ul className="grid grid-cols-6 items-stretch gap-1">
            {primaryItems.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                      active
                        ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                        : "font-medium text-[var(--sh-body)] hover:text-[var(--sh-heading)]"
                    }`}
                  >
                    <NavIcon name={item.icon} active={active} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}

            <li>
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                aria-controls="mobile-more-menu"
                className={`flex w-full flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                  moreOpen || isMoreRouteActive
                    ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                    : "font-medium text-[var(--sh-body)] hover:text-[var(--sh-heading)]"
                }`}
              >
                <NavIcon name="more" active={moreOpen || isMoreRouteActive} />
                <span>{t.nav.more}</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
