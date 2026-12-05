export const SUPPORTED_LANGUAGES = ["en", "am", "om", "ti"] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export type TopicId =
  | "understand-gbv"
  | "healthy-relationships"
  | "challenge-norms"
  | "support-someone"
  | "respect-school-work-online";

export type StatId = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";

export interface StatisticItem {
  id: StatId;
  figure: string;
  year: string;
  group: string;
  statement: string;
  source: string;
  confirmed: boolean;
  note?: string;
}

export interface LessonOption {
  id: string;
  text: string;
  isRecommended: boolean;
  feedback: string;
}

export interface LessonQuestion {
  prompt: string;
  options: LessonOption[];
}

export type LessonQuestionOption = LessonOption;

export interface Lesson {
  id: string;
  code: string;
  slug: string;
  pathId: string;
  topic: TopicId;
  topicLabel: string;
  title: string;
  summary: string;
  durationMinutes: number;
  contentWarning?: string;
  expertReviewNote?: string;
  comingSoon?: boolean;
  comingSoonNote?: string;
  concept: string;
  example: string;
  question: LessonQuestion;
  takeaway: string;
  nextLessonSlug?: string;
}

export interface LessonSummary {
  id: string;
  code: string;
  slug: string;
  topic: TopicId;
  topicLabel: string;
  title: string;
  summary: string;
  durationMinutes: number;
  contentWarning?: string;
  comingSoon?: boolean;
  comingSoonNote?: string;
}

export interface LearningPath {
  id: string;
  topic: TopicId;
  topicLabel: string;
  title: string;
  description: string;
  lessonCount: number;
  estimatedMinutes: number;
  lessons: LessonSummary[];
}

export interface LessonCompletionResult {
  lessonId: string;
  completed: boolean;
  completedAt: string;
}

export interface ScenarioChoice {
  id: string;
  label: string;
  isSafeChoice: boolean;
  feedback: string;
  preventionTip: string;
}

export interface Scenario {
  id: string;
  code: string;
  title: string;
  summary: string;
  setting: string;
  durationMinutes: number;
  contentWarning?: string;
  context: string;
  prompt: string;
  takeaway: string;
  relatedLessonCode?: string;
  relatedLessonSlug?: string;
  choices: ScenarioChoice[];
}

export interface ScenarioSummary {
  id: string;
  code: string;
  title: string;
  summary: string;
  setting: string;
  durationMinutes: number;
  contentWarning?: string;
}

export interface ScenarioAnswerResult {
  scenarioId: string;
  choiceId: string;
  isSafeChoice: boolean;
  feedback: string;
  preventionTip: string;
}

export interface MythOrFactItem {
  id: string;
  statement: string;
  answer: "MYTH" | "FACT";
  explanation: string;
}

export interface NormsPulseItem {
  id: string;
  statement: string;
  isTrue: false;
  explanation: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  actionSteps: string[];
  durationMinutes: number;
  dateLabel: string;
  completionCount: number;
  completedBySession?: boolean;
}

export interface ChallengeCompletionResult {
  challengeId: string;
  completionCount: number;
  completed: boolean;
}

export interface AssistantSource {
  id: string;
  title: string;
  reviewedBy: string;
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isFallback?: boolean;
  sources?: AssistantSource[];
  createdAt: string;
}

export interface AssistantReply {
  answer: string;
  isFallback: boolean;
  sources: AssistantSource[];
}

export type ModerationStatus = "PENDING_REVIEW" | "APPROVED" | "REJECTED";

export interface CommunityPrompt {
  id: string;
  title: string;
  promptText: string;
  topic: string;
  approvedPostCount: number;
}

export interface CommunityPost {
  id: string;
  promptId: string;
  body: string;
  language: Language;
  status: ModerationStatus;
  createdAt: string;
}

export interface AdminOverview {
  isDemoData: boolean;
  metrics: {
    lessonsCompleted: number;
    scenariosCompleted: number;
    dailyChallengesCompleted: number;
    pendingCommunityPosts: number;
    activePartnerInquiries: number;
  };
  languageBreakdown: Array<{
    language: Language;
    label: string;
    sharePercent: number;
  }>;
  partnerPipeline: Array<{
    stage: string;
    count: number;
  }>;
}

export interface FeaturedVideo {
  id: string;
  title: string;
  summary: string;
  durationMinutes: number;
  captionsLabel: string;
  keyTakeaway: string;
}

export interface ImpactSnapshot {
  isDemoData: boolean;
  learnersReached: number;
  lessonsCompleted: number;
  challengesCompleted: number;
}

export interface HomeData {
  featuredLesson: LessonSummary;
  dailyChallenge: Challenge;
  featuredScenario: ScenarioSummary;
  featuredVideo: FeaturedVideo;
  impactSnapshot: ImpactSnapshot;
}

export interface LocalLearningProgress {
  lastLessonSlug: string | null;
  completedLessonIds: string[];
  completedChallengeIds: string[];
}

export type StaffRole =
  | "ADMIN"
  | "MODERATOR"
  | "PARTNERSHIP_MANAGER"
  | "CONTENT_EDITOR";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  roleLabel: string;
}

export interface AdminSession {
  token: string;
  user: AdminUser;
  signedInAt: string;
  mode: "live" | "simulated";
}

export type SupportServiceCategory =
  | "legal"
  | "health"
  | "psychosocial"
  | "shelter"
  | "youth";

export interface SupportServiceEntry {
  id: string;
  name: string;
  category: SupportServiceCategory;
  region: string;
  city: string;
  description: string;
  accessNote: string;
  source: string;
  lastVerifiedAt: string;
  verificationStatus: "VERIFIED_TEMPLATE" | "VERIFIED";
  isDemoData: boolean;
}

export interface CommunityEvent {
  id: string;
  title: string;
  organiser: string;
  region: string;
  dateLabel: string;
  format: "in_person" | "online" | "hybrid";
  summary: string;
  isDemoData: boolean;
}

export type PartnerInquiryStatus = "NEW" | "CONTACTED" | "ACTIVE_PARTNER";

export interface PartnerInquiryRecord {
  id: string;
  organisationName: string;
  organisationType: "university" | "ngo" | "school" | "employer" | "other";
  contactEmail: string;
  message: string;
  status: PartnerInquiryStatus;
  createdAt: string;
}

export interface ApiTelemetryEntry {
  id: string;
  method: string;
  endpoint: string;
  status: number;
  mode: "live" | "simulated";
  timestamp: string;
  summary: string;
}

export interface InsightsSnapshot {
  isDemoData: boolean;
  statistics: StatisticItem[];
  platformTotals: {
    lessonsCompleted: number;
    scenariosCompleted: number;
    challengesCompleted: number;
    approvedReflections: number;
    normsPulseResponses: number;
    anonymousLearnersCount: number;
  };
  normsThresholdHidden: boolean;
}

export interface AnonymousLearnerSession {
  anonymousId: string;
  alias: string;
  recoveryCode: string;
  token: string;
  createdAt: string;
}

export interface ApiHealthStatus {
  status: string;
  service: string;
}

export interface ApiReadinessStatus {
  status: string;
  apiPrefix: string;
  database: {
    status: string;
    configured: boolean;
    connected: boolean;
    error?: string;
  };
}

export interface BackendRole {
  id: number;
  name: string;
  code?: string;
  description?: string;
}

export interface BackendPermission {
  id: number;
  code: string;
  description?: string;
}

export interface BackendUserProfile {
  id: number;
  displayName: string;
  email?: string;
  phone?: string;
  status: "active" | "suspended" | string;
  languageCode?: Language;
  captionsEnabled?: boolean;
  roles?: BackendRole[];
  createdAt?: string;
}

export interface HomepageBannerDto {
  id: number;
  code: string;
  status: "draft" | "published" | "archived" | string;
  translations?: Array<{
    languageCode: string;
    headline: string;
    subheadline?: string;
  }>;
}

export interface FeaturedContentDto {
  id: number;
  lessonId: number;
  sequenceNo: number;
}

export interface ContentCategoryDto {
  id: number;
  code: string;
  isActive: boolean;
  translations?: Array<{ languageCode: string; name: string }>;
}

export interface QuizOptionDto {
  id: number;
  optionText: string;
}

export interface QuizQuestionDto {
  id: number;
  sequenceNo: number;
  questionText: string;
  options: QuizOptionDto[];
}

export interface QuizSummaryDto {
  id: number | string;
  lessonId?: number | string;
  title: string;
  passingScore: number;
  status?: string;
  questions?: QuizQuestionDto[];
}

export interface QuizAttemptDto {
  id: number | string;
  quizId: number | string;
  status: "in_progress" | "submitted" | string;
  startedAt?: string;
}

export interface QuizAttemptResultDto {
  attemptId: number | string;
  quizId: number | string;
  score: number;
  passingScore: number;
  passed: boolean;
  totalQuestions: number;
  correctCount: number;
  submittedAt?: string;
}

export interface ScenarioStepDto {
  id: number | string;
  sequenceNo: number;
  promptText: string;
  isTerminal?: boolean;
  choices: Array<{
    id: number | string;
    sequenceNo: number;
    choiceText: string;
    nextStepId?: number | string | null;
  }>;
}

export interface ScenarioAttemptDto {
  id: number | string;
  scenarioId: number | string;
  status: "in_progress" | "completed" | "abandoned" | string;
  currentStep?: ScenarioStepDto;
  outcome?: string;
  feedback?: string;
}

export interface LearningProgressSummaryDto {
  completedLessonsCount: number;
  inProgressLessonsCount: number;
  totalLessonsCount: number;
  completionPercent: number;
}
