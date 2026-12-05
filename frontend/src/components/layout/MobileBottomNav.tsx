"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavIcon({ name }: { name: "home" | "learn" | "practice" | "ask" | "more" }) {
  const common = "h-5 w-5";
  switch (name) {
    case "home":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
      );
    case "learn":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5C9.8 5 6.8 4.5 4 5v13c2.8-.5 5.8 0 8 1.5m0-13C14.2 5 17.2 4.5 20 5v13c-2.8-.5-5.8 0-8 1.5m0-13v13" />
        </svg>
      );
    case "practice":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      );
    case "ask":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8m-8 4h5m-9 6 2.3-3.4A8 8 0 1 1 20 12a8 8 0 0 1-11.7 7.1L4 20Z" />
        </svg>
      );
    case "more":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
  }
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [moreOpen, setMoreOpen] = useState(false);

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
    { href: "/assistant", label: t.nav.ask, icon: "ask" as const },
  ];

  const moreItems = [
    { href: "/challenges", label: t.nav.challenges },
    { href: "/community", label: t.nav.community },
    { href: "/directory", label: t.nav.directory },
    { href: "/partners", label: t.nav.partners },
    { href: "/admin", label: t.nav.admin },
  ];

  const isMoreRouteActive = moreItems.some((item) =>
    isActivePath(pathname, item.href)
  );

  return (
    <>
      {moreOpen ? (
        <div
          className="fixed inset-0 z-40 bg-stone-900/35 md:hidden"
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
          className="fixed inset-x-0 bottom-16 z-50 mx-3 mb-2 rounded-2xl border border-stone-200 bg-white p-3 shadow-lg md:hidden"
        >
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              {t.nav.more}
            </span>
            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              className="rounded-lg px-2 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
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
                    className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                      active
                        ? "bg-teal-50 font-semibold text-teal-900"
                        : "text-stone-800 hover:bg-stone-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xs md:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5 items-stretch px-1 py-1">
          {primaryItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                    active
                      ? "bg-teal-50 font-bold text-teal-900"
                      : "font-medium text-stone-600 hover:text-stone-900"
                  }`}
                >
                  <NavIcon name={item.icon} />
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
              className={`flex w-full flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                moreOpen || isMoreRouteActive
                  ? "bg-teal-50 font-bold text-teal-900"
                  : "font-medium text-stone-600 hover:text-stone-900"
              }`}
            >
              <NavIcon name="more" />
              <span>{t.nav.more}</span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
