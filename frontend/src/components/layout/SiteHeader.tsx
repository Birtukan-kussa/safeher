"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useLanguage } from "@/lib/i18n";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
    { href: "/challenges", label: t.nav.challenges },
    { href: "/assistant", label: t.nav.ask },
  ];

  const secondaryLinks = [
    { href: "/community", label: t.nav.community },
    { href: "/directory", label: t.nav.directory },
    { href: "/partners", label: t.nav.partners },
  ];

  const isSecondaryActive =
    secondaryLinks.some((item) => isActivePath(pathname, item.href)) ||
    isActivePath(pathname, "/admin");

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--sh-border)] bg-[var(--sh-card)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--sh-primary)] text-sm font-bold text-[var(--sh-button-text)] shadow-xs"
          >
            S
          </span>
          <span className="text-lg font-bold tracking-tight text-[var(--sh-heading)]">
            {t.brandName}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {primaryLinks.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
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
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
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
                className="absolute right-0 mt-2 w-56 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-1.5 shadow-lg"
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
                <div className="my-1 border-t border-[var(--sh-border)]" />
                <Link
                  href="/admin"
                  role="menuitem"
                  onClick={() => setMoreOpen(false)}
                  className={`block rounded-xl px-3 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)] ${
                    isActivePath(pathname, "/admin")
                      ? "bg-[var(--sh-lavender-bg)] font-semibold text-[var(--sh-lavender-text)]"
                      : "font-medium text-[var(--sh-body)] hover:bg-[var(--sh-secondary-bg)] hover:text-[var(--sh-heading)]"
                  }`}
                >
                  {t.nav.admin}
                </Link>
              </div>
            ) : null}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
