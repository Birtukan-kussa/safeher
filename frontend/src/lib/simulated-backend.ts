import {
  ALL_STATISTICS,
  getMockAdminOverview,
  getMockAssistantReply,
  getMockCommunityPrompts,
  getMockLessonBySlug,
  getMockPaths,
  getMockScenarioById,
} from "@/lib/mock-data";
import type {
  AdminOverview,
  AdminSession,
  AdminUser,
  AnonymousLearnerSession,
  ApiTelemetryEntry,
  AssistantReply,
  BackendPermission,
  BackendRole,
  BackendUserProfile,
  CommunityEvent,
  CommunityPost,
  CommunityPrompt,
  ContentCategoryDto,
  FeaturedContentDto,
  HomepageBannerDto,
  InsightsSnapshot,
  Language,
  LearningProgressSummaryDto,
  LocalLearningProgress,
  ModerationStatus,
  PartnerInquiryRecord,
  PartnerInquiryStatus,
  QuizAttemptDto,
  QuizAttemptResultDto,
  QuizSummaryDto,
  ScenarioAttemptDto,
  SupportServiceCategory,
  SupportServiceEntry,
} from "@/lib/types";
import type { PartnerInquiryInput } from "@/lib/validation";

export const ADMIN_SESSION_KEY = "safeher.admin.session.v1";
export const ANON_SESSION_KEY = "safeher.anon.session.v1";
export const SIM_BACKEND_KEY = "safeher.sim.backend.v1";
export const ADMIN_AUTH_CHANGE_EVENT = "safeher-admin-auth-change";
export const ANON_AUTH_CHANGE_EVENT = "safeher-anon-auth-change";
export const SIM_BACKEND_CHANGE_EVENT = "safeher-sim-backend-change";

export interface DemoStaffAccount {
  user: AdminUser;
  password: string;
}

export const DEMO_STAFF_ACCOUNTS: DemoStaffAccount[] = [
  {
    user: {
      id: "staff-admin-1",
      name: "Meron Tadesse",
      email: "admin@safeher.et",
      role: "ADMIN",
      roleLabel: "Administrator",
    },
    password: "SafeHerAdmin2026!",
  },
  {
    user: {
      id: "staff-mod-1",
      name: "Hanna Bekele",
      email: "moderator@safeher.et",
      role: "MODERATOR",
      roleLabel: "Community Moderator",
    },
    password: "SafeHerMod2026!",
  },
  {
    user: {
      id: "staff-partner-1",
      name: "Dawit Kebede",
      email: "partners@safeher.et",
      role: "PARTNERSHIP_MANAGER",
      roleLabel: "Partnership Manager",
    },
    password: "SafeHerPartner2026!",
  },
];

interface StoredAnonymousRecord {
  anonymousId: string;
  alias: string;
  recoveryCode: string;
  pin: string;
  progress: LocalLearningProgress;
  createdAt: string;
}

interface SimulatedDatabase {
  lessonsCompletedOffset: number;
  scenariosCompletedOffset: number;
  challengesCompletedOffset: number;
  posts: CommunityPost[];
  partnerInquiries: PartnerInquiryRecord[];
  services: SupportServiceEntry[];
  events: CommunityEvent[];
  normsPulseSubmissions: number;
  ussdInteractions: number;
  anonymousAccounts: StoredAnonymousRecord[];
}

const INITIAL_DB: SimulatedDatabase = {
  lessonsCompletedOffset: 0,
  scenariosCompletedOffset: 0,
  challengesCompletedOffset: 0,
  posts: [
    {
      id: "post-seed-1",
      promptId: "prompt-campus-safety",
      body: "Agreeing on shared group chat hours and respectful tone rules during orientation helps new students speak up early.",
      language: "en",
      status: "APPROVED",
      createdAt: "2026-12-03T10:15:00.000Z",
    },
    {
      id: "post-seed-2",
      promptId: "prompt-bystander-care",
      body: "Checking in quietly with a classmate after someone makes an uncomfortable joke lets them know they are not alone.",
      language: "en",
      status: "APPROVED",
      createdAt: "2026-12-04T08:40:00.000Z",
    },
    {
      id: "post-seed-3",
      promptId: "prompt-digital-respect",
      body: "Asking before adding people to large public groups or forwarding photos keeps online spaces calmer for everyone.",
      language: "en",
      status: "APPROVED",
      createdAt: "2026-12-04T15:20:00.000Z",
    },
    {
      id: "post-pending-1",
      promptId: "prompt-campus-safety",
      body: "Clear faculty contact desks and peer orientation circles make campus corridors feel more welcoming.",
      language: "en",
      status: "PENDING_REVIEW",
      createdAt: "2026-12-05T07:30:00.000Z",
    },
    {
      id: "post-pending-2",
      promptId: "prompt-bystander-care",
      body: "Offering a friend a walk to the bus stop or distracting a tense conversation works without shouting.",
      language: "en",
      status: "PENDING_REVIEW",
      createdAt: "2026-12-05T09:10:00.000Z",
    },
    {
      id: "post-pending-3",
      promptId: "prompt-digital-respect",
      body: "Turning off automatic media saves and reminding friends not to forward rumours stops digital harm quickly.",
      language: "en",
      status: "PENDING_REVIEW",
      createdAt: "2026-12-05T11:05:00.000Z",
    },
  ],
  partnerInquiries: [
    {
      id: "inq-seed-1",
      organisationName: "Addis Ababa University Student Wellbeing Office",
      organisationType: "university",
      contactEmail: "wellbeing@demo-example.edu.et",
      message: "Interested in running 3-minute consent and bystander workshops during first-year orientation.",
      status: "ACTIVE_PARTNER",
      createdAt: "2026-11-28T09:00:00.000Z",
    },
    {
      id: "inq-seed-2",
      organisationName: "Hawassa Community Youth Network",
      organisationType: "ngo",
      contactEmail: "programmes@demo-example.org",
      message: "Looking for Amharic and Afaan Oromo facilitator guides for neighbourhood dialogue circles.",
      status: "CONTACTED",
      createdAt: "2026-12-01T14:20:00.000Z",
    },
    {
      id: "inq-seed-3",
      organisationName: "Mekelle Girls STEM Club",
      organisationType: "school",
      contactEmail: "stemclub@demo-example.org",
      message: "Requesting offline micro-lesson packs and Tigrigna digital safety materials.",
      status: "NEW",
      createdAt: "2026-12-04T16:45:00.000Z",
    },
  ],
  services: [
    {
      id: "svc-template-1",
      name: "One-Stop Support & Health Desk",
      category: "health",
      region: "Addis Ababa",
      city: "Addis Ababa",
      description:
        "Confidential medical care, psychosocial first aid, and referral coordination template. Contact channels appear only after partner verification.",
      accessNote:
        "Contact channels appear after partner confirmation with the facility.",
      source: "Ethiopia Health & Safeguarding Verification Register",
      lastVerifiedAt: "2026-11-30",
      verificationStatus: "VERIFIED_TEMPLATE",
      isDemoData: true,
    },
    {
      id: "svc-template-2",
      name: "Women & Family Legal Aid Clinic",
      category: "legal",
      region: "Oromia",
      city: "Adama",
      description:
        "Legal rights information, documentation guidance, and community mediation referrals.",
      accessNote:
        "Verified phone numbers and office hours are published after legal-aid confirmation.",
      source: "Regional Justice & Legal Aid Verification Queue",
      lastVerifiedAt: "2026-11-29",
      verificationStatus: "VERIFIED_TEMPLATE",
      isDemoData: true,
    },
    {
      id: "svc-template-3",
      name: "Regional Psychosocial & Safe Shelter Referral",
      category: "shelter",
      region: "Sidama",
      city: "Hawassa",
      description:
        "Trauma-informed counselling and safe accommodation coordination with trained caseworkers.",
      accessNote:
        "Exact locations remain private; referral details are confirmed directly with the facility.",
      source: "SafeHer Safeguarding Review Queue",
      lastVerifiedAt: "2026-12-01",
      verificationStatus: "VERIFIED_TEMPLATE",
      isDemoData: true,
    },
    {
      id: "svc-template-4",
      name: "University & Youth Respect Focal Point",
      category: "youth",
      region: "Tigray",
      city: "Mekelle",
      description:
        "Campus safeguarding focal person for respectful study spaces, academic accommodations, and confidential referrals.",
      accessNote:
        "Campus office details appear after institutional focal-point confirmation.",
      source: "Higher Education Safeguarding Checklist",
      lastVerifiedAt: "2026-12-02",
      verificationStatus: "VERIFIED_TEMPLATE",
      isDemoData: true,
    },
  ],
  events: [
    {
      id: "evt-1",
      title: "3-Minute Prevention Micro-Workshops for Student Leaders",
      organiser: "University Peer Respect Coalition",
      region: "Addis Ababa",
      dateLabel: "18 Dec 2026 · 14:00 EAT",
      format: "hybrid",
      summary:
        "Facilitator orientation covering healthy relationships, bystander 4 Ds, and running Calm Dialogue Circles.",
      isDemoData: true,
    },
    {
      id: "evt-2",
      title: "Digital Respect & Online Safety Dialogue",
      organiser: "Community Youth Tech Hub",
      region: "Hawassa & Online",
      dateLabel: "22 Dec 2026 · 10:30 EAT",
      format: "online",
      summary:
        "Practical session on stopping non-consensual photo sharing, privacy habits, and supporting peers online.",
      isDemoData: true,
    },
    {
      id: "evt-3",
      title: "Men & Boys as Allies Community Roundtable",
      organiser: "Local CSO Prevention Network",
      region: "Mekelle & Adama",
      dateLabel: "29 Dec 2026 · 15:00 EAT",
      format: "in_person",
      summary:
        "Open discussion on challenging everyday jokes and norms safely without shaming or confrontation.",
      isDemoData: true,
    },
  ],
  normsPulseSubmissions: 0,
  ussdInteractions: 0,
  anonymousAccounts: [],
};

const EMPTY_TELEMETRY: ApiTelemetryEntry[] = [];
let telemetrySnapshot: ApiTelemetryEntry[] = EMPTY_TELEMETRY;

function emitBackendChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SIM_BACKEND_CHANGE_EVENT));
  }
}

export function recordApiTelemetry(entry: Omit<ApiTelemetryEntry, "id" | "timestamp">): void {
  const next: ApiTelemetryEntry = {
    ...entry,
    id: `tel-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
  };
  telemetrySnapshot = [next, ...telemetrySnapshot].slice(0, 20);
  emitBackendChange();
}

export function getApiTelemetry(): ApiTelemetryEntry[] {
  return telemetrySnapshot;
}

function readDb(): SimulatedDatabase {
  if (typeof window === "undefined") {
    return INITIAL_DB;
  }
  try {
    const raw = window.localStorage.getItem(SIM_BACKEND_KEY);
    if (!raw) {
      return INITIAL_DB;
    }
    const parsed = JSON.parse(raw) as Partial<SimulatedDatabase>;
    return {
      lessonsCompletedOffset:
        typeof parsed.lessonsCompletedOffset === "number"
          ? parsed.lessonsCompletedOffset
          : 0,
      scenariosCompletedOffset:
        typeof parsed.scenariosCompletedOffset === "number"
          ? parsed.scenariosCompletedOffset
          : 0,
      challengesCompletedOffset:
        typeof parsed.challengesCompletedOffset === "number"
          ? parsed.challengesCompletedOffset
          : 0,
      posts: Array.isArray(parsed.posts) ? parsed.posts : INITIAL_DB.posts,
      partnerInquiries: Array.isArray(parsed.partnerInquiries)
        ? parsed.partnerInquiries
        : INITIAL_DB.partnerInquiries,
      services: Array.isArray(parsed.services)
        ? parsed.services
        : INITIAL_DB.services,
      events: Array.isArray(parsed.events) ? parsed.events : INITIAL_DB.events,
      normsPulseSubmissions:
        typeof parsed.normsPulseSubmissions === "number"
          ? parsed.normsPulseSubmissions
          : 0,
      ussdInteractions:
        typeof parsed.ussdInteractions === "number"
          ? parsed.ussdInteractions
          : 0,
      anonymousAccounts: Array.isArray(parsed.anonymousAccounts)
        ? parsed.anonymousAccounts
        : [],
    };
  } catch {
    return INITIAL_DB;
  }
}

function writeDb(next: SimulatedDatabase): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(SIM_BACKEND_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage write errors.
  }
  emitBackendChange();
}

export function subscribeSimBackend(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === SIM_BACKEND_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SIM_BACKEND_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SIM_BACKEND_CHANGE_EVENT, callback);
  };
}

let cachedSessionRaw: string | null = "__init__";
let cachedSessionValue: AdminSession | null = null;

export function getStoredAdminSession(): AdminSession | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(ADMIN_SESSION_KEY);
    if (raw === cachedSessionRaw) {
      return cachedSessionValue;
    }
    cachedSessionRaw = raw;
    if (!raw) {
      cachedSessionValue = null;
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<AdminSession>;
    if (parsed && parsed.token && parsed.user?.email && parsed.user?.role) {
      cachedSessionValue = parsed as AdminSession;
      return cachedSessionValue;
    }
    cachedSessionValue = null;
    return null;
  } catch {
    return null;
  }
}

export function saveAdminSession(session: AdminSession | null): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    if (session) {
      const serialized = JSON.stringify(session);
      window.localStorage.setItem(ADMIN_SESSION_KEY, serialized);
      cachedSessionRaw = serialized;
      cachedSessionValue = session;
    } else {
      window.localStorage.removeItem(ADMIN_SESSION_KEY);
      cachedSessionRaw = null;
      cachedSessionValue = null;
    }
  } catch {
    // Ignore storage write errors.
  }
  window.dispatchEvent(new Event(ADMIN_AUTH_CHANGE_EVENT));
}

export function subscribeAdminSession(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === ADMIN_SESSION_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(ADMIN_AUTH_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(ADMIN_AUTH_CHANGE_EVENT, callback);
  };
}

export function simLoginAdmin(email: string, password: string): AdminSession | null {
  const normalizedEmail = email.trim().toLowerCase();
  const match = DEMO_STAFF_ACCOUNTS.find(
    (acct) =>
      acct.user.email.toLowerCase() === normalizedEmail &&
      acct.password === password
  );
  if (!match) {
    return null;
  }
  const session: AdminSession = {
    token: `sim-jwt-${match.user.role.toLowerCase()}-${Date.now()}`,
    user: match.user,
    signedInAt: new Date().toISOString(),
    mode: "simulated",
  };
  saveAdminSession(session);
  return session;
}

export function simLogoutAdmin(): void {
  saveAdminSession(null);
}

const ALIAS_ADJECTIVES = [
  "Calm",
  "Gentle",
  "Quiet",
  "Brave",
  "Warm",
  "Kind",
  "Steady",
  "Hopeful",
];

const ALIAS_NOUNS = [
  "Olive",
  "Acacia",
  "River",
  "Dawn",
  "Cedar",
  "Meadow",
  "Breeze",
  "Horizon",
];

export function generateNeutralAlias(): string {
  const adj =
    ALIAS_ADJECTIVES[Math.floor(Math.random() * ALIAS_ADJECTIVES.length)] ??
    "Calm";
  const noun =
    ALIAS_NOUNS[Math.floor(Math.random() * ALIAS_NOUNS.length)] ?? "Olive";
  const num = Math.floor(100 + Math.random() * 900);
  return `${adj}-${noun}-${num}`;
}

function generateRecoveryCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  const tag =
    ALIAS_NOUNS[Math.floor(Math.random() * ALIAS_NOUNS.length)]?.toUpperCase() ??
    "DAWN";
  return `SH-${tag}-${num}`;
}

let cachedAnonRaw: string | null = "__init__";
let cachedAnonValue: AnonymousLearnerSession | null = null;

export function getStoredAnonymousSession(): AnonymousLearnerSession | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(ANON_SESSION_KEY);
    if (raw === cachedAnonRaw) {
      return cachedAnonValue;
    }
    cachedAnonRaw = raw;
    if (!raw) {
      cachedAnonValue = null;
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<AnonymousLearnerSession>;
    if (parsed && parsed.anonymousId && parsed.alias && parsed.token) {
      cachedAnonValue = parsed as AnonymousLearnerSession;
      return cachedAnonValue;
    }
    cachedAnonValue = null;
    return null;
  } catch {
    return null;
  }
}

export function saveAnonymousSession(
  session: AnonymousLearnerSession | null
): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    if (session) {
      const serialized = JSON.stringify(session);
      window.localStorage.setItem(ANON_SESSION_KEY, serialized);
      cachedAnonRaw = serialized;
      cachedAnonValue = session;
    } else {
      window.localStorage.removeItem(ANON_SESSION_KEY);
      cachedAnonRaw = null;
      cachedAnonValue = null;
    }
  } catch {
    // Ignore storage write errors.
  }
  window.dispatchEvent(new Event(ANON_AUTH_CHANGE_EVENT));
}

export function subscribeAnonymousSession(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === ANON_SESSION_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(ANON_AUTH_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(ANON_AUTH_CHANGE_EVENT, callback);
  };
}

export function simRegisterAnonymousLearner(
  alias: string,
  pin: string,
  currentProgress: LocalLearningProgress
): AnonymousLearnerSession | { conflict: true } {
  const db = readDb();
  const normalizedAlias = alias.trim().toLowerCase();
  if (
    db.anonymousAccounts.some(
      (acct) => acct.alias.toLowerCase() === normalizedAlias
    )
  ) {
    return { conflict: true };
  }

  const anonymousId = `anon-${Date.now().toString(36)}`;
  const recoveryCode = generateRecoveryCode();
  const createdAt = new Date().toISOString();
  const record: StoredAnonymousRecord = {
    anonymousId,
    alias: alias.trim(),
    recoveryCode,
    pin,
    progress: currentProgress,
    createdAt,
  };

  writeDb({
    ...db,
    anonymousAccounts: [record, ...db.anonymousAccounts],
  });

  const session: AnonymousLearnerSession = {
    anonymousId,
    alias: record.alias,
    recoveryCode,
    token: `anon-jwt-${anonymousId}`,
    createdAt,
  };
  saveAnonymousSession(session);
  return session;
}

export function simRestoreAnonymousLearner(
  identifier: string,
  pin: string
): { session: AnonymousLearnerSession; progress: LocalLearningProgress } | null {
  const db = readDb();
  const needle = identifier.trim().toLowerCase();
  const match = db.anonymousAccounts.find(
    (acct) =>
      (acct.alias.toLowerCase() === needle ||
        acct.recoveryCode.toLowerCase() === needle) &&
      acct.pin === pin
  );
  if (!match) {
    return null;
  }

  const session: AnonymousLearnerSession = {
    anonymousId: match.anonymousId,
    alias: match.alias,
    recoveryCode: match.recoveryCode,
    token: `anon-jwt-${match.anonymousId}`,
    createdAt: match.createdAt,
  };
  saveAnonymousSession(session);
  return { session, progress: match.progress };
}

export function simSyncAnonymousProgress(progress: LocalLearningProgress): void {
  const session = getStoredAnonymousSession();
  if (!session) {
    return;
  }
  const db = readDb();
  const anonymousAccounts = db.anonymousAccounts.map((acct) =>
    acct.anonymousId === session.anonymousId ? { ...acct, progress } : acct
  );
  writeDb({ ...db, anonymousAccounts });
}

export function simLogoutAnonymousLearner(): void {
  saveAnonymousSession(null);
}

export function simDeleteAnonymousLearner(): void {
  const session = getStoredAnonymousSession();
  if (session) {
    const db = readDb();
    writeDb({
      ...db,
      anonymousAccounts: db.anonymousAccounts.filter(
        (acct) => acct.anonymousId !== session.anonymousId
      ),
    });
  }
  saveAnonymousSession(null);
}

export function simRecordLessonComplete(): void {
  const db = readDb();
  writeDb({
    ...db,
    lessonsCompletedOffset: db.lessonsCompletedOffset + 1,
  });
}

export function simRecordScenarioAnswer(): void {
  const db = readDb();
  writeDb({
    ...db,
    scenariosCompletedOffset: db.scenariosCompletedOffset + 1,
  });
}

export function simRecordChallengeComplete(): void {
  const db = readDb();
  writeDb({
    ...db,
    challengesCompletedOffset: db.challengesCompletedOffset + 1,
  });
}

export function simRecordNormsPulse(): number {
  const db = readDb();
  const nextCount = db.normsPulseSubmissions + 1;
  writeDb({
    ...db,
    normsPulseSubmissions: nextCount,
  });
  return nextCount;
}

export function simRecordUssdInteraction(): number {
  const db = readDb();
  const nextCount = db.ussdInteractions + 1;
  writeDb({
    ...db,
    ussdInteractions: nextCount,
  });
  return nextCount;
}

export function simGetAdminOverview(): AdminOverview {
  const base = getMockAdminOverview();
  const db = readDb();
  const pendingCount = db.posts.filter(
    (p) => p.status === "PENDING_REVIEW"
  ).length;

  const uniCount = db.partnerInquiries.filter(
    (i) => i.organisationType === "university"
  ).length;
  const ngoCount = db.partnerInquiries.filter(
    (i) => i.organisationType === "ngo"
  ).length;
  const otherCount = db.partnerInquiries.filter(
    (i) => i.organisationType !== "university" && i.organisationType !== "ngo"
  ).length;

  return {
    ...base,
    metrics: {
      lessonsCompleted: base.metrics.lessonsCompleted + db.lessonsCompletedOffset,
      scenariosCompleted:
        base.metrics.scenariosCompleted + db.scenariosCompletedOffset,
      dailyChallengesCompleted:
        base.metrics.dailyChallengesCompleted + db.challengesCompletedOffset,
      pendingCommunityPosts: pendingCount,
      activePartnerInquiries: db.partnerInquiries.length,
    },
    partnerPipeline: [
      { stage: "Universities", count: uniCount },
      { stage: "NGOs", count: ngoCount },
      { stage: "Schools & Employers", count: otherCount },
    ],
  };
}

export function simGetCommunityPrompts(lang: Language): CommunityPrompt[] {
  const db = readDb();
  const base = getMockCommunityPrompts(lang);

  const countApproved = (promptId: string, fallback: number) => {
    const matches = db.posts.filter(
      (p) => p.promptId === promptId && p.status === "APPROVED"
    ).length;
    return matches > 0 ? matches : fallback;
  };

  const extraPrompts: CommunityPrompt[] = [
    ...base.map((p) => ({
      ...p,
      approvedPostCount: countApproved(p.id, p.approvedPostCount),
    })),
    {
      id: "prompt-bystander-care",
      topic:
        lang === "am"
          ? "አክባሪ ድጋፍ"
          : lang === "om"
            ? "Deeggarsa Kabajaa"
            : lang === "ti"
              ? "ኣኽባሪ ደገፍ"
              : "Supporting Peers Safely",
      title:
        lang === "am"
          ? "ጓደኛን በጸጥታ መደገፍ"
          : lang === "om"
            ? "Hiriyaa tasgabbiin deeggaruu"
            : lang === "ti"
              ? "ዓርኪ ብህድኣት ምድጋፍ"
              : "Listening without taking over",
      promptText:
        lang === "am"
          ? "ጓደኛዎ አስቸጋሪ ሁኔታ ሲያካፍልዎት ምርጫውን እያከበሩ እንዴት መደገፍ ይችላሉ?"
          : lang === "om"
            ? "Yoo hiriyaan kee haala rakkisaa sitti hime, filannoo isaa/ishii kabajuun akkamitti deeggaruu dandeessa?"
            : lang === "ti"
              ? "ዓርክኻ ኣጸጋሚ ኩነታት ምስ ዘካፍለካ ምርጫኡ እናኣኽበርካ ከመይ ክትድግፎ ትኽእል?"
              : "How can someone listen calmly and respect a friend's own choices without taking control?",
      approvedPostCount: countApproved("prompt-bystander-care", 1),
    },
    {
      id: "prompt-digital-respect",
      topic:
        lang === "am"
          ? "የመስመር ላይ ክብር"
          : lang === "om"
            ? "Kabaja Toora Intarneetaa"
            : lang === "ti"
              ? "ክብሪ ኣብ መስመር"
              : "Online & Digital Spaces",
      title:
        lang === "am"
          ? "በዲጂታል ቦታዎች ግላዊነትን ማክበር"
          : lang === "om"
            ? "Iddoo dijitaalaatti dhuunfaa kabajuu"
            : lang === "ti"
              ? "ኣብ ዲጂታል ቦታታት ብሕትውና ምኽባር"
              : "Respecting privacy online",
      promptText:
        lang === "am"
          ? "ያልተፈቀደ ፎቶ ወይም ወሬ በግሩፕ ሲጋራ ጉዳትን ለማቆም ምን ማድረግ ይቻላል?"
          : lang === "om"
            ? "Yeroo suuraan hayyama malee ykn oduun miidhaa fidu garee keessatti qoodamu maal gochuu dandeenya?"
            : lang === "ti"
              ? "ብዘይ ፍቓድ ስእሊ ወይ ወረ ኣብ ጉጅለ ምስ ዝመሓላለፍ ጉዳት ንምቁራጽ እንታይ ክግበር ይከኣል?"
              : "What calm steps help stop rumours or non-consensual photo sharing in group chats?",
      approvedPostCount: countApproved("prompt-digital-respect", 1),
    },
  ];

  return extraPrompts;
}

export function simGetCommunityPosts(status?: ModerationStatus): CommunityPost[] {
  const db = readDb();
  const list = status
    ? db.posts.filter((p) => p.status === status)
    : db.posts;
  return [...list].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function simCreateCommunityPost(
  promptId: string,
  body: string,
  lang: Language
): CommunityPost {
  const db = readDb();
  const post: CommunityPost = {
    id: `post-${Date.now()}`,
    promptId,
    body: body.trim(),
    language: lang,
    status: "PENDING_REVIEW",
    createdAt: new Date().toISOString(),
  };
  writeDb({
    ...db,
    posts: [post, ...db.posts],
  });
  return post;
}

export function simModerateCommunityPost(
  postId: string,
  status: ModerationStatus
): CommunityPost | null {
  const db = readDb();
  let updated: CommunityPost | null = null;
  const posts = db.posts.map((post) => {
    if (post.id === postId) {
      updated = { ...post, status };
      return updated;
    }
    return post;
  });
  if (!updated) {
    return null;
  }
  writeDb({ ...db, posts });
  return updated;
}

export function simGetSupportServices(filters?: {
  query?: string;
  region?: string;
  category?: SupportServiceCategory | "all";
}): SupportServiceEntry[] {
  const db = readDb();
  const q = filters?.query?.trim().toLowerCase() ?? "";
  const region = filters?.region?.trim() ?? "";
  const category = filters?.category ?? "all";

  return db.services.filter((svc) => {
    if (region && region !== "all" && svc.region !== region) {
      return false;
    }
    if (category !== "all" && svc.category !== category) {
      return false;
    }
    if (q) {
      const hay = `${svc.name} ${svc.description} ${svc.city} ${svc.region}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });
}

export function simVerifyDirectoryEntry(id: string): SupportServiceEntry | null {
  const db = readDb();
  const today = new Date().toISOString().slice(0, 10);
  let updated: SupportServiceEntry | null = null;
  const services = db.services.map((svc) => {
    if (svc.id === id) {
      updated = {
        ...svc,
        verificationStatus: "VERIFIED",
        lastVerifiedAt: today,
      };
      return updated;
    }
    return svc;
  });
  if (!updated) {
    return null;
  }
  writeDb({ ...db, services });
  return updated;
}

export function simGetEvents(): CommunityEvent[] {
  return readDb().events;
}

export function simCreatePartnerInquiry(
  input: PartnerInquiryInput
): PartnerInquiryRecord {
  const db = readDb();
  const record: PartnerInquiryRecord = {
    id: `inq-${Date.now()}`,
    organisationName: input.organisationName.trim(),
    organisationType: input.organisationType,
    contactEmail: input.contactEmail.trim(),
    message: input.message.trim(),
    status: "NEW",
    createdAt: new Date().toISOString(),
  };
  writeDb({
    ...db,
    partnerInquiries: [record, ...db.partnerInquiries],
  });
  return record;
}

export function simGetPartnerInquiries(): PartnerInquiryRecord[] {
  const db = readDb();
  return [...db.partnerInquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function simUpdatePartnerInquiryStatus(
  id: string,
  status: PartnerInquiryStatus
): PartnerInquiryRecord | null {
  const db = readDb();
  let updated: PartnerInquiryRecord | null = null;
  const partnerInquiries = db.partnerInquiries.map((item) => {
    if (item.id === id) {
      updated = { ...item, status };
      return updated;
    }
    return item;
  });
  if (!updated) {
    return null;
  }
  writeDb({ ...db, partnerInquiries });
  return updated;
}

export function simGetAssistantReply(message: string, lang: Language): AssistantReply {
  const q = message.toLowerCase();

  if (q.includes("consent") || q.includes("ፍቓድ") || q.includes("ፈቃድ") || q.includes("hayyama")) {
    return {
      answer:
        lang === "am"
          ? "ፈቃድ ግልጽ፣ ነፃ እና በማንኛውም ጊዜ ሊነሳ የሚችል አዎ ነው። ዝምታ፣ ፍርሃት ወይም ጫና ፈቃድ አይደለም።"
          : lang === "om"
            ? "Hayyamni 'eyyee' ifaafi bilisa ta'ee yeroo kamiyyuu deebi'uu danda'udha. Callisuun, sodaan ykn dhiibbaan hayyama miti."
            : lang === "ti"
              ? "ፍቓድ ንጹር፣ ናጻን ኣብ ዝኾነ እዋን ክምለስ ዝኽእልን እወ እዩ። ስቕታ፣ ፍርሂ ወይ ጸቕጢ ፍቓድ ኣይኮነን።"
              : "Consent is a clear, free yes that can be withdrawn at any time. Silence, fear, pressure, or marriage never replace ongoing consent.",
      isFallback: false,
      sources: [
        {
          id: "L3",
          title: "SafeHer L3 — Consent (Reviewed Guide)",
          reviewedBy: "Safeguarding & Content Review Team",
        },
      ],
    };
  }

  if (
    q.includes("control") ||
    q.includes("money") ||
    q.includes("phone") ||
    q.includes("ቁጥጥር") ||
    q.includes("ገንዘብ")
  ) {
    return {
      answer:
        lang === "am"
          ? "እንክብካቤ ምርጫዎን ያከብራል፤ ቁጥጥር ግን ነፃነትን ይገድባል። ስልክን ያለፈቃድ መፈተሽ፣ ከጓደኞች ማግለል ወይም ገንዘብን መቆጣጠር የማስጠንቀቂያ ምልክቶች ናቸው።"
          : lang === "om"
            ? "Kunuunsi filannoo kee kabaja; to'annoon garuu bilisummaa daangessa. Bilbila sakatta'uun, hiriyootarraa addaan baasuun ykn maallaqa to'achuun mallattoo akeekkachiisaati."
            : lang === "ti"
              ? "ሓልዮት ምርጫኻ የኽብር፤ ቁጽጽር ግን ናጽነትካ ይድርት። ብዘይ ፍቓድ ስልኪ ምፍታሽ፣ ካብ ኣዕሩኽ ምርሓቕ ወይ ገንዘብ ምቁጽጻር ምልክታት መጠንቀቕታ እዮም።"
              : "Care respects choices; control limits them. Common warning signs include checking someone's phone without consent, isolating them from friends or family, or controlling their money.",
      isFallback: false,
      sources: [
        {
          id: "L1 & L2",
          title: "SafeHer L1 & L2 — GBV & Warning Signs of Control",
          reviewedBy: "Safeguarding & Content Review Team",
        },
      ],
    };
  }

  if (
    q.includes("online") ||
    q.includes("photo") ||
    q.includes("digital") ||
    q.includes("rumour") ||
    q.includes("share")
  ) {
    return {
      answer:
        lang === "am"
          ? "ያለፈቃድ ፎቶ ወይም መረጃ አለማጋራት፣ ማስረጃን በደህንነት መያዝ እና መከልከል/ሪፖርት ማድረግ በመስመር ላይ ጉዳትን ይከላከላል።"
          : lang === "om"
            ? "Suuraa ykn odeeffannoo hayyama malee qooduu dhiisuu, ragaa nageenyaan qabachuu fi gabaasuun miidhaa toora intarneetaa ittisa."
            : lang === "ti"
              ? "ብዘይ ፍቓድ ስእሊ ወይ ሓበሬታ ዘይምክፋል፣ መርትዖ ብውሑስ ምሓዝን ምሕባርን ኣብ መስመር ዘጋጥም ጉዳት ይከላኸል።"
              : "Never forward intimate or non-consensual photos, save evidence safely if comfortable, use platform privacy/block controls, and support affected peers calmly without blame.",
      isFallback: false,
      sources: [
        {
          id: "L11",
          title: "SafeHer L11 — Online Harassment & Digital Respect",
          reviewedBy: "Safeguarding & Content Review Team",
        },
      ],
    };
  }

  return getMockAssistantReply(message, lang);
}

export function simGetInsightsSnapshot(): InsightsSnapshot {
  const db = readDb();
  const base = getMockAdminOverview();
  const approvedReflections = db.posts.filter(
    (post) => post.status === "APPROVED"
  ).length;

  return {
    isDemoData: true,
    statistics: ALL_STATISTICS,
    platformTotals: {
      lessonsCompleted:
        base.metrics.lessonsCompleted + db.lessonsCompletedOffset,
      scenariosCompleted:
        base.metrics.scenariosCompleted + db.scenariosCompletedOffset,
      challengesCompleted:
        base.metrics.dailyChallengesCompleted + db.challengesCompletedOffset,
      approvedReflections,
      normsPulseResponses: db.normsPulseSubmissions,
      anonymousLearnersCount: db.anonymousAccounts.length,
    },
    normsThresholdHidden: db.normsPulseSubmissions < 10,
  };
}

// --- Users, Roles & Permissions (Admin / Users endpoints fallback) ---

const SEEDED_ROLES: BackendRole[] = [
  { id: 1, name: "Administrator", code: "ADMIN" },
  { id: 2, name: "Community Moderator", code: "MODERATOR" },
  { id: 3, name: "Partnership Manager", code: "PARTNERSHIP_MANAGER" },
  { id: 4, name: "Content Editor", code: "CONTENT_EDITOR" },
];

const SEEDED_PERMISSIONS: BackendPermission[] = [
  { id: 1, code: "users:manage", description: "View and manage staff and user status" },
  { id: 2, code: "roles:assign", description: "Assign platform roles and permissions" },
  { id: 3, code: "content:publish", description: "Manage categories, modules, lessons and banners" },
  { id: 4, code: "community:moderate", description: "Approve or decline queued community posts" },
  { id: 5, code: "partners:manage", description: "Update partner inquiry pipeline stages" },
];

const simUsersStore: BackendUserProfile[] = [
  {
    id: 1,
    displayName: "Meron Tadesse",
    email: "admin@safeher.et",
    status: "active",
    languageCode: "en",
    captionsEnabled: true,
    roles: [SEEDED_ROLES[0]],
  },
  {
    id: 2,
    displayName: "Hanna Bekele",
    email: "moderator@safeher.et",
    status: "active",
    languageCode: "am",
    captionsEnabled: true,
    roles: [SEEDED_ROLES[1]],
  },
  {
    id: 3,
    displayName: "Dawit Kebede",
    email: "partners@safeher.et",
    status: "active",
    languageCode: "om",
    captionsEnabled: false,
    roles: [SEEDED_ROLES[2]],
  },
];

const simBannersStore: HomepageBannerDto[] = [
  {
    id: 1,
    code: "welcome",
    status: "published",
    translations: [
      {
        languageCode: "en",
        headline: "Learn. Recognise. Prevent.",
        subheadline: "Short 3-minute prevention lessons with no sign-up required.",
      },
    ],
  },
];

const simFeaturedStore: FeaturedContentDto[] = [
  { id: 1, lessonId: 1, sequenceNo: 0 },
  { id: 2, lessonId: 2, sequenceNo: 1 },
];

export function simGetUsers(): BackendUserProfile[] {
  return [...simUsersStore];
}

export function simCreateUser(input: {
  displayName: string;
  email: string;
}): BackendUserProfile {
  const next: BackendUserProfile = {
    id: simUsersStore.length + 1,
    displayName: input.displayName,
    email: input.email,
    status: "active",
    languageCode: "en",
    captionsEnabled: true,
    roles: [],
  };
  simUsersStore.unshift(next);
  return next;
}

export function simUpdateUserStatus(
  id: number,
  status: string
): BackendUserProfile | null {
  const user = simUsersStore.find((u) => u.id === id);
  if (!user) return null;
  user.status = status;
  return { ...user };
}

export function simGetRoles(): BackendRole[] {
  return SEEDED_ROLES;
}

export function simGetPermissions(): BackendPermission[] {
  return SEEDED_PERMISSIONS;
}

export function simAssignUserRole(
  userId: number,
  roleId: number
): BackendUserProfile | null {
  const user = simUsersStore.find((u) => u.id === userId);
  const role = SEEDED_ROLES.find((r) => r.id === roleId);
  if (!user || !role) return null;
  const existing = user.roles ?? [];
  if (!existing.some((r) => r.id === roleId)) {
    user.roles = [...existing, role];
  }
  return { ...user };
}

export function simGetHomepageBanners(): HomepageBannerDto[] {
  return [...simBannersStore];
}

export function simGetFeaturedContent(): FeaturedContentDto[] {
  return [...simFeaturedStore];
}

export function simGetContentCategories(lang: Language): ContentCategoryDto[] {
  return getMockPaths(lang).map((path, index) => ({
    id: index + 1,
    code: path.topic,
    isActive: true,
    translations: [{ languageCode: lang, name: path.title }],
  }));
}

export function simGetLearningProgressSummary(
  completedLessonIds: string[]
): LearningProgressSummaryDto {
  const paths = getMockPaths("en");
  const totalLessonsCount = paths.reduce(
    (sum, p) => sum + p.lessons.filter((l) => !l.comingSoon).length,
    0
  );
  const completedLessonsCount = completedLessonIds.length;
  return {
    completedLessonsCount,
    inProgressLessonsCount: 0,
    totalLessonsCount,
    completionPercent:
      totalLessonsCount > 0
        ? Math.round((completedLessonsCount / totalLessonsCount) * 100)
        : 0,
  };
}

// --- Quizzes & Attempts Fallback ---

const simQuizAttempts = new Map<
  string,
  {
    attempt: QuizAttemptDto;
    quiz: QuizSummaryDto;
    selectedAnswers: Record<number, number>;
    result?: QuizAttemptResultDto;
  }
>();

export function simGetQuizzes(lang: Language): QuizSummaryDto[] {
  const paths = getMockPaths(lang);
  return paths.slice(0, 4).map((path, idx) => {
    const first = path.lessons[0];
    const lesson = first ? getMockLessonBySlug(first.slug, lang) : null;
    return {
      id: idx + 1,
      lessonId: idx + 1,
      title: path.title,
      passingScore: 70,
      status: "published",
      questions: lesson
        ? [
            {
              id: (idx + 1) * 10 + 1,
              sequenceNo: 1,
              questionText: lesson.question.prompt,
              options: lesson.question.options.map((opt, oIdx) => ({
                id: (idx + 1) * 100 + oIdx + 1,
                optionText: opt.text,
              })),
            },
          ]
        : [],
    };
  });
}

export function simGetQuizById(
  id: number | string,
  lang: Language
): QuizSummaryDto | null {
  const list = simGetQuizzes(lang);
  return list.find((q) => String(q.id) === String(id)) ?? list[0] ?? null;
}

export function simStartQuizAttempt(
  quizId: number | string,
  lang: Language
): QuizAttemptDto {
  const quiz = simGetQuizById(quizId, lang) ?? simGetQuizzes(lang)[0];
  const attemptId = `qa-${Date.now()}`;
  const attempt: QuizAttemptDto = {
    id: attemptId,
    quizId: quiz?.id ?? quizId,
    status: "in_progress",
    startedAt: new Date().toISOString(),
  };
  if (quiz) {
    simQuizAttempts.set(attemptId, {
      attempt,
      quiz,
      selectedAnswers: {},
    });
  }
  return attempt;
}

export function simSaveQuizAnswers(
  attemptId: number | string,
  answers: Array<{ questionId: number; selectedOptionId: number }>
): QuizAttemptDto | null {
  const entry = simQuizAttempts.get(String(attemptId));
  if (!entry) return null;
  for (const ans of answers) {
    entry.selectedAnswers[ans.questionId] = ans.selectedOptionId;
  }
  return entry.attempt;
}

export function simSubmitQuizAttempt(
  attemptId: number | string,
  lang: Language
): QuizAttemptResultDto | null {
  const entry = simQuizAttempts.get(String(attemptId));
  if (!entry) return null;
  const paths = getMockPaths(lang);
  const quizIdx = Number(entry.quiz.id) - 1;
  const firstLessonSlug = paths[quizIdx]?.lessons[0]?.slug;
  const fullLesson = firstLessonSlug
    ? getMockLessonBySlug(firstLessonSlug, lang)
    : null;
  const questions = entry.quiz.questions ?? [];
  let correctCount = 0;

  questions.forEach((q) => {
    const selectedId = entry.selectedAnswers[q.id];
    const selectedIdx = q.options.findIndex((o) => o.id === selectedId);
    const matchingOption =
      selectedIdx >= 0 ? fullLesson?.question.options[selectedIdx] : null;
    if (matchingOption?.isRecommended) {
      correctCount += 1;
    }
  });

  const totalQuestions = Math.max(1, questions.length);
  const score = Math.round((correctCount / totalQuestions) * 100);
  const result: QuizAttemptResultDto = {
    attemptId: entry.attempt.id,
    quizId: entry.quiz.id,
    score,
    passingScore: entry.quiz.passingScore,
    passed: score >= entry.quiz.passingScore,
    totalQuestions,
    correctCount,
    submittedAt: new Date().toISOString(),
  };
  entry.attempt.status = "submitted";
  entry.result = result;
  return result;
}

// --- Branching Scenario Attempts Fallback ---

const simScenarioAttempts = new Map<string, ScenarioAttemptDto>();

export function simStartScenarioAttempt(
  scenarioId: string | number
): ScenarioAttemptDto | null {
  const scenario = getMockScenarioById(String(scenarioId));
  if (!scenario) return null;
  const attemptId = `sa-${Date.now()}`;
  const attempt: ScenarioAttemptDto = {
    id: attemptId,
    scenarioId: scenario.id,
    status: "in_progress",
    currentStep: {
      id: `${scenario.id}-step-1`,
      sequenceNo: 1,
      promptText: scenario.prompt,
      isTerminal: false,
      choices: scenario.choices.map((c, idx) => ({
        id: c.id,
        sequenceNo: idx + 1,
        choiceText: c.label,
        nextStepId: null,
      })),
    },
  };
  simScenarioAttempts.set(attemptId, attempt);
  return attempt;
}

export function simRespondScenarioAttempt(
  attemptId: string | number,
  choiceId: string | number
): ScenarioAttemptDto | null {
  const attempt = simScenarioAttempts.get(String(attemptId));
  if (!attempt) return null;
  const scenario = getMockScenarioById(String(attempt.scenarioId));
  const choice = scenario?.choices.find((c) => String(c.id) === String(choiceId));
  if (!choice) return null;
  simRecordScenarioAnswer();
  const updated: ScenarioAttemptDto = {
    ...attempt,
    status: "completed",
    feedback: choice.feedback,
    outcome: choice.preventionTip,
    currentStep: attempt.currentStep
      ? { ...attempt.currentStep, isTerminal: true }
      : undefined,
  };
  simScenarioAttempts.set(String(attemptId), updated);
  return updated;
}

// --- Reactions, Reports, Challenge Rooms, Achievements, Notifications ---

export interface SimNotification {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

const simNotifications: SimNotification[] = [
  {
    id: "notif-1",
    title: "Moderation queue active",
    body: "New community reflections are held for human review before appearing publicly.",
    read: false,
    createdAt: "2026-12-05T10:00:00.000Z",
  },
  {
    id: "notif-2",
    title: "Offline Lesson Pack ready",
    body: "All 12 micro-lessons (including L12 Know your rights) can be saved for offline access.",
    read: false,
    createdAt: "2026-12-05T12:00:00.000Z",
  },
];

const simPostReactions = new Map<string, number>();
const simReports: Array<{ id: string; targetId: string; reason: string; status: string }> = [];
let simCommunityAlias = "Gentle-Acacia-204";

export function simGetCommunityAlias(): string {
  return simCommunityAlias;
}

export function simUpdateCommunityAlias(alias: string): string {
  simCommunityAlias = alias.trim() || simCommunityAlias;
  return simCommunityAlias;
}

export function simTogglePostReaction(postId: string, add: boolean): number {
  const curr = simPostReactions.get(postId) ?? 1;
  const next = Math.max(0, curr + (add ? 1 : -1));
  simPostReactions.set(postId, next);
  return next;
}

export function simGetPostReactionCount(postId: string): number {
  return simPostReactions.get(postId) ?? 1;
}

export function simCreateReport(targetId: string, reason: string) {
  const entry = {
    id: `rep-${Date.now()}`,
    targetId,
    reason,
    status: "PENDING",
  };
  simReports.unshift(entry);
  return entry;
}

export function simGetReports() {
  return [...simReports];
}

export function simGetAchievements(completedLessonsCount: number, completedChallengesCount: number) {
  return [
    {
      id: "ach-first-lesson",
      title: "First 3-Minute Lesson",
      description: "Complete your first SafeHer prevention lesson.",
      unlocked: completedLessonsCount >= 1,
    },
    {
      id: "ach-three-lessons",
      title: "Learning Path Explorer",
      description: "Complete 3 prevention lessons across any path.",
      unlocked: completedLessonsCount >= 3,
    },
    {
      id: "ach-daily-action",
      title: "Bystander Ally",
      description: "Complete today's daily prevention challenge.",
      unlocked: completedChallengesCount >= 1,
    },
  ];
}

export function simGetChallengeRooms() {
  return [
    {
      id: "room-campus-ally",
      name: "Campus Respect Circle",
      participantsCount: 18,
      status: "active",
    },
    {
      id: "room-digital-care",
      name: "Digital Safety Check-In",
      participantsCount: 12,
      status: "active",
    },
  ];
}

export function simGetNotifications(): SimNotification[] {
  return simNotifications.map((n) => ({ ...n }));
}

export function simMarkNotificationRead(id: string): void {
  const item = simNotifications.find((n) => n.id === id);
  if (item) item.read = true;
}

export function simMarkAllNotificationsRead(): void {
  for (const item of simNotifications) item.read = true;
}
