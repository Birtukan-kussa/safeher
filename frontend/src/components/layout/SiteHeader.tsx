import Link from "next/link";
import { DEFAULT_LANGUAGE, getDictionary } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function SiteHeader() {
  const dict = getDictionary(DEFAULT_LANGUAGE);

  const navItems = [
    { href: "/", label: dict.nav.home },
    { href: "/learn", label: dict.nav.learn },
    { href: "/practice", label: dict.nav.practice },
    { href: "/challenges", label: dict.nav.challenges },
    { href: "/assistant", label: dict.nav.assistant },
    { href: "/community", label: dict.nav.community },
    { href: "/directory", label: dict.nav.directory },
    { href: "/partners", label: dict.nav.partners },
    { href: "/admin", label: dict.nav.admin },
  ];

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {dict.brandName}
          </Link>
          <span className="hidden text-xs font-medium text-slate-600 sm:inline">
            {dict.tagline}
          </span>
        </div>

        <LanguageSwitcher />
      </div>

      <nav
        aria-label="Primary navigation"
        className="border-t border-slate-100 bg-slate-50"
      >
        <ul className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-4 py-2 text-sm">
          {navItems.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className="inline-block rounded-md px-3 py-1.5 font-medium text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
