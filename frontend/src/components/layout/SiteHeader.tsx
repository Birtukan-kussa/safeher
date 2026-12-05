"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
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

  const desktopNavItems = [
    { href: "/", label: t.nav.home },
    { href: "/learn", label: t.nav.learn },
    { href: "/practice", label: t.nav.practice },
    { href: "/challenges", label: t.nav.challenges },
    { href: "/assistant", label: t.nav.ask },
    { href: "/community", label: t.nav.community },
    { href: "/directory", label: t.nav.directory },
    { href: "/partners", label: t.nav.partners },
    { href: "/admin", label: t.nav.admin },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-800 text-sm font-bold text-white"
          >
            S
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold leading-tight tracking-tight text-stone-900">
              {t.brandName}
            </span>
            <span className="text-[11px] font-medium text-stone-600">
              {t.tagline}
            </span>
          </span>
        </Link>

        <LanguageSwitcher />
      </div>

      <nav
        aria-label="Primary navigation"
        className="hidden border-t border-stone-100 bg-stone-50/70 md:block"
      >
        <ul className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-4 py-1.5 text-sm">
          {desktopNavItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-block rounded-lg px-3 py-1.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                    active
                      ? "bg-teal-800 text-white"
                      : "text-stone-700 hover:bg-stone-200/60 hover:text-stone-900"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
