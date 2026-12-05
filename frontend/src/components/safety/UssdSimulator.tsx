"use client";

import { useState } from "react";
import { recordUssdSessionStep } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockDailyChallenge, getMockLessonBySlug } from "@/lib/mock-data";

type UssdScreenId = "root" | "lesson" | "bystander" | "challenge";

export function UssdSimulator() {
  const { language, t } = useLanguage();
  const [screen, setScreen] = useState<UssdScreenId>("root");
  const [input, setInput] = useState("");

  const lesson = getMockLessonBySlug("what-counts-as-gender-based-violence", language);
  const bystander = getMockLessonBySlug("safe-bystander-the-4-ds", language);
  const challenge = getMockDailyChallenge(language);

  const handleSubmitCode = (code: string) => {
    const trimmed = code.trim();
    if (trimmed === "1") {
      setScreen("lesson");
      void recordUssdSessionStep("1");
    } else if (trimmed === "2") {
      setScreen("bystander");
      void recordUssdSessionStep("2");
    } else if (trimmed === "3") {
      setScreen("challenge");
      void recordUssdSessionStep("3");
    } else if (trimmed === "0") {
      setScreen("root");
      void recordUssdSessionStep("0");
    }
    setInput("");
  };

  const renderBody = () => {
    if (screen === "lesson" && lesson) {
      return [
        lesson.title,
        "",
        lesson.concept.slice(0, 180) + (lesson.concept.length > 180 ? "..." : ""),
        "",
        `0. ${t.nav.home}`,
      ].join("\n");
    }
    if (screen === "bystander" && bystander) {
      return [
        bystander.title,
        "",
        bystander.concept.slice(0, 180) + (bystander.concept.length > 180 ? "..." : ""),
        "",
        `0. ${t.nav.home}`,
      ].join("\n");
    }
    if (screen === "challenge") {
      return [
        `${challenge.dateLabel}: ${challenge.title}`,
        "",
        challenge.actionSteps[0] ?? "",
        "",
        `${challenge.completionCount} ${t.home.dailyChallengeCompletedBy}`,
        `0. ${t.nav.home}`,
      ].join("\n");
    }

    return [
      "*847# — SafeHer (Simulation)",
      "1. " + (lesson?.title ?? "3-minute lesson"),
      "2. " + (bystander?.title ?? "Safe bystander support"),
      "3. " + t.home.dailyChallengeTitle,
      "0. " + t.ussd.resetButton,
    ].join("\n");
  };

  return (
    <div className="mx-auto max-w-sm rounded-[32px] border-2 border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-md">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[var(--sh-body)]">
          {t.ussd.dialCodeLabel}: *847#
        </span>
        <span className="rounded-full bg-[var(--sh-lavender-bg)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--sh-lavender-text)]">
          {t.ussd.badge}
        </span>
      </div>

      {/* Feature-phone style USSD display */}
      <pre
        aria-live="polite"
        className="min-h-[190px] whitespace-pre-wrap rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--sh-heading)]"
      >
        {renderBody()}
      </pre>

      {/* Quick keypad buttons */}
      <div className="mt-4 grid grid-cols-4 gap-2">
        {["1", "2", "3", "0"].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handleSubmitCode(num)}
            className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] py-2 font-mono text-sm font-bold text-[var(--sh-heading)] transition-colors hover:bg-[var(--sh-lavender-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
          >
            {num}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmitCode(input);
        }}
        className="mt-3 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.ussd.inputPlaceholder}
          aria-label={t.ussd.inputPlaceholder}
          className="min-w-0 flex-1 rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] px-3 py-2 text-xs text-[var(--sh-heading)] placeholder:text-[var(--sh-body)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        />
        <button
          type="submit"
          className="rounded-xl bg-[var(--sh-primary)] px-4 py-2 text-xs font-semibold text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          {t.ussd.sendButton}
        </button>
      </form>
    </div>
  );
}
