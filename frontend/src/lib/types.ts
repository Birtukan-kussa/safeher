export const SUPPORTED_LANGUAGES = ["en", "am", "om", "ti"] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export type TopicId = "boundaries" | "relationships" | "bystander" | "digital";

export interface LessonOption {
  id: string;
  text: string;
  isRecommended: boolean;
  feedback: string;
}

export interface LessonQuestion {
  prompt: string;
  options: LessonQuestionOption[];
}

export type LessonQuestionOption = LessonOption;

export interface Lesson {
  id: string;
  slug: string;
  pathId: string;
  topic: TopicId;
  topicLabel: string;
  title: string;
  summary: string;
  durationMinutes: number;
  concept: string;
  example: string;
  question: LessonQuestion;
  nextLessonSlug?: string;
}

export interface LessonSummary {
  id: string;
  slug: string;
  topic: TopicId;
  topicLabel: string;
  title: string;
  summary: string;
  durationMinutes: number;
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
  title: string;
  summary: string;
  setting: string;
  durationMinutes: number;
  contentWarning?: string;
  context: string;
  prompt: string;
  choices: ScenarioChoice[];
}

export interface ScenarioSummary {
  id: string;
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
