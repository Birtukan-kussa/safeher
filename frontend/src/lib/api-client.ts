import {
  getMockDailyChallenge,
  getMockHomeData,
  getMockLessonBySlug,
  getMockPaths,
  getMockScenarioById,
  getMockScenarios,
} from "@/lib/mock-data";
import { getOfflineLessonBySlug } from "@/lib/offline-lessons";
import {
  getStoredAdminSession,
  getStoredAnonymousSession,
  recordApiTelemetry,
  saveAdminSession,
  saveAnonymousSession,
  simAssignUserRole,
  simCreateCommunityPost,
  simCreatePartnerInquiry,
  simCreateReport,
  simCreateUser,
  simDeleteAnonymousLearner,
  simGetAchievements,
  simGetAdminOverview,
  simGetAssistantReply,
  simGetChallengeRooms,
  simGetCommunityAlias,
  simGetCommunityPosts,
  simGetCommunityPrompts,
  simGetContentCategories,
  simGetEvents,
  simGetFeaturedContent,
  simGetHomepageBanners,
  simGetInsightsSnapshot,
  simGetLearningProgressSummary,
  simGetNotifications,
  simGetPartnerInquiries,
  simGetPermissions,
  simGetPostReactionCount,
  simGetQuizById,
  simGetQuizzes,
  simGetReports,
  simGetRoles,
  simGetSupportServices,
  simGetUsers,
  simLoginAdmin,
  simLogoutAdmin,
  simLogoutAnonymousLearner,
  simMarkAllNotificationsRead,
  simMarkNotificationRead,
  simModerateCommunityPost,
  simRecordChallengeComplete,
  simRecordLessonComplete,
  simRecordNormsPulse,
  simRecordScenarioAnswer,
  simRecordUssdInteraction,
  simRegisterAnonymousLearner,
  simRespondScenarioAttempt,
  simRestoreAnonymousLearner,
  simSaveQuizAnswers,
  simStartQuizAttempt,
  simStartScenarioAttempt,
  simSubmitQuizAttempt,
  simSyncAnonymousProgress,
  simTogglePostReaction,
  simUpdateCommunityAlias,
  simUpdatePartnerInquiryStatus,
  simUpdateUserStatus,
  simVerifyDirectoryEntry,
} from "@/lib/simulated-backend";
import type {
  AdminOverview,
  AdminSession,
  AdminUser,
  AnonymousLearnerSession,
  ApiHealthStatus,
  ApiReadinessStatus,
  AssistantReply,
  BackendPermission,
  BackendRole,
  BackendUserProfile,
  Challenge,
  ChallengeCompletionResult,
  CommunityEvent,
  CommunityPost,
  CommunityPrompt,
  ContentCategoryDto,
  FeaturedContentDto,
  HomeData,
  HomepageBannerDto,
  InsightsSnapshot,
  Language,
  LearningPath,
  LearningProgressSummaryDto,
  Lesson,
  LessonCompletionResult,
  LocalLearningProgress,
  ModerationStatus,
  PartnerInquiryRecord,
  PartnerInquiryStatus,
  QuizAttemptDto,
  QuizAttemptResultDto,
  QuizSummaryDto,
  Scenario,
  ScenarioAnswerResult,
  ScenarioAttemptDto,
  SupportServiceCategory,
  SupportServiceEntry,
} from "@/lib/types";
import type { PartnerInquiryInput } from "@/lib/validation";

const DEFAULT_API_URL = "https://safeher-backend-l0v5.onrender.com/api/v1";
const PROGRESS_STORAGE_KEY = "safeher.progress.v1";

export function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/+$/, "");
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  error?: null;
  meta?: {
    language?: Language;
    [key: string]: unknown;
  };
}

export interface ApiFailure {
  success: false;
  data?: null;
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
  useLearnerAuth?: boolean;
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

function isSimulatedToken(token: string | undefined): boolean {
  return Boolean(token && (token.startsWith("sim-jwt-") || token.startsWith("anon-jwt-")));
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<ApiSuccess<T>> {
  const { body, headers, language, requireAdminAuth, useLearnerAuth, ...init } =
    options;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${getApiBaseUrl()}${normalizedPath}`);

  if (language && !url.searchParams.has("lang")) {
    url.searchParams.set("lang", language);
  }

  const authHeaders: Record<string, string> = {};
  const adminSession = getStoredAdminSession();
  const anonSession = getStoredAnonymousSession();

  if (requireAdminAuth && adminSession?.token && !isSimulatedToken(adminSession.token)) {
    authHeaders.Authorization = `Bearer ${adminSession.token}`;
  } else if (useLearnerAuth) {
    const token =
      (!isSimulatedToken(anonSession?.token) && anonSession?.token) ||
      (!isSimulatedToken(adminSession?.token) && adminSession?.token) ||
      "";
    if (token) {
      authHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(url.toString(), {
    ...init,
    signal: init.signal ?? AbortSignal.timeout(3500),
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...(headers ?? {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const payload = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !payload.success) {
    const code = !payload.success && payload.error ? payload.error.code : "HTTP_ERROR";
    const message =
      !payload.success && payload.error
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
  meta: {
    method: string;
    endpoint: string;
    summary: string;
    strictClientErrors?: boolean;
  },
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
    if (
      meta.strictClientErrors &&
      err instanceof ApiClientError &&
      (err.status === 400 || err.status === 401 || err.status === 403)
    ) {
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

// --- Health & Readiness ---

export async function fetchApiHealth(): Promise<{
  data: ApiHealthStatus;
  isMock: boolean;
}> {
  return withMockFallback(
    { method: "GET", endpoint: "/api/v1/health", summary: "Checked API liveness" },
    async () => {
      const res = await apiRequest<ApiHealthStatus>("/health");
      return res.data;
    },
    () => ({ status: "offline", service: "safeher-backend" })
  );
}

export async function fetchApiReadiness(): Promise<{
  data: ApiReadinessStatus;
  isMock: boolean;
}> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/health/ready",
      summary: "Checked API & database readiness",
    },
    async () => {
      const res = await apiRequest<ApiReadinessStatus>("/health/ready");
      return res.data;
    },
    () => ({
      status: "degraded",
      apiPrefix: "/api/v1",
      database: { status: "error", configured: true, connected: false },
    })
  );
}

// --- Authentication ---

export function getAdminSession(): AdminSession | null {
  return getStoredAdminSession();
}

function normalizeAuthPayload(
  rawData: unknown,
  fallbackIdentifier: string
): AdminSession {
  const obj = (rawData ?? {}) as Record<string, unknown>;
  const tokens = (obj.tokens ?? {}) as Record<string, unknown>;
  const token =
    (typeof obj.accessToken === "string" && obj.accessToken) ||
    (typeof obj.token === "string" && obj.token) ||
    (typeof tokens.accessToken === "string" && tokens.accessToken) ||
    "";
  const rawUser = (obj.user ?? {}) as Record<string, unknown>;
  const roles = Array.isArray(rawUser.roles)
    ? (rawUser.roles as Array<Record<string, unknown>>)
    : [];
  const roleCode =
    (typeof roles[0]?.code === "string" && roles[0].code.toUpperCase()) ||
    (typeof rawUser.role === "string" && rawUser.role.toUpperCase()) ||
    "ADMIN";

  const user: AdminUser = {
    id: String(rawUser.id ?? "staff-live"),
    name:
      (typeof rawUser.displayName === "string" && rawUser.displayName) ||
      (typeof rawUser.name === "string" && rawUser.name) ||
      fallbackIdentifier,
    email:
      (typeof rawUser.email === "string" && rawUser.email) || fallbackIdentifier,
    role:
      roleCode === "MODERATOR" ||
      roleCode === "PARTNERSHIP_MANAGER" ||
      roleCode === "CONTENT_EDITOR"
        ? roleCode
        : "ADMIN",
    roleLabel:
      (typeof roles[0]?.name === "string" && roles[0].name) || "Administrator",
  };

  return {
    token,
    user,
    signedInAt: new Date().toISOString(),
    mode: "live",
  };
}

export async function loginAdmin(
  identifier: string,
  password: string
): Promise<{ data: AdminSession; isMock: boolean }> {
  try {
    const res = await apiRequest<unknown>("/auth/login", {
      method: "POST",
      body: { identifier, password },
    });
    const liveSession = normalizeAuthPayload(res.data, identifier);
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
    const simSession = simLoginAdmin(identifier, password);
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
        "Invalid staff identifier or password.",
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

export async function registerBackendUser(payload: {
  displayName: string;
  email: string;
  password: string;
}): Promise<{ data: BackendUserProfile; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: "/api/v1/auth/register",
      summary: "Registered public user",
    },
    async () => {
      const res = await apiRequest<BackendUserProfile>("/auth/register", {
        method: "POST",
        body: payload,
      });
      return res.data;
    },
    () =>
      simCreateUser({
        displayName: payload.displayName,
        email: payload.email,
      })
  );
}

export async function fetchAuthMe(): Promise<{
  data: BackendUserProfile | null;
  isMock: boolean;
}> {
  return withMockFallback(
    { method: "GET", endpoint: "/api/v1/auth/me", summary: "Fetched current user" },
    async () => {
      const res = await apiRequest<BackendUserProfile>("/auth/me", {
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => {
      const session = getStoredAdminSession();
      if (!session) return null;
      return {
        id: 1,
        displayName: session.user.name,
        email: session.user.email,
        status: "active",
      };
    }
  );
}

export async function changeBackendPassword(
  currentPassword: string,
  newPassword: string
): Promise<{ data: { updated: boolean }; isMock: boolean }> {
  return withMockFallback(
    {
      method: "PATCH",
      endpoint: "/api/v1/auth/change-password",
      summary: "Changed account password",
    },
    async () => {
      await apiRequest<unknown>("/auth/change-password", {
        method: "PATCH",
        body: { currentPassword, newPassword },
        requireAdminAuth: true,
      });
      return { updated: true };
    },
    () => ({ updated: true })
  );
}

export async function refreshAuthSession(refreshToken: string): Promise<void> {
  await apiRequest<unknown>("/auth/refresh", {
    method: "POST",
    body: { refreshToken },
  });
}

export async function requestPasswordReset(email: string): Promise<void> {
  await apiRequest<unknown>("/auth/forgot-password", {
    method: "POST",
    body: { email },
  });
}

export async function resetPasswordWithToken(
  token: string,
  newPassword: string
): Promise<void> {
  await apiRequest<unknown>("/auth/reset-password", {
    method: "POST",
    body: { token, newPassword },
  });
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

// --- Users, Profile & Preferences ---

export async function fetchMyProfile(): Promise<{
  data: BackendUserProfile | null;
  isMock: boolean;
}> {
  return withMockFallback(
    { method: "GET", endpoint: "/api/v1/users/me", summary: "Loaded profile" },
    async () => {
      const res = await apiRequest<BackendUserProfile>("/users/me", {
        useLearnerAuth: true,
      });
      return res.data;
    },
    () => {
      const anon = getStoredAnonymousSession();
      if (anon) {
        return {
          id: 0,
          displayName: anon.alias,
          status: "active",
        };
      }
      return null;
    }
  );
}

export async function updateMyProfile(payload: {
  displayName: string;
}): Promise<{ data: BackendUserProfile; isMock: boolean }> {
  return withMockFallback(
    { method: "PATCH", endpoint: "/api/v1/users/me", summary: "Updated profile" },
    async () => {
      const res = await apiRequest<BackendUserProfile>("/users/me", {
        method: "PATCH",
        body: payload,
        useLearnerAuth: true,
      });
      return res.data;
    },
    () => ({
      id: 0,
      displayName: payload.displayName,
      status: "active",
    })
  );
}

export async function updateMyPreferences(prefs: {
  languageCode?: Language;
  captionsEnabled?: boolean;
}): Promise<void> {
  const hasToken =
    Boolean(getStoredAdminSession()?.token) ||
    Boolean(getStoredAnonymousSession()?.token);
  if (!hasToken) {
    return;
  }
  try {
    await apiRequest<unknown>("/users/me/preferences", {
      method: "PATCH",
      body: prefs,
      useLearnerAuth: true,
    });
  } catch {
    // Non-blocking preference sync.
  }
}

export async function fetchUsers(): Promise<{
  data: BackendUserProfile[];
  isMock: boolean;
}> {
  requireSimulatedAdminSession();
  return withMockFallback(
    { method: "GET", endpoint: "/api/v1/users", summary: "Listed platform users" },
    async () => {
      const res = await apiRequest<BackendUserProfile[]>("/users", {
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simGetUsers()
  );
}

export async function createUserAsAdmin(payload: {
  displayName: string;
  email: string;
  password: string;
}): Promise<{ data: BackendUserProfile; isMock: boolean }> {
  requireSimulatedAdminSession();
  return withMockFallback(
    { method: "POST", endpoint: "/api/v1/users", summary: "Created user as admin" },
    async () => {
      const res = await apiRequest<BackendUserProfile>("/users", {
        method: "POST",
        body: payload,
        requireAdminAuth: true,
      });
      return res.data;
    },
    () =>
      simCreateUser({
        displayName: payload.displayName,
        email: payload.email,
      })
  );
}

export async function fetchUserById(
  id: number
): Promise<{ data: BackendUserProfile | null; isMock: boolean }> {
  requireSimulatedAdminSession();
  return withMockFallback(
    { method: "GET", endpoint: `/api/v1/users/${id}`, summary: "Loaded user" },
    async () => {
      const res = await apiRequest<BackendUserProfile>(`/users/${id}`, {
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simGetUsers().find((u) => u.id === id) ?? null
  );
}

export async function updateUserById(
  id: number,
  payload: { displayName?: string }
): Promise<{ data: BackendUserProfile | null; isMock: boolean }> {
  requireSimulatedAdminSession();
  return withMockFallback(
    { method: "PATCH", endpoint: `/api/v1/users/${id}`, summary: "Updated user" },
    async () => {
      const res = await apiRequest<BackendUserProfile>(`/users/${id}`, {
        method: "PATCH",
        body: payload,
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simGetUsers().find((u) => u.id === id) ?? null
  );
}

export async function updateUserStatus(
  id: number,
  status: "active" | "suspended"
): Promise<{ data: BackendUserProfile | null; isMock: boolean }> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "PATCH",
      endpoint: `/api/v1/users/${id}/status`,
      summary: `Changed user ${id} status to ${status}`,
    },
    async () => {
      const res = await apiRequest<BackendUserProfile>(`/users/${id}/status`, {
        method: "PATCH",
        body: { status },
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simUpdateUserStatus(id, status)
  );
}

export async function fetchRoles(): Promise<{
  data: BackendRole[];
  isMock: boolean;
}> {
  requireSimulatedAdminSession();
  return withMockFallback(
    { method: "GET", endpoint: "/api/v1/users/roles", summary: "Listed roles" },
    async () => {
      const res = await apiRequest<BackendRole[]>("/users/roles", {
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simGetRoles()
  );
}

export async function fetchPermissions(): Promise<{
  data: BackendPermission[];
  isMock: boolean;
}> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/users/permissions",
      summary: "Listed permissions",
    },
    async () => {
      const res = await apiRequest<BackendPermission[]>("/users/permissions", {
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simGetPermissions()
  );
}

export async function assignUserRole(
  userId: number,
  roleId: number
): Promise<{ data: BackendUserProfile | null; isMock: boolean }> {
  requireSimulatedAdminSession();
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/users/${userId}/roles`,
      summary: `Assigned role ${roleId} to user ${userId}`,
    },
    async () => {
      const res = await apiRequest<BackendUserProfile>(`/users/${userId}/roles`, {
        method: "POST",
        body: { roleId },
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simAssignUserRole(userId, roleId)
  );
}

export async function removeUserRole(
  userId: number,
  roleId: number
): Promise<void> {
  requireSimulatedAdminSession();
  try {
    await apiRequest<unknown>(`/users/${userId}/roles/${roleId}`, {
      method: "DELETE",
      requireAdminAuth: true,
    });
  } catch {
    // Graceful fallback.
  }
}

export async function replaceRolePermissions(
  roleId: number,
  permissionIds: number[]
): Promise<void> {
  requireSimulatedAdminSession();
  try {
    await apiRequest<unknown>(`/users/roles/${roleId}/permissions`, {
      method: "PUT",
      body: { permissionIds },
      requireAdminAuth: true,
    });
  } catch {
    // Graceful fallback.
  }
}

// --- Homepage & Banners ---

export async function fetchHomeData(
  lang: Language
): Promise<{ data: HomeData; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/homepage?lang=${lang}`,
      summary: "Loaded homepage content",
    },
    async () => {
      const res = await apiRequest<HomeData>("/homepage", { language: lang });
      const d = res.data as Partial<HomeData> | null | undefined;
      if (
        d &&
        d.featuredLesson?.slug &&
        d.dailyChallenge?.id &&
        d.featuredScenario?.id &&
        d.featuredVideo?.id &&
        d.impactSnapshot
      ) {
        return d as HomeData;
      }
      const progress = getLocalProgress();
      return getMockHomeData(lang, {
        lastLessonSlug: progress.lastLessonSlug,
        extraChallengeCompletions: progress.completedChallengeIds.length,
        challengeCompleted: progress.completedChallengeIds.includes(
          "daily-bystander-check"
        ),
        extraLessonsCompleted: progress.completedLessonIds.length,
      });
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

export async function fetchHomepageBanners(
  lang: Language
): Promise<{ data: HomepageBannerDto[]; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/homepage/banners?lang=${lang}`,
      summary: "Loaded homepage banners",
    },
    async () => {
      const res = await apiRequest<HomepageBannerDto[]>("/homepage/banners", {
        language: lang,
        requireAdminAuth: true,
      });
      return res.data;
    },
    () => simGetHomepageBanners()
  );
}

export async function createHomepageBanner(payload: {
  code: string;
  translations: Array<{ languageCode: string; headline: string }>;
}): Promise<HomepageBannerDto | null> {
  try {
    const res = await apiRequest<HomepageBannerDto>("/homepage/banners", {
      method: "POST",
      body: payload,
      requireAdminAuth: true,
    });
    return res.data;
  } catch {
    return null;
  }
}

export async function updateHomepageBanner(
  id: number,
  payload: Record<string, unknown>
): Promise<HomepageBannerDto | null> {
  try {
    const res = await apiRequest<HomepageBannerDto>(`/homepage/banners/${id}`, {
      method: "PATCH",
      body: payload,
      requireAdminAuth: true,
    });
    return res.data;
  } catch {
    return null;
  }
}

export async function archiveHomepageBanner(id: number): Promise<void> {
  try {
    await apiRequest<unknown>(`/homepage/banners/${id}`, {
      method: "DELETE",
      requireAdminAuth: true,
    });
  } catch {
    // Graceful fallback.
  }
}

export async function fetchFeaturedContent(): Promise<{
  data: FeaturedContentDto[];
  isMock: boolean;
}> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/homepage/featured-content",
      summary: "Loaded featured lessons",
    },
    async () => {
      const res = await apiRequest<FeaturedContentDto[]>(
        "/homepage/featured-content"
      );
      return res.data;
    },
    () => simGetFeaturedContent()
  );
}

export async function addFeaturedLesson(payload: {
  lessonId: number;
  sequenceNo: number;
}): Promise<void> {
  await apiRequest<unknown>("/homepage/featured-content", {
    method: "POST",
    body: payload,
    requireAdminAuth: true,
  });
}

export async function updateFeaturedLesson(
  id: number,
  payload: { sequenceNo: number }
): Promise<void> {
  await apiRequest<unknown>(`/homepage/featured-content/${id}`, {
    method: "PATCH",
    body: payload,
    requireAdminAuth: true,
  });
}

export async function removeFeaturedLesson(id: number): Promise<void> {
  await apiRequest<unknown>(`/homepage/featured-content/${id}`, {
    method: "DELETE",
    requireAdminAuth: true,
  });
}

// --- Content Categories, Modules, Lessons & Progress ---

export async function fetchContentCategories(
  lang: Language
): Promise<{ data: ContentCategoryDto[]; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/content/categories?lang=${lang}`,
      summary: "Loaded content categories",
    },
    async () => {
      const res = await apiRequest<ContentCategoryDto[]>("/content/categories", {
        language: lang,
      });
      return res.data;
    },
    () => simGetContentCategories(lang)
  );
}

export async function fetchLearningPaths(
  lang: Language
): Promise<{ data: LearningPath[]; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/learning/modules?lang=${lang}`,
      summary: "Loaded published learning modules",
    },
    async () => {
      const res = await apiRequest<LearningPath[]>("/learning/modules", {
        language: lang,
      });
      return Array.isArray(res.data) && res.data.length > 0 && "lessons" in res.data[0]
        ? res.data
        : getMockPaths(lang);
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
      endpoint: `/api/v1/learning/lessons/${slug}?lang=${lang}`,
      summary: `Loaded lesson ${slug}`,
    },
    async () => {
      const res = await apiRequest<Lesson>(
        `/learning/lessons/${encodeURIComponent(slug)}`,
        { language: lang }
      );
      const d = res.data as Partial<Lesson> | null | undefined;
      if (d && typeof d.slug === "string" && typeof d.concept === "string" && d.question?.options) {
        return d as Lesson;
      }
      return getOfflineLessonBySlug(slug) ?? getMockLessonBySlug(slug, lang);
    },
    () => getOfflineLessonBySlug(slug) ?? getMockLessonBySlug(slug, lang)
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
      endpoint: `/api/v1/learning/lessons/${lessonId}/progress`,
      summary: `Recorded progress for ${lessonId}`,
    },
    async () => {
      const numericId = /^L(\d+)$/i.test(lessonId)
        ? lessonId.replace(/^L/i, "")
        : lessonId;
      const res = await apiRequest<LessonCompletionResult>(
        `/learning/lessons/${encodeURIComponent(numericId)}/progress`,
        {
          method: "POST",
          body: { status: "completed", lastPositionSeconds: 180 },
          useLearnerAuth: true,
        }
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

export async function fetchLearningProgressSummary(): Promise<{
  data: LearningProgressSummaryDto;
  isMock: boolean;
}> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: "/api/v1/learning/progress/summary",
      summary: "Loaded learning progress summary",
    },
    async () => {
      const res = await apiRequest<LearningProgressSummaryDto>(
        "/learning/progress/summary",
        { useLearnerAuth: true }
      );
      return res.data;
    },
    () => simGetLearningProgressSummary(getLocalProgress().completedLessonIds)
  );
}

export async function fetchLearningProgressHistory(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/learning/progress", {
      useLearnerAuth: true,
    });
    return res.data;
  } catch {
    return getLocalProgress().completedLessonIds.map((id) => ({
      lessonId: id,
      status: "completed",
    }));
  }
}

export async function fetchModuleProgress(moduleId: string | number): Promise<unknown> {
  try {
    const res = await apiRequest<unknown>(
      `/learning/modules/${encodeURIComponent(String(moduleId))}/progress`,
      { useLearnerAuth: true }
    );
    return res.data;
  } catch {
    return simGetLearningProgressSummary(getLocalProgress().completedLessonIds);
  }
}

// --- Quizzes & Quiz Attempts ---

export async function fetchQuizzes(
  lang: Language
): Promise<{ data: QuizSummaryDto[]; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/quizzes?lang=${lang}`,
      summary: "Loaded published quizzes",
    },
    async () => {
      const res = await apiRequest<Array<Record<string, unknown>>>("/quizzes", {
        language: lang,
      });
      const hydrated = await Promise.all(
        (res.data ?? []).map(async (item) => {
          const detail = await apiRequest<Record<string, unknown>>(
            `/quizzes/${encodeURIComponent(String(item.id))}`,
            { language: lang }
          ).catch(() => null);
          const raw = (detail?.data ?? item) as Record<string, unknown>;
          const questions = Array.isArray(raw.questions)
            ? (raw.questions as QuizSummaryDto["questions"])
            : [];
          return {
            id: raw.id as number | string,
            lessonId: (raw.lesson_id ?? raw.lessonId) as number | string | undefined,
            title:
              (typeof raw.title === "string" && raw.title) ||
              `Lesson ${String(raw.lesson_id ?? raw.id)} Knowledge Check`,
            passingScore: Number(raw.passing_score ?? raw.passingScore ?? 70),
            status: typeof raw.status === "string" ? raw.status : "published",
            questions,
          } satisfies QuizSummaryDto;
        })
      );
      const valid = hydrated.filter((q) => (q.questions ?? []).length > 0);
      return valid.length > 0 ? valid : simGetQuizzes(lang);
    },
    () => simGetQuizzes(lang)
  );
}

export async function fetchQuizById(
  id: number | string,
  lang: Language
): Promise<{ data: QuizSummaryDto | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/quizzes/${id}?lang=${lang}`,
      summary: `Loaded quiz ${id}`,
    },
    async () => {
      const res = await apiRequest<QuizSummaryDto>(
        `/quizzes/${encodeURIComponent(String(id))}`,
        { language: lang }
      );
      return res.data;
    },
    () => simGetQuizById(id, lang)
  );
}

export async function startQuizAttempt(
  quizId: number | string,
  lang: Language
): Promise<{ data: QuizAttemptDto; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/quizzes/${quizId}/attempts`,
      summary: `Started quiz attempt for ${quizId}`,
    },
    async () => {
      const res = await apiRequest<QuizAttemptDto>(
        `/quizzes/${encodeURIComponent(String(quizId))}/attempts`,
        { method: "POST", useLearnerAuth: true }
      );
      return res.data;
    },
    () => simStartQuizAttempt(quizId, lang)
  );
}

export async function saveQuizAttemptAnswers(
  attemptId: number | string,
  answers: Array<{ questionId: number; selectedOptionId: number }>
): Promise<{ data: QuizAttemptDto | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/quiz-attempts/${attemptId}/answers`,
      summary: `Saved answers for attempt ${attemptId}`,
    },
    async () => {
      const res = await apiRequest<QuizAttemptDto>(
        `/quiz-attempts/${encodeURIComponent(String(attemptId))}/answers`,
        {
          method: "POST",
          body: { answers },
          useLearnerAuth: true,
        }
      );
      return res.data;
    },
    () => simSaveQuizAnswers(attemptId, answers)
  );
}

export async function submitQuizAttempt(
  attemptId: number | string,
  lang: Language
): Promise<{ data: QuizAttemptResultDto | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/quiz-attempts/${attemptId}/submit`,
      summary: `Submitted quiz attempt ${attemptId}`,
    },
    async () => {
      const res = await apiRequest<QuizAttemptResultDto>(
        `/quiz-attempts/${encodeURIComponent(String(attemptId))}/submit`,
        { method: "POST", useLearnerAuth: true }
      );
      return res.data;
    },
    () => simSubmitQuizAttempt(attemptId, lang)
  );
}

export async function getQuizAttemptResult(
  attemptId: number | string,
  lang: Language
): Promise<{ data: QuizAttemptResultDto | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "GET",
      endpoint: `/api/v1/quiz-attempts/${attemptId}/result`,
      summary: `Fetched quiz result ${attemptId}`,
    },
    async () => {
      const res = await apiRequest<QuizAttemptResultDto>(
        `/quiz-attempts/${encodeURIComponent(String(attemptId))}/result`,
        { useLearnerAuth: true }
      );
      return res.data;
    },
    () => simSubmitQuizAttempt(attemptId, lang)
  );
}

// --- Scenarios & Branching Scenario Attempts ---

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
      return Array.isArray(res.data) && res.data.length > 0 && "choices" in res.data[0]
        ? res.data
        : getMockScenarios();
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
      const d = res.data as Partial<Scenario> | null | undefined;
      if (d && Array.isArray(d.choices) && typeof d.context === "string") {
        return d as Scenario;
      }
      return getMockScenarioById(id);
    },
    () => getMockScenarioById(id)
  );
}

export async function startScenarioAttempt(
  scenarioId: string | number
): Promise<{ data: ScenarioAttemptDto | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/scenarios/${scenarioId}/start`,
      summary: `Started scenario attempt ${scenarioId}`,
    },
    async () => {
      const res = await apiRequest<ScenarioAttemptDto>(
        `/scenarios/${encodeURIComponent(String(scenarioId))}/start`,
        { method: "POST", useLearnerAuth: true }
      );
      return res.data;
    },
    () => simStartScenarioAttempt(scenarioId)
  );
}

export async function respondScenarioAttempt(
  attemptId: string | number,
  choiceId: string | number
): Promise<{ data: ScenarioAttemptDto | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/scenario-attempts/${attemptId}/respond`,
      summary: `Submitted scenario choice ${choiceId}`,
    },
    async () => {
      const res = await apiRequest<ScenarioAttemptDto>(
        `/scenario-attempts/${encodeURIComponent(String(attemptId))}/respond`,
        {
          method: "POST",
          body: { choiceId },
          useLearnerAuth: true,
        }
      );
      return res.data;
    },
    () => simRespondScenarioAttempt(attemptId, choiceId)
  );
}

export async function completeScenarioAttempt(
  attemptId: string | number
): Promise<void> {
  try {
    await apiRequest<unknown>(
      `/scenario-attempts/${encodeURIComponent(String(attemptId))}/complete`,
      { method: "POST", useLearnerAuth: true }
    );
  } catch {
    // Graceful fallback.
  }
}

export async function submitScenarioAnswer(
  scenarioId: string,
  choiceId: string,
  lang: Language
): Promise<{ data: ScenarioAnswerResult | null; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/scenarios/${scenarioId}/start`,
      summary: `Submitted choice for ${scenarioId}`,
    },
    async () => {
      const numericId = /^S(\d+)$/i.test(scenarioId)
        ? scenarioId.replace(/^S/i, "")
        : scenarioId;
      const started = await apiRequest<ScenarioAttemptDto>(
        `/scenarios/${encodeURIComponent(numericId)}/start`,
        { method: "POST", language: lang, useLearnerAuth: true }
      );
      const responded = await apiRequest<ScenarioAttemptDto>(
        `/scenario-attempts/${encodeURIComponent(String(started.data.id))}/respond`,
        {
          method: "POST",
          body: { choiceId },
          language: lang,
          useLearnerAuth: true,
        }
      );
      const localChoice = getMockScenarioById(scenarioId)?.choices.find(
        (c) => c.id === choiceId
      );
      return {
        scenarioId,
        choiceId,
        isSafeChoice: localChoice?.isSafeChoice ?? true,
        feedback:
          responded.data.feedback ??
          localChoice?.feedback ??
          "Choice recorded.",
        preventionTip:
          responded.data.outcome ??
          localChoice?.preventionTip ??
          "Stay safe and respectful.",
      };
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

// --- Challenges, Assistant, Community, Directory, Partners, Insights, USSD ---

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
      const first = Array.isArray(res.data) ? res.data[0] : undefined;
      if (first && Array.isArray(first.actionSteps)) {
        return first;
      }
      const progress = getLocalProgress();
      return getMockDailyChallenge(
        lang,
        progress.completedChallengeIds.length,
        progress.completedChallengeIds.includes("daily-bystander-check")
      );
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
      endpoint: "/api/v1/ai/chat",
      summary: "Queried Ask SafeHer AI & knowledge sources",
    },
    async () => {
      const res = await apiRequest<Record<string, unknown>>("/ai/chat", {
        method: "POST",
        body: { message, language: lang, languageCode: lang },
        language: lang,
        useLearnerAuth: true,
      });
      const d = res.data ?? {};
      const answer =
        (typeof d.answer === "string" && d.answer) ||
        (typeof d.reply === "string" && d.reply) ||
        (typeof d.message === "string" && d.message) ||
        "";
      if (!answer) {
        return simGetAssistantReply(message, lang);
      }
      return {
        answer,
        isFallback: Boolean(d.isFallback),
        sources: Array.isArray(d.sources)
          ? (d.sources as AssistantReply["sources"])
          : [],
      };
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
      endpoint: `/api/v1/community/topics?lang=${lang}`,
      summary: "Loaded community topics",
    },
    async () => {
      const res = await apiRequest<CommunityPrompt[]>("/community/topics", {
        language: lang,
      });
      return Array.isArray(res.data) && res.data.length > 0 && "promptText" in res.data[0]
        ? res.data
        : simGetCommunityPrompts(lang);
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
      endpoint: "/api/v1/community/posts",
      summary: "Loaded approved community posts",
    },
    async () => {
      const res = await apiRequest<CommunityPost[]>("/community/posts");
      return Array.isArray(res.data) && res.data.length > 0
        ? res.data
        : simGetCommunityPosts("APPROVED");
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
      summary: "Queued community reflection for review",
    },
    async () => {
      const res = await apiRequest<CommunityPost>("/community/posts", {
        method: "POST",
        body: { topicId: promptId, promptId, body, language: lang },
        language: lang,
        useLearnerAuth: true,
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
      return Array.isArray(res.data) && res.data.length > 0 && "lastVerifiedAt" in res.data[0]
        ? res.data
        : simGetSupportServices(filters);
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
      return Array.isArray(res.data) && res.data.length > 0 && "dateLabel" in res.data[0]
        ? res.data
        : simGetEvents();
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
      endpoint: "/api/v1/organizations/1/partnership-applications",
      summary: `Created partner inquiry for ${input.organisationName}`,
    },
    async () => {
      const res = await apiRequest<PartnerInquiryRecord>(
        "/organizations/1/partnership-applications",
        {
          method: "POST",
          body: input,
          useLearnerAuth: true,
        }
      );
      return res.data;
    },
    () => simCreatePartnerInquiry(input)
  );
}

export async function registerForEvent(
  eventId: string
): Promise<{ data: { registered: boolean; eventId: string }; isMock: boolean }> {
  return withMockFallback(
    {
      method: "POST",
      endpoint: `/api/v1/events/${eventId}/registrations`,
      summary: `Registered for event ${eventId}`,
    },
    async () => {
      await apiRequest<unknown>(
        `/events/${encodeURIComponent(eventId)}/registrations`,
        { method: "POST", useLearnerAuth: true }
      );
      return { registered: true, eventId };
    },
    () => ({ registered: true, eventId })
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
      summary: `USSD screen (${dialPath || "menu"})`,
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
      endpoint: "/api/v1/analytics/overview",
      summary: "Loaded admin analytics overview",
    },
    async () => {
      const res = await apiRequest<AdminOverview>("/analytics/overview", {
        requireAdminAuth: true,
      });
      return res.data && "metrics" in res.data ? res.data : simGetAdminOverview();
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
      endpoint: "/api/v1/moderation/pending",
      summary: "Loaded community moderation queue",
    },
    async () => {
      const res = await apiRequest<CommunityPost[]>("/moderation/pending", {
        requireAdminAuth: true,
      });
      return Array.isArray(res.data) ? res.data : simGetCommunityPosts();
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
      method: "POST",
      endpoint: `/api/v1/moderation/posts/${postId}/decision`,
      summary: `Marked post ${postId} as ${status}`,
    },
    async () => {
      const res = await apiRequest<CommunityPost>(
        `/moderation/posts/${encodeURIComponent(postId)}/decision`,
        {
          method: "POST",
          body: { decision: status === "APPROVED" ? "approve" : "reject", status },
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
      endpoint: "/api/v1/partnership-applications",
      summary: "Loaded partner applications pipeline",
    },
    async () => {
      const res = await apiRequest<PartnerInquiryRecord[]>(
        "/partnership-applications",
        { requireAdminAuth: true }
      );
      return Array.isArray(res.data) ? res.data : simGetPartnerInquiries();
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
      method: "POST",
      endpoint: `/api/v1/partnership-applications/${id}/review`,
      summary: `Updated inquiry ${id} to ${status}`,
    },
    async () => {
      const res = await apiRequest<PartnerInquiryRecord>(
        `/partnership-applications/${encodeURIComponent(id)}/review`,
        {
          method: "POST",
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
      endpoint: `/api/v1/services/${id}/verification`,
      summary: `Verified directory record ${id}`,
    },
    async () => {
      const res = await apiRequest<SupportServiceEntry>(
        `/services/${encodeURIComponent(id)}/verification`,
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

export async function fetchKnowledgeSources(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/knowledge-sources", {
      requireAdminAuth: true,
    });
    return res.data;
  } catch {
    return [];
  }
}

export async function fetchOfflinePacks(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/offline-packs");
    return res.data;
  } catch {
    return [];
  }
}

export async function fetchAchievements(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/achievements");
    return res.data;
  } catch {
    return [];
  }
}

export async function fetchNotifications(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/notifications", {
      useLearnerAuth: true,
    });
    return res.data;
  } catch {
    return [];
  }
}

export async function fetchAdminAuditLogs(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/admin/audit-logs", {
      requireAdminAuth: true,
    });
    return res.data;
  } catch {
    return [];
  }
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
    const res = await apiRequest<unknown>("/auth/register", {
      method: "POST",
      body: {
        displayName: alias,
        email: `${alias.toLowerCase().replace(/[^a-z0-9]/g, "")}@anonymous.safeher.org`,
        password: `${pin}-safeher`,
      },
    });
    const normalized = normalizeAuthPayload(res.data, alias);
    const session: AnonymousLearnerSession = {
      anonymousId: normalized.user.id,
      alias,
      recoveryCode: `SH-${alias.slice(0, 4).toUpperCase()}-${String(Date.now()).slice(-4)}`,
      token: normalized.token,
      createdAt: normalized.signedInAt,
    };
    saveAnonymousSession(session);
    return { data: session, isMock: false };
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
    const res = await apiRequest<unknown>("/auth/login", {
      method: "POST",
      body: {
        identifier: identifier.includes("@")
          ? identifier
          : `${identifier.toLowerCase().replace(/[^a-z0-9]/g, "")}@anonymous.safeher.org`,
        password: `${pin}-safeher`,
      },
    });
    const normalized = normalizeAuthPayload(res.data, identifier);
    const session: AnonymousLearnerSession = {
      anonymousId: normalized.user.id,
      alias: normalized.user.name,
      recoveryCode: identifier.toUpperCase(),
      token: normalized.token,
      createdAt: normalized.signedInAt,
    };
    saveAnonymousSession(session);
    return { data: session, isMock: false };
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
    await apiRequest<unknown>("/auth/logout", {
      method: "POST",
      useLearnerAuth: true,
    });
  } catch {
    // Proceed with local sign-out.
  }
  simLogoutAnonymousLearner();
}

export async function deleteAnonymousLearner(): Promise<void> {
  simDeleteAnonymousLearner();
}

// --- Remaining Community, Moderation, Challenges, Notifications, AI, Offline & Org APIs ---

export async function fetchCommunityAlias(): Promise<string> {
  try {
    const res = await apiRequest<{ alias?: string }>("/community/me/alias", {
      useLearnerAuth: true,
    });
    return res.data?.alias || simGetCommunityAlias();
  } catch {
    return simGetCommunityAlias();
  }
}

export async function updateCommunityAlias(alias: string): Promise<string> {
  try {
    const res = await apiRequest<{ alias?: string }>("/community/me/alias", {
      method: "PUT",
      body: { alias },
      useLearnerAuth: true,
    });
    return res.data?.alias || simUpdateCommunityAlias(alias);
  } catch {
    return simUpdateCommunityAlias(alias);
  }
}

export async function fetchCommunityComments(postId: string): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>(
      `/community/posts/${encodeURIComponent(postId)}/comments`
    );
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function addCommunityComment(
  postId: string,
  body: string
): Promise<{ status: string }> {
  try {
    await apiRequest<unknown>(
      `/community/posts/${encodeURIComponent(postId)}/comments`,
      { method: "POST", body: { body }, useLearnerAuth: true }
    );
    return { status: "PENDING_REVIEW" };
  } catch {
    return { status: "PENDING_REVIEW" };
  }
}

export async function toggleCommunityReaction(
  postId: string,
  add: boolean
): Promise<number> {
  try {
    await apiRequest<unknown>(
      `/community/posts/${encodeURIComponent(postId)}/reactions`,
      {
        method: add ? "POST" : "DELETE",
        body: { reaction: "helpful" },
        useLearnerAuth: true,
      }
    );
  } catch {
    // Fallback to local reaction state.
  }
  return simTogglePostReaction(postId, add);
}

export function getLocalPostReactionCount(postId: string): number {
  return simGetPostReactionCount(postId);
}

export async function fetchReportReasons(): Promise<string[]> {
  try {
    const res = await apiRequest<Array<{ label?: string; code?: string }>>(
      "/community/report-reasons"
    );
    if (Array.isArray(res.data) && res.data.length > 0) {
      return res.data.map((r) => r.label || r.code || "Safety concern");
    }
  } catch {
    // Fallback below.
  }
  return [
    "Contains personal identifying info",
    "Harmful or blaming language",
    "Off-topic / spam",
  ];
}

export async function submitCommunityReport(
  targetId: string,
  reason: string
): Promise<{ id: string; status: string }> {
  try {
    const res = await apiRequest<{ id: string; status: string }>(
      "/community/reports",
      {
        method: "POST",
        body: { targetType: "post", targetId, reason },
        useLearnerAuth: true,
      }
    );
    return res.data;
  } catch {
    return simCreateReport(targetId, reason);
  }
}

export async function fetchModerationReports() {
  try {
    const res = await apiRequest<Array<{ id: string; targetId: string; reason: string; status: string }>>(
      "/moderation/reports",
      { requireAdminAuth: true }
    );
    return Array.isArray(res.data) && res.data.length > 0
      ? res.data
      : simGetReports();
  } catch {
    return simGetReports();
  }
}

export async function fetchModerationStats(): Promise<{
  pending: number;
  reports: number;
}> {
  try {
    const res = await apiRequest<{ pending?: number; reports?: number }>(
      "/moderation/stats",
      { requireAdminAuth: true }
    );
    return {
      pending: Number(res.data?.pending ?? simGetCommunityPosts("PENDING_REVIEW").length),
      reports: Number(res.data?.reports ?? simGetReports().length),
    };
  } catch {
    return {
      pending: simGetCommunityPosts("PENDING_REVIEW").length,
      reports: simGetReports().length,
    };
  }
}

export async function fetchMyAchievements() {
  const progress = getLocalProgress();
  try {
    const res = await apiRequest<
      Array<{ id: string; title: string; description: string; unlocked: boolean }>
    >("/me/achievements", { useLearnerAuth: true });
    if (Array.isArray(res.data) && res.data.length > 0) {
      return res.data;
    }
  } catch {
    // Fallback below.
  }
  return simGetAchievements(
    progress.completedLessonIds.length,
    progress.completedChallengeIds.length
  );
}

export async function fetchChallengeRooms() {
  try {
    const res = await apiRequest<
      Array<{ id: string; name: string; participantsCount: number; status: string }>
    >("/challenge-rooms");
    if (Array.isArray(res.data) && res.data.length > 0) {
      return res.data;
    }
  } catch {
    // Fallback below.
  }
  return simGetChallengeRooms();
}

export async function joinChallengeRoom(roomId: string): Promise<boolean> {
  try {
    await apiRequest<unknown>("/challenge-rooms/join", {
      method: "POST",
      body: { roomId },
      useLearnerAuth: true,
    });
    return true;
  } catch {
    return true;
  }
}

export async function fetchScenarioHistory(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/scenario-history", {
      useLearnerAuth: true,
    });
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function fetchAiConversations(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/ai/conversations", {
      useLearnerAuth: true,
    });
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function deleteAiConversation(id: string): Promise<void> {
  try {
    await apiRequest<unknown>(`/ai/conversations/${encodeURIComponent(id)}`, {
      method: "DELETE",
      useLearnerAuth: true,
    });
  } catch {
    // Ignore when local.
  }
}

export async function downloadOfflinePackApi(packId: string | number): Promise<void> {
  try {
    await apiRequest<unknown>(
      `/offline-packs/${encodeURIComponent(String(packId))}/download`,
      { method: "POST", useLearnerAuth: true }
    );
  } catch {
    // Offline pack already saved locally.
  }
}

export async function fetchNotificationsFeed() {
  try {
    const res = await apiRequest<
      Array<{ id: string; title: string; body: string; read: boolean; createdAt: string }>
    >("/notifications", { useLearnerAuth: true });
    if (Array.isArray(res.data) && res.data.length > 0) {
      return res.data;
    }
  } catch {
    // Fallback below.
  }
  return simGetNotifications();
}

export async function markNotificationAsRead(id: string): Promise<void> {
  try {
    await apiRequest<unknown>(`/notifications/${encodeURIComponent(id)}/read`, {
      method: "PATCH",
      useLearnerAuth: true,
    });
  } catch {
    // Fallback.
  }
  simMarkNotificationRead(id);
}

export async function markAllNotificationsAsRead(): Promise<void> {
  try {
    await apiRequest<unknown>("/notifications/read-all", {
      method: "PATCH",
      useLearnerAuth: true,
    });
  } catch {
    // Fallback.
  }
  simMarkAllNotificationsRead();
}

export async function fetchOrganizations(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/organizations");
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function fetchSubscriptionPlans(): Promise<unknown[]> {
  try {
    const res = await apiRequest<unknown[]>("/subscription-plans");
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}
