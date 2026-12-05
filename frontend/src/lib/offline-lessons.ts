import type { Lesson } from "@/lib/types";

export const OFFLINE_LESSONS_KEY = "safeher.offline.lessons.v1";
export const OFFLINE_CHANGE_EVENT = "safeher-offline-change";

const EMPTY_OFFLINE_MAP: Record<string, Lesson> = {};
let cachedRaw: string | null = "__init__";
let cachedMap: Record<string, Lesson> = EMPTY_OFFLINE_MAP;

export function getOfflineLessonsMap(): Record<string, Lesson> {
  if (typeof window === "undefined") {
    return EMPTY_OFFLINE_MAP;
  }
  try {
    const raw = window.localStorage.getItem(OFFLINE_LESSONS_KEY);
    if (raw === cachedRaw) {
      return cachedMap;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedMap = EMPTY_OFFLINE_MAP;
      return cachedMap;
    }
    const parsed = JSON.parse(raw) as Record<string, Lesson>;
    cachedMap = parsed && typeof parsed === "object" ? parsed : EMPTY_OFFLINE_MAP;
    return cachedMap;
  } catch {
    return EMPTY_OFFLINE_MAP;
  }
}

function writeOfflineLessonsMap(next: Record<string, Lesson>): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(OFFLINE_LESSONS_KEY, serialized);
    cachedRaw = serialized;
    cachedMap = next;
  } catch {
    // Ignore storage quota errors.
  }
  window.dispatchEvent(new Event(OFFLINE_CHANGE_EVENT));
}

export function subscribeOfflineLessons(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === OFFLINE_LESSONS_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(OFFLINE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(OFFLINE_CHANGE_EVENT, callback);
  };
}

export function saveLessonOffline(lesson: Lesson): void {
  const current = getOfflineLessonsMap();
  writeOfflineLessonsMap({
    ...current,
    [lesson.slug]: lesson,
  });
}

export function saveAllLessonsOffline(lessons: Lesson[]): void {
  const current = getOfflineLessonsMap();
  const next: Record<string, Lesson> = { ...current };
  for (const lesson of lessons) {
    next[lesson.slug] = lesson;
  }
  writeOfflineLessonsMap(next);
}

export function removeLessonOffline(slug: string): void {
  const current = getOfflineLessonsMap();
  if (!(slug in current)) {
    return;
  }
  const next = { ...current };
  delete next[slug];
  writeOfflineLessonsMap(next);
}

export function getOfflineLessonBySlug(slug: string): Lesson | null {
  const map = getOfflineLessonsMap();
  return map[slug] ?? null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function downloadOfflineLessonsHtml(
  lessons: Lesson[],
  filename: string
): void {
  if (typeof window === "undefined" || lessons.length === 0) {
    return;
  }

  const sections = lessons
    .map((lesson) => {
      const optionsHtml = lesson.question.options
        .map(
          (opt) =>
            `<li><strong>${escapeHtml(opt.text)}</strong><br/><span>${escapeHtml(opt.feedback)}</span></li>`
        )
        .join("");

      return `
      <article style="background:#FFFFFF;border:1px solid #DFD0E4;border-radius:16px;padding:20px;margin-bottom:20px;">
        <p style="font-size:12px;font-weight:700;color:#7D5E91;margin:0 0 6px;">${escapeHtml(lesson.code)} · ${escapeHtml(lesson.topicLabel)} · ${lesson.durationMinutes} min</p>
        <h2 style="color:#3D2B47;margin:0 0 10px;">${escapeHtml(lesson.title)}</h2>
        ${lesson.expertReviewNote ? `<p style="background:#DCE9F4;color:#1B344A;padding:10px;border-radius:10px;font-size:13px;">${escapeHtml(lesson.expertReviewNote)}</p>` : ""}
        <p><strong>Concept:</strong> ${escapeHtml(lesson.concept)}</p>
        <p><strong>Example:</strong> ${escapeHtml(lesson.example)}</p>
        ${lesson.question.prompt ? `<p><strong>Quick check:</strong> ${escapeHtml(lesson.question.prompt)}</p><ul>${optionsHtml}</ul>` : ""}
        <p style="background:#DCE8D8;color:#1F3627;padding:10px;border-radius:10px;"><strong>Takeaway:</strong> ${escapeHtml(lesson.takeaway)}</p>
      </article>`;
    })
    .join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>SafeHer Offline Lesson Pack</title>
</head>
<body style="font-family:system-ui,-apple-system,sans-serif;background:#F8F4F8;color:#3D2B47;max-width:760px;margin:0 auto;padding:20px;line-height:1.6;">
  <header style="margin-bottom:24px;">
    <h1 style="margin:0 0 6px;">SafeHer — Offline Lesson Pack</h1>
    <p style="color:#624C73;margin:0;">Learn. Recognise. Prevent. Self-contained for offline reading with zero trackers.</p>
  </header>
  ${sections}
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function registerOfflineServiceWorker(): void {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return;
  }
  window.navigator.serviceWorker.register("/sw.js").catch(() => {
    // Ignore registration errors in restricted environments.
  });
}
