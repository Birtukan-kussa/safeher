"use client";

import { useEffect, useState } from "react";
import { fetchSupportServices } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type { SupportServiceCategory, SupportServiceEntry } from "@/lib/types";

const REGIONS = ["all", "Addis Ababa", "Oromia", "Sidama", "Tigray"];
const CATEGORIES: Array<"all" | SupportServiceCategory> = [
  "all",
  "health",
  "legal",
  "shelter",
  "youth",
];

export default function DirectoryPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [category, setCategory] = useState<"all" | SupportServiceCategory>("all");
  const [services, setServices] = useState<SupportServiceEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchSupportServices({ query, region, category }).then((res) => {
      if (cancelled) {
        return;
      }
      setServices(res.data);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [query, region, category]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[var(--sh-blue-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-blue-text)]">
            {t.pages.directoryCardTitle}
          </span>
          <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-lavender-text)]">
            {t.demoDataLabel}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.pages.directoryTitle}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.pages.directorySubtitle}
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-4 shadow-xs sm:p-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="directory-search"
              className="mb-1 block text-xs font-semibold text-[var(--sh-heading)]"
            >
              Search support type or city
            </label>
            <input
              id="directory-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search health, legal, campus, Hawassa, Mekelle..."
              className="w-full rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-3.5 py-2 text-sm text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            />
          </div>

          <div>
            <label
              htmlFor="directory-region"
              className="mb-1 block text-xs font-semibold text-[var(--sh-heading)]"
            >
              Region
            </label>
            <select
              id="directory-region"
              value={region}
              onChange={(event) => setRegion(event.target.value)}
              className="w-full rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-3.5 py-2 text-sm text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r === "all" ? "All regions" : r}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition-colors ${
                  active
                    ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                    : "border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
                }`}
              >
                {cat === "all" ? "All categories" : cat}
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] p-4 text-xs leading-relaxed text-[var(--sh-lavender-text)]">
        {t.pages.directoryCardBody}
      </section>

      {loading ? (
        <p className="text-sm text-[var(--sh-body)]">
          Loading support directory...
        </p>
      ) : services.length === 0 ? (
        <div className="rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-6 text-sm text-[var(--sh-body)]">
          No directory entries matched your filter.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((svc) => (
            <article
              key={svc.id}
              className="flex flex-col justify-between space-y-3 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-[var(--sh-blue-bg)] px-2.5 py-0.5 font-semibold capitalize text-[var(--sh-blue-text)]">
                    {svc.region} · {svc.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      svc.verificationStatus === "VERIFIED"
                        ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                        : "bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)]"
                    }`}
                  >
                    {svc.verificationStatus === "VERIFIED"
                      ? "Verified"
                      : "Pending confirmation"}
                  </span>
                </div>

                <h2 className="text-base font-bold text-[var(--sh-heading)]">
                  {svc.name}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--sh-body)]">
                  {svc.description}
                </p>
              </div>

              <div className="space-y-1 border-t border-[var(--sh-border)] pt-3 text-xs text-[var(--sh-body)]">
                <p className="font-medium text-[var(--sh-heading)]">
                  {svc.accessNote}
                </p>
                <p>
                  <span className="font-semibold">Source:</span> {svc.source}
                </p>
                <p>
                  <span className="font-semibold">Last verified:</span>{" "}
                  {svc.lastVerifiedAt}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
