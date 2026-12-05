import {
  getMockDailyChallenge,
  getMockHomeData,
  getMockLessonBySlug,
  getMockPaths,
  getMockScenarioById,
  getMockScenarios,
} from "@/lib/mock-data";
import {
  getStoredAdminSession,
  getStoredAnonymousSession,
  recordApiTelemetry,
  saveAdminSession,
  saveAnonymousSession,
  simCreateCommunityPost,
  simCreatePartnerInquiry,
  simDeleteAnonymousLearner,
  simGetAdminOverview,
  simGetAssistantReply,
  simGetCommunityPosts,
  simGetCommunityPrompts,
  simGetEvents,
  simGetInsightsSnapshot,
  simGetPartnerInquiries,
  simGetSupportServices,
  simLoginAdmin,
  simLogoutAdmin,
  simLogoutAnonymousLearner,
  simModerateCommunityPost,
  simRecordChallengeComplete,
  simRecordLessonComplete,
  simRecordNormsPulse,
  simRecordScenarioAnswer,
  simRecordUssdInteraction,
  simRegisterAnonymousLearner,
  simRestoreAnonymousLearner,
  simSyncAnonymousProgress,
  simUpdatePartnerInquiryStatus,
  simVerifyDirectoryEntry,
} from "@/lib/simulated-backend";
import type {
  AdminOverview,
  AdminSession,
  AnonymousLearnerSession,
  AssistantReply,
  Challenge,
  ChallengeCompletionResult,
  CommunityEvent,
  CommunityPost,
  CommunityPrompt,
  HomeData,
  InsightsSnapshot,
  Language,
  LearningPath,
  Lesson,
  LessonCompletionResult,
  LocalLearningProgress,
  ModerationStatus,
  PartnerInquiryRecord,
  PartnerInquiryStatus,
  Scenario,
  ScenarioAnswerResult,
  SupportServiceCategory,
  SupportServiceEntry,
} from "@/lib/types";
import type { PartnerInquiryInput } from "@/lib/validation";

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
  requireAdminAuth?: boolean;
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
  simSyncAnonymousProgress(next);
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
  const { body, headers, language, requireAdminAuth, ...init } = options;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${getApiBaseUrl()}${normalizedPath}`);

  if (language && !url.searchParams.has("lang")) {
    url.searchParams.set("lang", language);
  }

  const authHeaders: Record<string, string> = {};
  if (requireAdminAuth) {
    const session = getStoredAdminSession();
    if (session?.token) {
      authHeaders.Authorization = `Bearer ${session.token}`;
    }
  }

  const response = await fetch(url.toString(), {
    ...init,
    signal: init.signal ?? AbortSignal.timeout(900),
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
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

async function pauseSimulatedLatency(ms = 90): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function withMockFallback<T>(
  meta: { method: string; endpoint: string; summary: string },
  requestFn: () => Promise<T>,
  fallbackFn: () => T
): Promise<{ data: T; isMock: boolean }> {
  try {
    const data = await requestFn();
    recordApiTelemetry({
      method: meta.method,
      endpoint: meta.endpoint,
      status: 200,
      mode: "live",
      summary: meta.summary,
    });
    return { data, isMock: false };
  } catch (err) {
    if (err instanceof ApiClientError && (err.status === 401 || err.status === 403 || err.status === 400)) {
      recordApiTelemetry({
        method: meta.method,
        endpoint: meta.endpoint,
        status: err.status,
        mode: "live",
        summary: `${meta.summary} (${err.code})`,
      });
      throw err;
    }
    await pauseSimulatedLatency(90);
    const data = fallbackFn();
    recordApiTelemetry({
      method: meta.method,
      endpoint: meta.endpoint,
      status: 200,
      mode: "simulated",
      summary: meta.summary,
    });
    return { data, isMock: true };
  }
}

function requireSimulatedAdminSession(): AdminSession {
  const session = getStoredAdminSession();
  if (!session) {
    throw new ApiClientError(
      "UNAUTHORIZED",
      "Staff or administrator sign-in is required.",
      401
    );
  }
  return session;
}

export function getAdminSession(): AdminSession | null {
  return getStoredAdminSession();
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<{ data: AdminSession; isMock: boolean }> {
  try {
    const res = await apiRequest<AdminSession>("/auth/login", {
      method: "POST",
      body: { email, password },
    });
    const liveSession: AdminSession = { ...res.data, mode: "live" };
    saveAdminSession(liveSession);
    recordApiTelemetry({
      method: "POST",
      endpoint: "/api/v1/auth/login",
      status: 200,
      mode: "live",
      summary: `Staff sign-in (${liveSession.user.role})`,
    });
    return { data: liveSession, isMock: false };
  } catch (err) {
    if (err instanceof ApiClientError && err.status >= 400 && err.status < 500) {
      recordApiTelemetry({
        method: "POST",
        endpoint: "/api/v1/auth/login",
        status: err.status,
        mode: "live",
        summary: "Failed staff sign-in attempt",
      });
      throw err;
    }

    await pauseSimulatedLatency(180);
    const simSession = simLoginAdmin(email, password);
    if (!simSession) {
      recordApiTelemetry({
        method: "POST",
        endpoint: "/api/v1/auth/login",
        status: 401,
        mode: "simulated",
        summary: "Rejected invalid staff credentials",
      });
      throw new ApiClientError(
        "INVALID_CREDENTIALS",
        "Invalid staff email or password.",
        401
      );
    }

    recordApiTelemetry({
      method: "POST",
      endpoint: "/api/v1/auth/login",
      status: 200,
      mode: "simulated",
      summary: `Staff sign-in (${simSession.user.role})`,
    });
    return { data: simSession, isMock: true };
  }
}

export async function logoutAdmin(): Promise<void> {
  const current = getStoredAdminSession();
  if (current?.mode === "live") {
    try {
      await apiRequest<unknown>("/auth/logout", {
        method: "POST",
        requireAdminAuth: true,
      });
    } catch {
      // Clear local session regardless.
    }
  }
  simLogoutAdmin();
  recordApiTelemetry({
    method: "POST",
    endpoint: "/api/v1/auth/logout",
    status: 200,
    mode: current?.mode ?? "simulated",
    summary: "Staff session ended",
  });
}

export async function fetchHomeData(
  lang: Language
): Promise<{ data: HomeData; isMock: boolean }> {
  return withMockFallback(
    { method: "GET", endpoint: `/api/v1/home?lang=${lang}`, summary: "Loaded home feed" },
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
    {
      method: "GET",
      endpoint: `/api/v1/content/paths?lang=${lang}`,
      summary: "Loaded learning paths",
    },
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
    {
      method: "GET",
      endpoint: `/api/v1/content/lessons/${slug}?lang=${lang}`,
      summary: `Loaded lesson ${slug}`,
    },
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
    {
      method: "POST",
      endpoint: `/api/v1/lessons/${lessonId}/complete`,
      summary: `Recorded completion for ${lessonId}`,
    },
    async () => {
      const res = await apiRequest<LessonCompletionResult>(
        `/lessons/${encodeURIComponent(lessonId)}/complete`,
        { method: "POST" }
      );
      return res.data;
    },
    () => {
      simRecordLessonComplete();
      return {
        lessonId,
        completed: true,
        completedAt: new Date().toISOString(),
      };
    }
  );
}

export async function fetchScenarios(
  lang: Language
): Promise<{ data: Scenario[]; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/scenarios?lang=${lang}`,
      summary: "Loaded practice scenarios",
    },
    async () => {
      const res = await apiRequest<Scenario[]>("/scenarios", { language: lang });
      return res.data;
    },
    () => getMockScenarios()
  );
}

export async function fetchScenarioById(
  id: string,
  lang: Language
): Promise<{ data: Scenario | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/scenarios/${id}?lang=${lang}`,
      summary: `Loaded scenario ${id}`,
    },
    async () => {
      const res = await apiRequest<Scenario>(
        `/scenarios/${encodeURIComponent(id)}`,
        { language: lang }
      );
      return res.data;
    },
    () => getMockScenarioById(id)
  );
}

export async function submitScenarioAnswer(
  scenarioId: string,
  choiceId: string,
  lang: Language
): Promise<{ data: ScenarioAnswerResult | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/scenarios/${scenarioId}/answers`,
      summary: `Submitted choice for ${scenarioId}`,
    },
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
      const scenario = getMockScenarioById(scenarioId);
      const choice = scenario?.choices.find((item) => item.id === choiceId);
      if (!choice) {
        return null;
      }
      simRecordScenarioAnswer();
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
    {
      method: "GET",
      endpoint: `/api/v1/challenges?lang=${lang}`,
      summary: "Loaded daily challenge",
    },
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
    {
      method: "POST",
      endpoint: `/api/v1/challenges/${challengeId}/complete`,
      summary: `Recorded challenge ${challengeId}`,
    },
    async () => {
      const res = await apiRequest<ChallengeCompletionResult>(
        `/challenges/${encodeURIComponent(challengeId)}/complete`,
        { method: "POST" }
      );
      return res.data;
    },
    () => {
      simRecordChallengeComplete();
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
    {
      method: "POST",
      endpoint: "/api/v1/assistant/messages",
      summary: "Queried approved Ask SafeHer guide set",
    },
    async () => {
      const res = await apiRequest<AssistantReply>("/assistant/messages", {
        method: "POST",
        body: { message, language: lang },
        language: lang,
      });
      return res.data;
    },
    () => simGetAssistantReply(message, lang)
  );
}

export async function fetchCommunityPrompts(
  lang: Language
): Promise<{ data: CommunityPrompt[]; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/community/prompts?lang=${lang}`,
      summary: "Loaded community prompts",
    },
    async () => {
      const res = await apiRequest<CommunityPrompt[]>("/community/prompts", {
        language: lang,
      });
      return res.data;
    },
    () => simGetCommunityPrompts(lang)
  );
}

export async function fetchApprovedCommunityPosts(): Promise<{
  data: CommunityPost[];
  isMock: boolean;
}> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/community/posts?status=APPROVED",
      summary: "Loaded moderator-approved reflections",
    },
    async () => {
      const res = await apiRequest<CommunityPost[]>(
        "/community/posts?status=APPROVED"
      );
      return res.data;
    },
    () => simGetCommunityPosts("APPROVED")
  );
}

export async function submitCommunityPost(
  promptId: string,
  body: string,
  lang: Language
): Promise<{ data: CommunityPost; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: "/api/v1/community/posts",
      summary: "Queued community reflection as PENDING_REVIEW",
    },
    async () => {
      const res = await apiRequest<CommunityPost>("/community/posts", {
        method: "POST",
        body: { promptId, body, language: lang },
        language: lang,
      });
      return res.data;
    },
    () => simCreateCommunityPost(promptId, body, lang)
  );
}

export async function fetchSupportServices(filters?: {
  query?: string;
  region?: string;
  category?: SupportServiceCategory | "all";
}): Promise<{ data: SupportServiceEntry[]; isMock: boolean }> {
  const params = new URLSearchParams();
  if (filters?.query) {
    params.set("q", filters.query);
  }
  if (filters?.region && filters.region !== "all") {
    params.set("region", filters.region);
  }
  if (filters?.category && filters.category !== "all") {
    params.set("category", filters.category);
  }
  const qs = params.toString();

  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/services${qs ? `?${qs}` : ""}`,
      summary: "Queried verified support directory",
    },
    async () => {
      const res = await apiRequest<SupportServiceEntry[]>(
        `/services${qs ? `?${qs}` : ""}`
      );
      return res.data;
    },
    () => simGetSupportServices(filters)
  );
}

export async function fetchEvents(): Promise<{
  data: CommunityEvent[];
  isMock: boolean;
}> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/events",
      summary: "Loaded community training events",
    },
    async () => {
      const res = await apiRequest<CommunityEvent[]>("/events");
      return res.data;
    },
    () => simGetEvents()
  );
}

export async function submitPartnerInquiry(
  input: PartnerInquiryInput
): Promise<{ data: PartnerInquiryRecord; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: "/api/v1/partner-inquiries",
      summary: `Created partner inquiry for ${input.organisationName}`,
    },
    async () => {
      const res = await apiRequest<PartnerInquiryRecord>("/partner-inquiries", {
        method: "POST",
        body: input,
      });
      return res.data;
    },
    () => simCreatePartnerInquiry(input)
  );
}

export async function recordNormsPulseCheck(
  phase: "before" | "after"
): Promise<{ data: { recorded: boolean; totalInBrowser: number }; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: "/api/v1/norms-pulse/responses",
      summary: `Logged anonymous Norms Pulse (${phase}) indicator`,
    },
    async () => {
      const res = await apiRequest<{ recorded: boolean; totalInBrowser: number }>(
        "/norms-pulse/responses",
        { method: "POST", body: { phase } }
      );
      return res.data;
    },
    () => ({
      recorded: true,
      totalInBrowser: simRecordNormsPulse(),
    })
  );
}

export async function recordUssdSessionStep(
  dialPath: string
): Promise<{ data: { recorded: boolean; steps: number }; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: "/api/v1/ussd/session",
      summary: `Simulated USSD screen (${dialPath || "menu"})`,
    },
    async () => {
      const res = await apiRequest<{ recorded: boolean; steps: number }>(
        "/ussd/session",
        { method: "POST", body: { dialPath } }
      );
      return res.data;
    },
    () => ({
      recorded: true,
      steps: simRecordUssdInteraction(),
    })
  );
}

export async function fetchAdminOverview(): Promise<{
  data: AdminOverview;
  isMock: boolean;
}> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/admin/overview",
      summary: "Loaded admin metrics overview",
    },
    async () => {
      const res = await apiRequest<AdminOverview>("/admin/overview", {
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simGetAdminOverview()
  );
}

export async function fetchAdminModerationQueue(): Promise<{
  data: CommunityPost[];
  isMock: boolean;
}> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/admin/community/posts",
      summary: "Loaded community moderation queue",
    },
    async () => {
      const res = await apiRequest<CommunityPost[]>("/admin/community/posts", {
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simGetCommunityPosts()
  );
}

export async function moderateCommunityPost(
  postId: string,
  status: ModerationStatus
): Promise<{ data: CommunityPost | null; isMock: boolean }> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "PATCH",
      endpoint: `/api/v1/admin/community/posts/${postId}`,
      summary: `Marked post ${postId} as ${status}`,
    },
    async () => {
      const res = await apiRequest<CommunityPost>(
        `/admin/community/posts/${encodeURIComponent(postId)}`,
        {
          method: "PATCH",
          body: { status },
          requireAdminAuth: true,
        }
      );
      return res.data;
    },
    () => simModerateCommunityPost(postId, status)
  );
}

export async function fetchAdminPartnerInquiries(): Promise<{
  data: PartnerInquiryRecord[];
  isMock: boolean;
}> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/admin/partner-inquiries",
      summary: "Loaded partner enquiries pipeline",
    },
    async () => {
      const res = await apiRequest<PartnerInquiryRecord[]>(
        "/admin/partner-inquiries",
        { requireAdminAuth: true }
      );
      return res.data;
    },
    () => simGetPartnerInquiries()
  );
}

export async function updatePartnerInquiryStatus(
  id: string,
  status: PartnerInquiryStatus
): Promise<{ data: PartnerInquiryRecord | null; isMock: boolean }> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "PATCH",
      endpoint: `/api/v1/admin/partner-inquiries/${id}`,
      summary: `Updated inquiry ${id} to ${status}`,
    },
    async () => {
      const res = await apiRequest<PartnerInquiryRecord>(
        `/admin/partner-inquiries/${encodeURIComponent(id)}`,
        {
          method: "PATCH",
          body: { status },
          requireAdminAuth: true,
        }
      );
      return res.data;
    },
    () => simUpdatePartnerInquiryStatus(id, status)
  );
}

export async function verifyDirectoryEntry(
  id: string
): Promise<{ data: SupportServiceEntry | null; isMock: boolean }> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/admin/services/${id}/verify`,
      summary: `Verified directory record ${id}`,
    },
    async () => {
      const res = await apiRequest<SupportServiceEntry>(
        `/admin/services/${encodeURIComponent(id)}/verify`,
        {
          method: "POST",
          requireAdminAuth: true,
        }
      );
      return res.data;
    },
    () => simVerifyDirectoryEntry(id)
  );
}

export async function fetchInsightsSnapshot(
  lang: Language
): Promise<{ data: InsightsSnapshot; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/insights?lang=${lang}`,
      summary: "Loaded verified statistics and learning insights",
    },
    async () => {
      const res = await apiRequest<InsightsSnapshot>("/insights", {
        language: lang,
      });
      return res.data;
    },
    () => simGetInsightsSnapshot()
  );
}

export function getAnonymousSession(): AnonymousLearnerSession | null {
  return getStoredAnonymousSession();
}

export async function registerAnonymousLearner(
  alias: string,
  pin: string
): Promise<{ data: AnonymousLearnerSession; isMock: boolean }> {
  const currentProgress = getLocalProgress();
  try {
    const res = await apiRequest<AnonymousLearnerSession>(
      "/auth/register-anonymous",
      {
        method: "POST",
        body: { alias, pin, progress: currentProgress },
      }
    );
    saveAnonymousSession(res.data);
    return { data: res.data, isMock: false };
  } catch (err) {
    if (err instanceof ApiClientError && err.status >= 400 && err.status < 500) {
      throw err;
    }
    await pauseSimulatedLatency(140);
    const result = simRegisterAnonymousLearner(alias, pin, currentProgress);
    if ("conflict" in result) {
      throw new ApiClientError(
        "ALIAS_TAKEN",
        "That anonymous nickname is already in use. Please try another or generate one.",
        409
      );
    }
    return { data: result, isMock: true };
  }
}

export async function restoreAnonymousLearner(
  identifier: string,
  pin: string
): Promise<{ data: AnonymousLearnerSession; isMock: boolean }> {
  try {
    const res = await apiRequest<{
      session: AnonymousLearnerSession;
      progress?: LocalLearningProgress;
    }>("/auth/restore-anonymous", {
      method: "POST",
      body: { identifier, pin },
    });
    saveAnonymousSession(res.data.session);
    if (res.data.progress) {
      saveLocalProgress(res.data.progress);
    }
    return { data: res.data.session, isMock: false };
  } catch (err) {
    if (err instanceof ApiClientError && err.status >= 400 && err.status < 500) {
      throw err;
    }
    await pauseSimulatedLatency(140);
    const restored = simRestoreAnonymousLearner(identifier, pin);
    if (!restored) {
      throw new ApiClientError(
        "INVALID_PASS",
        "Could not match that alias/recovery code and passcode.",
        401
      );
    }
    saveLocalProgress(restored.progress);
    return { data: restored.session, isMock: true };
  }
}

export async function logoutAnonymousLearner(): Promise<void> {
  try {
    await apiRequest<unknown>("/auth/logout-learner", { method: "POST" });
  } catch {
    // Proceed with local sign-out.
  }
  simLogoutAnonymousLearner();
}

export async function deleteAnonymousLearner(): Promise<void> {
  try {
    await apiRequest<unknown>("/auth/anonymous", { method: "DELETE" });
  } catch {
    // Proceed with local removal.
  }
  simDeleteAnonymousLearner();
}
