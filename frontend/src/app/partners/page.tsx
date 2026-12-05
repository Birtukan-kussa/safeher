"use client";

import { useEffect, useState } from "react";
import { fetchEvents, registerForEvent, submitPartnerInquiry } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type { CommunityEvent, PartnerInquiryRecord } from "@/lib/types";
import { partnerInquirySchema } from "@/lib/validation";

export default function PartnersPage() {
  const { t } = useLanguage();
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [organisationName, setOrganisationName] = useState("");
  const [organisationType, setOrganisationType] = useState<
    "university" | "ngo" | "school" | "employer" | "other"
  >("university");
  const [contactEmail, setContactEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] =
    useState<PartnerInquiryRecord | null>(null);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);

  const handleRegisterEvent = async (eventId: string) => {
    if (registeredEventIds.includes(eventId)) return;
    await registerForEvent(eventId);
    setRegisteredEventIds((prev) => [...prev, eventId]);
  };

  useEffect(() => {
    let cancelled = false;
    fetchEvents().then((res) => {
      if (!cancelled) {
        setEvents(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsed = partnerInquirySchema.safeParse({
      organisationName,
      organisationType,
      contactEmail,
      message,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form fields.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitPartnerInquiry(parsed.data);
      setSubmittedRecord(res.data);
      setOrganisationName("");
      setContactEmail("");
      setMessage("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[var(--sh-blush-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-blush-text)]">
            {t.pages.partnersCardTitle}
          </span>
          <span className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-lavender-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-lavender-text)]">
            {t.demoDataLabel}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.pages.partnersTitle}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.pages.partnersSubtitle}
        </p>
      </header>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[var(--sh-heading)]">
            Upcoming training & workshops
          </h2>
          <span className="text-xs font-medium text-[var(--sh-body)]">
            {t.demoDataLabel}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {events.map((evt) => (
            <article
              key={evt.id}
              className="flex flex-col justify-between space-y-3 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                  <span className="rounded-full bg-[var(--sh-sage-bg)] px-2.5 py-0.5 font-semibold text-[var(--sh-sage-text)]">
                    {evt.region}
                  </span>
                  <span className="font-medium capitalize text-[var(--sh-body)]">
                    {evt.format.replace("_", " ")}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[var(--sh-heading)]">
                  {evt.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--sh-body)]">
                  {evt.summary}
                </p>
              </div>
              <div className="space-y-2 border-t border-[var(--sh-border)] pt-2.5 text-xs text-[var(--sh-body)]">
                <div>
                  <p className="font-semibold text-[var(--sh-heading)]">
                    {evt.dateLabel}
                  </p>
                  <p>{evt.organiser}</p>
                </div>
                <button
                  type="button"
                  disabled={registeredEventIds.includes(evt.id)}
                  onClick={() => void handleRegisterEvent(evt.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    registeredEventIds.includes(evt.id)
                      ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                      : "border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
                  }`}
                >
                  {registeredEventIds.includes(evt.id)
                    ? "✓ Registered"
                    : "Register to attend"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-[28px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-[var(--sh-heading)]">
            {t.pages.partnersCardTitle}
          </h2>
          <p className="text-xs text-[var(--sh-body)]">
            {t.pages.partnersCardBody}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="partner-org-name"
                className="block text-xs font-semibold text-[var(--sh-heading)]"
              >
                Organisation name
              </label>
              <input
                id="partner-org-name"
                type="text"
                value={organisationName}
                onChange={(event) => setOrganisationName(event.target.value)}
                placeholder="e.g. Bahir Dar University Gender Office"
                className="w-full rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-3.5 py-2.5 text-sm text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="partner-org-type"
                className="block text-xs font-semibold text-[var(--sh-heading)]"
              >
                Organisation type
              </label>
              <select
                id="partner-org-type"
                value={organisationType}
                onChange={(event) =>
                  setOrganisationType(
                    event.target.value as
                      | "university"
                      | "ngo"
                      | "school"
                      | "employer"
                      | "other"
                  )
                }
                className="w-full rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-3.5 py-2.5 text-sm text-[var(--sh-heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
              >
                <option value="university">University</option>
                <option value="ngo">NGO / Community organisation</option>
                <option value="school">School / Youth club</option>
                <option value="employer">Employer / Workplace</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="partner-email"
              className="block text-xs font-semibold text-[var(--sh-heading)]"
            >
              Work or official contact email
            </label>
            <input
              id="partner-email"
              type="email"
              value={contactEmail}
              onChange={(event) => setContactEmail(event.target.value)}
              placeholder="contact@organisation.org"
              className="w-full rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-3.5 py-2.5 text-sm text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="partner-message"
              className="block text-xs font-semibold text-[var(--sh-heading)]"
            >
              How would you like to collaborate?
            </label>
            <textarea
              id="partner-message"
              rows={3}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Share workshop goals, preferred languages (English, Amharic, Afaan Oromo, Tigrigna), or community size..."
              className="w-full rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-3.5 py-2.5 text-sm text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--sh-blush-text)]"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[var(--sh-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {submitting ? "Sending enquiry..." : "Submit partnership enquiry"}
          </button>
        </form>

        {submittedRecord ? (
          <div
            role="status"
            aria-live="polite"
            className="space-y-1.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] p-4 text-xs text-[var(--sh-sage-text)]"
          >
            <p className="font-bold">
              Partnership enquiry received
            </p>
            <p>
              Thank you — our partnerships team has logged{" "}
              <span className="font-semibold">{submittedRecord.organisationName}</span>{" "}
              and will respond by email.
            </p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
