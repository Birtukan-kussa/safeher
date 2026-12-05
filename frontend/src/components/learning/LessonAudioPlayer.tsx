"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { FileText, Pause, Play, Square, Volume2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { Lesson } from "@/lib/types";

interface LessonAudioPlayerProps {
  lesson: Lesson;
}

const subscribeNoop = () => () => {};

function getSpeechLangTag(language: string): string {
  switch (language) {
    case "am":
      return "am-ET";
    case "om":
      return "om-ET";
    case "ti":
      return "ti-ET";
    default:
      return "en-US";
  }
}

export function LessonAudioPlayer({ lesson }: LessonAudioPlayerProps) {
  const { language, t } = useLanguage();
  const speechSupported = useSyncExternalStore(
    subscribeNoop,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0);
  const [rate, setRate] = useState<0.85 | 1 | 1.15>(1);
  const [scriptOpen, setScriptOpen] = useState(false);
  const cancelledRef = useRef(false);

  const segments = useMemo(
    () =>
      [
        { label: lesson.title, text: lesson.title },
        { label: t.learn.conceptHeading, text: lesson.concept },
        { label: t.learn.exampleHeading, text: lesson.example },
        { label: t.learn.takeawayHeading, text: lesson.takeaway },
      ].filter((item) => item.text.trim().length > 0),
    [
      lesson.title,
      lesson.concept,
      lesson.example,
      lesson.takeaway,
      t.learn.conceptHeading,
      t.learn.exampleHeading,
      t.learn.takeawayHeading,
    ]
  );

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [lesson.id]);

  const speakFromIndex = (startIndex: number, playbackRate: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    cancelledRef.current = false;

    const speakNext = (idx: number) => {
      if (cancelledRef.current || idx >= segments.length) {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveSegmentIndex(0);
        return;
      }
      setActiveSegmentIndex(idx);
      const utterance = new SpeechSynthesisUtterance(segments[idx].text);
      utterance.lang = getSpeechLangTag(language);
      utterance.rate = playbackRate;
      utterance.onend = () => {
        if (!cancelledRef.current) {
          speakNext(idx + 1);
        }
      };
      utterance.onerror = () => {
        setIsPlaying(false);
        setIsPaused(false);
      };
      synth.speak(utterance);
    };

    setIsPlaying(true);
    setIsPaused(false);
    speakNext(startIndex);
  };

  const handlePlayOrPause = () => {
    if (!speechSupported) {
      setScriptOpen(true);
      return;
    }
    const synth = window.speechSynthesis;
    if (isPlaying && !isPaused) {
      synth.pause();
      setIsPaused(true);
      return;
    }
    if (isPlaying && isPaused) {
      synth.resume();
      setIsPaused(false);
      return;
    }
    speakFromIndex(activeSegmentIndex, rate);
  };

  const handleStop = () => {
    cancelledRef.current = true;
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSegmentIndex(0);
  };

  const progressPercent =
    segments.length > 0
      ? Math.round(((activeSegmentIndex + (isPlaying ? 1 : 0)) / segments.length) * 100)
      : 0;

  return (
    <section
      aria-label={t.learn.audioBadge}
      className="space-y-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--sh-lavender-bg)] text-[var(--sh-lavender-text)]">
            <Volume2 size={16} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--sh-primary)]">
              {t.learn.audioBadge}
            </p>
            <p className="text-sm font-semibold text-[var(--sh-heading)]">
              {t.learn.audioHeading}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {([0.85, 1, 1.15] as const).map((speed) => (
            <button
              key={speed}
              type="button"
              onClick={() => {
                setRate(speed);
                if (isPlaying) {
                  speakFromIndex(activeSegmentIndex, speed);
                }
              }}
              aria-pressed={rate === speed}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                rate === speed
                  ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                  : "border border-[var(--sh-border)] bg-[var(--sh-card)] text-[var(--sh-heading)]"
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handlePlayOrPause}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sh-primary)] px-4 py-2 text-xs font-semibold text-[var(--sh-button-text)] transition-colors hover:bg-[var(--sh-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          {isPlaying && !isPaused ? (
            <>
              <Pause size={14} aria-hidden="true" />
              <span>{t.learn.audioPauseButton}</span>
            </>
          ) : (
            <>
              <Play size={14} aria-hidden="true" />
              <span>{t.learn.audioPlayButton}</span>
            </>
          )}
        </button>

        {isPlaying ? (
          <button
            type="button"
            onClick={handleStop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-3.5 py-2 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-blush-bg)] hover:text-[var(--sh-blush-text)]"
          >
            <Square size={12} aria-hidden="true" />
            <span>{t.learn.audioStopButton}</span>
          </button>
        ) : null}

        <button
          type="button"
          aria-expanded={scriptOpen}
          onClick={() => setScriptOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-3.5 py-2 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
        >
          <FileText size={13} aria-hidden="true" />
          <span>{t.learn.audioTranscriptToggle}</span>
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-medium text-[var(--sh-body)]">
          <span>
            {segments[activeSegmentIndex]?.label ?? lesson.title}
          </span>
          <span>
            {activeSegmentIndex + 1} / {segments.length}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--sh-card)]">
          <div
            className="h-full rounded-full bg-[var(--sh-primary)] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {scriptOpen ? (
        <div className="space-y-2 rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card)] p-3.5 text-xs leading-relaxed text-[var(--sh-body)]">
          {segments.map((seg, idx) => (
            <p
              key={seg.label}
              className={
                isPlaying && activeSegmentIndex === idx
                  ? "font-semibold text-[var(--sh-primary)]"
                  : ""
              }
            >
              <strong className="text-[var(--sh-heading)]">{seg.label}:</strong>{" "}
              {seg.text}
            </p>
          ))}
        </div>
      ) : null}
    </section>
  );
}
