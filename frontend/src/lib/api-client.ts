import {
  getMockAdminOverview,
  getMockAssistantReply,
  getMockCommunityPrompts,
  getMockDailyChallenge,
  getMockHomeData,
  getMockLessonBySlug,
  getMockPaths,
  getMockScenarioById,
  getMockScenarios,
} from "@/lib/mock-data";
import type {
  AdminOverview,
  AssistantReply,
  Challenge,
  ChallengeCompletionResult,
  CommunityPost,
  CommunityPrompt,
  HomeData,
  Language,
  LearningPath,
  Lesson,
  LessonCompletionResult,
  LocalLearningProgress,
  Scenario,
  ScenarioAnswerResult,
} from "@/lib/types";

const DEFAULT_API_URL = "http://localhost:4000/api/v1";
const PROGRESS_STORAGE_KEY = "safeher.progress.v1";

export function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/+$/, "");
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: {
    language?: Language;
    [key: string]: unknown;
  };
}

export interface ApiFailure {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export class ApiClientError extends Error {
  code: string;
  status: number;

  constructor(code: string, message: string, status: number) {
    super(message);
    this.name = "ApiClientError";
    this.code = code;
    this.status = status;
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  language?: Language;
}

const EMPTY_PROGRESS: LocalLearningProgress = {
  lastLessonSlug: null,
  completedLessonIds: [],
  completedChallengeIds: [],
};

export function getLocalProgress(): LocalLearningProgress {
  if (typeof window === "undefined") {
    return EMPTY_PROGRESS;
  }
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return EMPTY_PROGRESS;
    }
    const parsed = JSON.parse(raw) as Partial<LocalLearningProgress>;
    return {
      lastLessonSlug:
        typeof parsed.lastLessonSlug === "string" ? parsed.lastLessonSlug : null,
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds.filter((id): id is string => typeof id === "string")
        : [],
      completedChallengeIds: Array.isArray(parsed.completedChallengeIds)
        ? parsed.completedChallengeIds.filter((id): id is string => typeof id === "string")
        : [],
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function saveLocalProgress(next: LocalLearningProgress): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage write errors.
  }
}

export function rememberLastLesson(slug: string): void {
  const current = getLocalProgress();
  if (current.lastLessonSlug === slug) {
    return;
  }
  saveLocalProgress({
    ...current,
    lastLessonSlug: slug,
  });
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<ApiSuccess<T>> {
  const { body, headers, language, ...init } = options;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${getApiBaseUrl()}${normalizedPath}`);

  if (language && !url.searchParams.has("lang")) {
    url.searchParams.set("lang", language);
  }

  const response = await fetch(url.toString(), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(headers ?? {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const payload = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !payload.success) {
    const code = !payload.success ? payload.error.code : "HTTP_ERROR";
    const message = !payload.success
      ? payload.error.message
      : `Request failed with status ${response.status}`;
    throw new ApiClientError(code, message, response.status);
  }

  return payload;
}

async function withMockFallback<T>(
  requestFn: () => Promise<T>,
  fallbackFn: () => T
): Promise<{ data: T; isMock: boolean }> {
  try {
    const data = await requestFn();
    return { data, isMock: false };
  } catch {
    return { data: fallbackFn(), isMock: true };
  }
}

export async function fetchHomeData(
  lang: Language
): Promise<{ data: HomeData; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<HomeData>("/home", { language: lang });
      return res.data;
    },
    () => {
      const progress = getLocalProgress();
      return getMockHomeData(lang, {
        lastLessonSlug: progress.lastLessonSlug,
        extraChallengeCompletions: progress.completedChallengeIds.length,
        challengeCompleted: progress.completedChallengeIds.includes(
          "daily-bystander-check"
        ),
        extraLessonsCompleted: progress.completedLessonIds.length,
      });
    }
  );
}

export async function fetchLearningPaths(
  lang: Language
): Promise<{ data: LearningPath[]; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<LearningPath[]>("/content/paths", {
        language: lang,
      });
      return res.data;
    },
    () => getMockPaths(lang)
  );
}

export async function fetchLessonBySlug(
  slug: string,
  lang: Language
): Promise<{ data: Lesson | null; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<Lesson>(
        `/content/lessons/${encodeURIComponent(slug)}`,
        { language: lang }
      );
      return res.data;
    },
    () => getMockLessonBySlug(slug, lang)
  );
}

export async function completeLesson(
  lessonId: string
): Promise<{ data: LessonCompletionResult; isMock: boolean }> {
  const current = getLocalProgress();
  if (!current.completedLessonIds.includes(lessonId)) {
    saveLocalProgress({
      ...current,
      completedLessonIds: [...current.completedLessonIds, lessonId],
    });
  }

  return withMockFallback(
    async () => {
      const res = await apiRequest<LessonCompletionResult>(
        `/lessons/${encodeURIComponent(lessonId)}/complete`,
        { method: "POST" }
      );
      return res.data;
    },
    () => ({
      lessonId,
      completed: true,
      completedAt: new Date().toISOString(),
    })
  );
}

export async function fetchScenarios(
  lang: Language
): Promise<{ data: Scenario[]; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<Scenario[]>("/scenarios", { language: lang });
      return res.data;
    },
    () => getMockScenarios(lang)
  );
}

export async function fetchScenarioById(
  id: string,
  lang: Language
): Promise<{ data: Scenario | null; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<Scenario>(
        `/scenarios/${encodeURIComponent(id)}`,
        { language: lang }
      );
      return res.data;
    },
    () => getMockScenarioById(id, lang)
  );
}

export async function submitScenarioAnswer(
  scenarioId: string,
  choiceId: string,
  lang: Language
): Promise<{ data: ScenarioAnswerResult | null; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<ScenarioAnswerResult>(
        `/scenarios/${encodeURIComponent(scenarioId)}/answers`,
        {
          method: "POST",
          body: { choiceId },
          language: lang,
        }
      );
      return res.data;
    },
    () => {
      const scenario = getMockScenarioById(scenarioId, lang);
      const choice = scenario?.choices.find((item) => item.id === choiceId);
      if (!choice) {
        return null;
      }
      return {
        scenarioId,
        choiceId,
        isSafeChoice: choice.isSafeChoice,
        feedback: choice.feedback,
        preventionTip: choice.preventionTip,
      };
    }
  );
}

export async function fetchDailyChallenge(
  lang: Language
): Promise<{ data: Challenge; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<Challenge[]>("/challenges", {
        language: lang,
      });
      return res.data[0] ?? getMockDailyChallenge(lang);
    },
    () => {
      const progress = getLocalProgress();
      const completed = progress.completedChallengeIds.includes(
        "daily-bystander-check"
      );
      return getMockDailyChallenge(
        lang,
        progress.completedChallengeIds.length,
        completed
      );
    }
  );
}

export async function completeChallenge(
  challengeId: string,
  lang: Language
): Promise<{ data: ChallengeCompletionResult; isMock: boolean }> {
  const current = getLocalProgress();
  const alreadyCompleted = current.completedChallengeIds.includes(challengeId);
  if (!alreadyCompleted) {
    saveLocalProgress({
      ...current,
      completedChallengeIds: [...current.completedChallengeIds, challengeId],
    });
  }

  return withMockFallback(
    async () => {
      const res = await apiRequest<ChallengeCompletionResult>(
        `/challenges/${encodeURIComponent(challengeId)}/complete`,
        { method: "POST" }
      );
      return res.data;
    },
    () => {
      const updated = getLocalProgress();
      const mock = getMockDailyChallenge(
        lang,
        updated.completedChallengeIds.length,
        true
      );
      return {
        challengeId,
        completionCount: mock.completionCount,
        completed: true,
      };
    }
  );
}

export async function askAssistant(
  message: string,
  lang: Language
): Promise<{ data: AssistantReply; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<AssistantReply>("/assistant/messages", {
        method: "POST",
        body: { message, language: lang },
        language: lang,
      });
      return res.data;
    },
    () => getMockAssistantReply(message, lang)
  );
}

export async function fetchCommunityPrompts(
  lang: Language
): Promise<{ data: CommunityPrompt[]; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<CommunityPrompt[]>("/community/prompts", {
        language: lang,
      });
      return res.data;
    },
    () => getMockCommunityPrompts(lang)
  );
}

export async function submitCommunityPost(
  promptId: string,
  body: string,
  lang: Language
): Promise<{ data: CommunityPost; isMock: boolean }> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<CommunityPost>("/community/posts", {
        method: "POST",
        body: { promptId, body, language: lang },
        language: lang,
      });
      return res.data;
    },
    () => ({
      id: `local-${Date.now()}`,
      promptId,
      body,
      language: lang,
      status: "PENDING_REVIEW",
      createdAt: new Date().toISOString(),
    })
  );
}

export async function fetchAdminOverview(): Promise<{
  data: AdminOverview;
  isMock: boolean;
}> {
  return withMockFallback(
    async () => {
      const res = await apiRequest<AdminOverview>("/admin/overview");
      return res.data;
    },
    () => getMockAdminOverview()
  );
}
