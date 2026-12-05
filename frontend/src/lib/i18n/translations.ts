import { SUPPORTED_LANGUAGES, type Language, type TopicId } from "@/lib/types";

export const DEFAULT_LANGUAGE: Language = "en";

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  am: "አማርኛ",
  om: "Afaan Oromo",
  ti: "ትግርኛ",
};

export const LANGUAGE_SHORT_LABELS: Record<Language, string> = {
  en: "EN",
  am: "አማ",
  om: "OM",
  ti: "ትግ",
};

export function isSupportedLanguage(value: string): value is Language {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

export interface TranslationDictionary {
  brandName: string;
  tagline: string;
  safetyNotice: string;
  footerPrivacy: string;
  skipToContent: string;
  demoDataLabel: string;
  minutesUnit: string;
  themeToggle: {
    switchToDark: string;
    switchToLight: string;
  };
  pages: {
    assistantTitle: string;
    assistantSubtitle: string;
    assistantLabel: string;
    assistantPlaceholder: string;
    assistantSend: string;
    assistantSending: string;
    assistantFallbackBadge: string;
    assistantSourceLabel: string;
    communityTitle: string;
    communitySubtitle: string;
    communityPromptLabel: string;
    communityHoldLabel: string;
    communityNotice: string;
    directoryTitle: string;
    directorySubtitle: string;
    directoryCardTitle: string;
    directoryCardBody: string;
    partnersTitle: string;
    partnersSubtitle: string;
    partnersCardTitle: string;
    partnersCardBody: string;
    adminTitle: string;
    adminSubtitle: string;
  };
  adminAuth: {
    portalBadge: string;
    signInTitle: string;
    signInSubtitle: string;
    learnerNote: string;
    emailLabel: string;
    passwordLabel: string;
    signInButton: string;
    signingInButton: string;
    signOutButton: string;
    signedInAs: string;
    demoAccountsTitle: string;
    demoAccountsNote: string;
    simulatedModeBadge: string;
    liveModeBadge: string;
    moderationTitle: string;
    moderationSubtitle: string;
    approveButton: string;
    rejectButton: string;
    partnerPipelineTitle: string;
    partnerPipelineSubtitle: string;
    telemetryTitle: string;
    telemetrySubtitle: string;
  };
  nav: {
    home: string;
    learn: string;
    practice: string;
    ask: string;
    more: string;
    challenges: string;
    community: string;
    directory: string;
    partners: string;
    ussd: string;
    mythOrFact: string;
    normsPulse: string;
    insights: string;
    anonymousPass: string;
    admin: string;
    closeMenu: string;
  };
  insightsPage: {
    title: string;
    subtitle: string;
    researchHeading: string;
    researchSubtitle: string;
    filterAll: string;
    filterConfirmed: string;
    filterPrevalence: string;
    filterAccess: string;
    confirmedBadge: string;
    verifyNoteBadge: string;
    comparisonHeading: string;
    comparisonSubtitle: string;
    platformHeading: string;
    platformSubtitle: string;
    normsHiddenNote: string;
  };
  anonymousAuth: {
    badge: string;
    title: string;
    subtitle: string;
    privacyWarning: string;
    createTab: string;
    restoreTab: string;
    aliasLabel: string;
    generateAliasButton: string;
    pinLabel: string;
    createButton: string;
    creatingButton: string;
    identifierLabel: string;
    restoreButton: string;
    restoringButton: string;
    activeTitle: string;
    recoveryCodeLabel: string;
    recoveryHint: string;
    signOutButton: string;
    deleteButton: string;
    deletedMessage: string;
  };
  safety: {
    quickExit: string;
    quickExitHint: string;
    camouflageLabel: string;
    camouflageDescription: string;
    camouflageBrand: string;
    deviceDataButton: string;
    deviceDataTitle: string;
    deviceDataIntro: string;
    savedItems: string[];
    clearMyData: string;
    dataClearedMessage: string;
    consentTitle: string;
    consentStoredHeading: string;
    consentStoredBody: string;
    consentNotStoredHeading: string;
    consentNotStoredBody: string;
    consentWarningHeading: string;
    consentWarningBody: string;
    consentAcceptButton: string;
  };
  ussd: {
    badge: string;
    title: string;
    subtitle: string;
    dialCodeLabel: string;
    inputPlaceholder: string;
    sendButton: string;
    resetButton: string;
  };
  ethiopiaStats: Array<{
    id: string;
    figure: string;
    year: string;
    group: string;
    statement: string;
    source: string;
    confirmed: boolean;
    note?: string;
  }>;
  statLabels: {
    year: string;
    group: string;
    source: string;
    needsCheck: string;
  };
  mythOrFact: {
    title: string;
    subtitle: string;
    mythButton: string;
    factButton: string;
    correctLabel: string;
    reviewLabel: string;
    nextButton: string;
    restartButton: string;
    progressLabel: string;
    showAllButton: string;
    cardModeButton: string;
  };
  normsPulse: {
    title: string;
    subtitle: string;
    introText: string;
    beforeLabel: string;
    afterLabel: string;
    trueButton: string;
    falseButton: string;
    explanationLabel: string;
    privacyNote: string;
    resetButton: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    startLessonCta: string;
    noSignupNote: string;
    browsePracticeCta: string;
    continueLearningTitle: string;
    continueLearningResume: string;
    continueLearningStart: string;
    dailyChallengeTitle: string;
    dailyChallengeCompletedBy: string;
    dailyChallengeAction: string;
    featuredScenarioTitle: string;
    featuredScenarioAction: string;
    featuredVideoTitle: string;
    featuredVideoWatchCta: string;
    featuredVideoHideCta: string;
    featuredVideoTakeawayLabel: string;
    impactTitle: string;
    sampleDataLabel: string;
    impactLearners: string;
    impactLessons: string;
    impactChallenges: string;
    completedBadge: string;
    quickNavHeading: string;
    howItWorksHeading: string;
    howItWorksSteps: Array<{ step: string; title: string; detail: string }>;
    topicsRibbonLabel: string;
    faqHeading: string;
    faqs: Array<{ q: string; a: string }>;
    quickNav: {
      askTitle: string;
      askDesc: string;
      communityTitle: string;
      communityDesc: string;
      supportTitle: string;
      supportDesc: string;
      partnerTitle: string;
      partnerDesc: string;
    };
  };
  learn: {
    title: string;
    subtitle: string;
    filterLabel: string;
    allTopics: string;
    topics: Record<TopicId, string>;
    openLesson: string;
    completedLabel: string;
    lessonCountLabel: string;
    backToLearn: string;
    conceptHeading: string;
    exampleHeading: string;
    questionHeading: string;
    feedbackHeading: string;
    takeawayHeading: string;
    comingSoonLabel: string;
    expertReviewLabel: string;
    warningTitle: string;
    continueButton: string;
    skipButton: string;
    skippedTitle: string;
    skippedBody: string;
    completeButton: string;
    completedMessage: string;
    nextLessonButton: string;
    lessonNotFound: string;
    offlineSaveButton: string;
    offlineSavedLabel: string;
    offlineDownloadPackButton: string;
    offlineDownloadSingleButton: string;
    offlinePackSavedNote: string;
    audioBadge: string;
    audioHeading: string;
    audioPlayButton: string;
    audioPauseButton: string;
    audioStopButton: string;
    audioTranscriptToggle: string;
  };
  practice: {
    title: string;
    subtitle: string;
    openScenario: string;
    backToPractice: string;
    warningTitle: string;
    continueButton: string;
    skipButton: string;
    skippedTitle: string;
    skippedBody: string;
    chooseActionHeading: string;
    feedbackHeading: string;
    preventionTipHeading: string;
    takeawayHeading: string;
    relatedLessonLabel: string;
    tryAnotherChoice: string;
    scenarioNotFound: string;
  };
  challenges: {
    title: string;
    subtitle: string;
    todayLabel: string;
    stepsHeading: string;
    completionsLabel: string;
    completeButton: string;
    completedButton: string;
    completedHelper: string;
    privacyNote: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandName: "SafeHer",
    tagline: "Learn. Recognise. Prevent.",
    safetyNotice:
      "Prevention & education only — not an emergency service or case-reporting tool.",
    footerPrivacy:
      "No learner account required. Anonymous does not mean untraceable.",
    skipToContent: "Skip to main content",
    demoDataLabel: "Demo data",
    minutesUnit: "min",
    themeToggle: {
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
    },
    pages: {
      assistantTitle: "Ask SafeHer",
      assistantSubtitle:
        "Answers come only from reviewed SafeHer prevention and education guides, with a safe fallback when a question falls outside verified material.",
      assistantLabel: "Ask a general prevention or awareness question",
      assistantPlaceholder:
        "Example: How can bystanders support someone safely without escalating harm?",
      assistantSend: "Send question",
      assistantSending: "Checking reviewed guides...",
      assistantFallbackBadge: "Safe fallback response",
      assistantSourceLabel: "Source",
      communityTitle: "Community",
      communitySubtitle:
        "Moderated topic prompts. New posts are held as PENDING_REVIEW until a human moderator approves them.",
      communityPromptLabel: "Community prompt",
      communityHoldLabel: "Hold policy",
      communityNotice:
        "New submissions are never auto-published and never ask for personal experiences. A human moderator reviews every post before display.",
      directoryTitle: "Find Support",
      directorySubtitle:
        "Verified support information only. Every listing requires a documented source and verification date.",
      directoryCardTitle: "Verified listings only",
      directoryCardBody:
        "No unverified hotlines or facilities are displayed. Verified listings appear here once reviewed and connected to the backend service directory.",
      partnersTitle: "Partner with us",
      partnersSubtitle:
        "Universities, NGOs, schools, and employers can partner with SafeHer for prevention workshops and community training.",
      partnersCardTitle: "Organisation partnership enquiry",
      partnersCardBody:
        "Ready to connect to partner enquiries and upcoming community events.",
      adminTitle: "Admin Overview",
      adminSubtitle:
        "Staff and admin overview. All synthetic metrics are clearly labelled Demo data.",
    },
    adminAuth: {
      portalBadge: "Staff & Admin Sign-In",
      signInTitle: "Sign in to SafeHer Admin",
      signInSubtitle:
        "Learners never create accounts or sign in. Only authorised administrators, moderators, and partnership managers sign in here.",
      learnerNote:
        "Looking for lessons or support? Learners use SafeHer anonymously without signing in.",
      emailLabel: "Staff email",
      passwordLabel: "Password",
      signInButton: "Sign in",
      signingInButton: "Signing in...",
      signOutButton: "Sign out",
      signedInAs: "Signed in as",
      demoAccountsTitle: "Staff access presets (for evaluation)",
      demoAccountsNote:
        "Select a staff role below to prefill credentials.",
      simulatedModeBadge: "Simulated REST Backend (/api/v1)",
      liveModeBadge: "Live API Connected",
      moderationTitle: "Community Moderation Queue",
      moderationSubtitle:
        "Submitted reflections start as PENDING_REVIEW and appear publicly only after moderator approval.",
      approveButton: "Approve",
      rejectButton: "Reject",
      partnerPipelineTitle: "Organisation Partner Enquiries",
      partnerPipelineSubtitle:
        "Enquiries submitted from Partners & Events appear here in real time.",
      telemetryTitle: "Simulated Backend API Activity",
      telemetrySubtitle:
        "Recent /api/v1 requests handled across pages in this browser session.",
    },
    nav: {
      home: "Home",
      learn: "Learn",
      practice: "Practice",
      ask: "Ask",
      more: "More",
      challenges: "Daily Challenges",
      community: "Community",
      directory: "Support Directory",
      partners: "Partners & Events",
      ussd: "USSD Simulation",
      mythOrFact: "Myth or Fact",
      normsPulse: "Norms Pulse",
      insights: "Insights",
      anonymousPass: "Sign up / Sign in",
      admin: "Admin Overview",
      closeMenu: "Close menu",
    },
    insightsPage: {
      title: "Ethiopia GBV Insights & Learning Pulse",
      subtitle:
        "Verified national survey indicators paired with anonymous platform prevention activity.",
      researchHeading: "Ethiopian Evidence Register (A–H)",
      researchSubtitle:
        "Every indicator shows its year, surveyed group, documented source, and whether full-report confirmation is complete.",
      filterAll: "All 8 indicators",
      filterConfirmed: "Confirmed only",
      filterPrevalence: "Norms & prevalence",
      filterAccess: "Help-seeking & access",
      confirmedBadge: "Confirmed",
      verifyNoteBadge: "Check in full report",
      comparisonHeading: "Key Shifts & Gaps at a Glance",
      comparisonSubtitle:
        "Understanding norms and barriers helps communities focus prevention where it matters most.",
      platformHeading: "Platform Learning Snapshot",
      platformSubtitle:
        "Aggregate activity across lessons, scenarios, challenges, and Norms Pulse.",
      normsHiddenNote:
        "Norms Pulse breakdowns are hidden when a group has fewer than 10 responses. Norms Pulse is a learning indicator, not a prevalence survey.",
    },
    anonymousAuth: {
      badge: "Optional · Zero Personal Info",
      title: "Anonymous Sign up & Sign in",
      subtitle:
        "Sign up or sign in without your name, email, or phone number to save and restore completed lessons using a neutral nickname and passcode.",
      privacyWarning:
        "Important: Anonymous does not mean untraceable. Only register an alias if you want to carry progress across sessions, and clear device data anytime.",
      createTab: "Sign up",
      restoreTab: "Sign in",
      aliasLabel: "Neutral nickname (no real names or email)",
      generateAliasButton: "Generate neutral nickname",
      pinLabel: "Passcode (PIN or word)",
      createButton: "Sign up anonymously",
      creatingButton: "Signing up...",
      identifierLabel: "Your nickname or recovery code",
      restoreButton: "Sign in",
      restoringButton: "Signing in...",
      activeTitle: "Anonymous signup active",
      recoveryCodeLabel: "Save this recovery code (only shown to you)",
      recoveryHint:
        "Use your nickname or recovery code with your passcode if you switch devices. No email or phone recovery exists.",
      signOutButton: "Sign out",
      deleteButton: "Delete my signup",
      deletedMessage: "Your anonymous signup has been deleted.",
    },
    safety: {
      quickExit: "Quick Exit",
      quickExitHint: "Leaves immediately (Esc twice). Does not clear browser history.",
      camouflageLabel: "Camouflage mode",
      camouflageDescription: "Disguises the interface and browser tab.",
      camouflageBrand: "Daily Learning",
      deviceDataButton: "Device data & privacy",
      deviceDataTitle: "What's saved on this device",
      deviceDataIntro:
        "Everything below stays only in this browser on your device. Nothing is linked to an account or personal identity.",
      savedItems: [
        "Language preference (English, አማርኛ, Afaan Oromo, or ትግርኛ)",
        "Light or dark appearance setting",
        "Camouflage mode preference",
        "Lessons and daily challenges you marked complete",
        "Privacy notice acknowledgement",
      ],
      clearMyData: "Clear my data",
      dataClearedMessage:
        "Saved preferences and lesson progress on this device have been cleared.",
      consentTitle: "Before you begin",
      consentStoredHeading: "What is stored on this device",
      consentStoredBody:
        "Your language, theme, camouflage preference, and lesson or challenge completions are saved locally in this browser.",
      consentNotStoredHeading: "What is not stored",
      consentNotStoredBody:
        "We do not ask for or store your name, account, phone number, location, personal experiences, or raw Ask SafeHer chat history.",
      consentWarningHeading: "Anonymous is not untraceable",
      consentWarningBody:
        "Someone who checks your phone, browser history, or network may still see you visited this page. Quick Exit (or pressing Esc twice) opens a neutral site immediately, but does not clear browser history.",
      consentAcceptButton: "I understand, continue",
    },
    ussd: {
      badge: "Simulation",
      title: "USSD Menu Simulation",
      subtitle:
        "Interactive simulation showing how SafeHer micro-lessons and daily steps could work on basic phones without mobile data.",
      dialCodeLabel: "Simulated session",
      inputPlaceholder: "Reply (e.g. 1, 2, 3, or 0)",
      sendButton: "Send",
      resetButton: "Restart *847#",
    },
    ethiopiaStats: [
      {
        id: "A",
        figure: "30%",
        year: "2024–25",
        group: "Women who have ever had a husband or partner",
        statement:
          "of women who have ever had a husband or partner have experienced physical, emotional, or sexual violence from him (lifetime experience). The 2024–25 survey asked a wider group than earlier surveys, so do not compare it directly with 2016.",
        source: "Ethiopia DHS 2024–25 Key Indicators Report",
        confirmed: true,
      },
      {
        id: "C",
        figure: "55%",
        year: "2024–25",
        group: "Women (attitudes toward wife-beating)",
        statement:
          "of women believe a husband is justified in beating his wife for at least one listed reason (burning food, arguing, going out without telling him, neglecting children, refusing sex). It was 63% in 2016 (needs checking in full report).",
        source: "Ethiopia DHS 2024–25 summary report",
        confirmed: true,
        note: "The 63% (2016) comparison figure is awaiting verification in the full report tables.",
      },
      {
        id: "G",
        figure: "Barriers",
        year: "15 July 2025",
        group: "Survivors & help-seekers in Ethiopia",
        statement:
          "Lack of awareness of services and fear of stigma and retaliation are documented barriers to seeking help.",
        source: "ACAPS, Ethiopia GBV Secondary Data Review (15 July 2025)",
        confirmed: true,
      },
    ],
    statLabels: {
      year: "Year",
      group: "Group",
      source: "Source",
      needsCheck: "Check in full report",
    },
    mythOrFact: {
      title: "Myth or Fact",
      subtitle:
        "20 quick checks to separate common myths from facts about safety, consent, and respect.",
      mythButton: "Myth",
      factButton: "Fact",
      correctLabel: "Correct",
      reviewLabel: "Here is the fact",
      nextButton: "Next statement",
      restartButton: "Start again",
      progressLabel: "Statement",
      showAllButton: "Show all 20",
      cardModeButton: "One by one",
    },
    normsPulse: {
      title: "Norms Pulse",
      subtitle: "Before and after a learning path",
      introText:
        "Mark each statement true or false. There are no right or wrong people here. You will see a short explanation after each answer. Your answers are not linked to your name.",
      beforeLabel: "Before learning",
      afterLabel: "After learning",
      trueButton: "True",
      falseButton: "False",
      explanationLabel: "Explanation",
      privacyNote:
        "This is a learning indicator, not a survey of how common violence is. Any group with fewer than 10 responses is hidden.",
      resetButton: "Reset responses",
    },
    home: {
      heroEyebrow: "",
      heroTitle: "Learn. Recognise. Prevent.",
      heroSubtitle:
        "Short 3-minute lessons, real-life situations to practise, and calm guidance you can read at your own pace in English, አማርኛ, or Afaan Oromo.",
      startLessonCta: "Start a 3-minute lesson",
      noSignupNote: "Open to everyone — no account or sign-up needed.",
      browsePracticeCta: "Try a scenario",
      continueLearningTitle: "Pick up a short lesson",
      continueLearningResume: "Where you left off",
      continueLearningStart: "Start with this one",
      dailyChallengeTitle: "Today's small step",
      dailyChallengeCompletedBy: "people did this today",
      dailyChallengeAction: "See today's steps",
      featuredScenarioTitle: "What would you do?",
      featuredScenarioAction: "Try this scenario",
      featuredVideoTitle: "Short video",
      featuredVideoWatchCta: "Read video summary",
      featuredVideoHideCta: "Hide summary",
      featuredVideoTakeawayLabel: "Main takeaway",
      impactTitle: "How people are using SafeHer",
      sampleDataLabel: "Sample data",
      impactLearners: "Learners reached",
      impactLessons: "Lessons finished",
      impactChallenges: "Daily steps completed",
      completedBadge: "Done",
      quickNavHeading: "Other places to go",
      howItWorksHeading: "",
      howItWorksSteps: [],
      topicsRibbonLabel: "",
      faqHeading: "A few quick answers",
      faqs: [
        {
          q: "Do I need an account or personal details?",
          a: "No. Everything here is open to read and practise without signing up.",
        },
        {
          q: "What if a scenario feels too heavy?",
          a: "Every sensitive scenario starts with a short warning and a skip button, so you can move past it right away.",
        },
        {
          q: "Is SafeHer an emergency hotline or reporting tool?",
          a: "No. SafeHer is for prevention and learning. Verified support information is listed under Find Support.",
        },
      ],
      quickNav: {
        askTitle: "Ask SafeHer",
        askDesc: "Ask a question and get an answer from reviewed guides.",
        communityTitle: "Community",
        communityDesc: "Share thoughts on weekly prompts, reviewed before posting.",
        supportTitle: "Find Support",
        supportDesc: "Verified local support information and resources.",
        partnerTitle: "Partner with us",
        partnerDesc: "Work with us for school, campus, or workplace sessions.",
      },
    },
    learn: {
      title: "Learn",
      subtitle:
        "Short 2–3 minute micro-lessons designed for clarity, respect, and practical prevention.",
      filterLabel: "Filter by topic",
      allTopics: "All topics",
      topics: {
        "understand-gbv": "Understand GBV",
        "healthy-relationships": "Healthy relationships",
        "challenge-norms": "Challenge harmful norms",
        "support-someone": "Support someone",
        "respect-school-work-online": "Respect at school, work & online",
      },
      openLesson: "Start lesson",
      completedLabel: "Completed",
      lessonCountLabel: "lessons",
      backToLearn: "Back to all learning paths",
      conceptHeading: "Concept",
      exampleHeading: "Example",
      questionHeading: "Quick check",
      feedbackHeading: "Feedback",
      takeawayHeading: "Takeaway",
      comingSoonLabel: "Coming soon",
      expertReviewLabel: "Subject-expert review",
      warningTitle: "Content warning",
      continueButton: "Continue to lesson",
      skipButton: "Skip this lesson",
      skippedTitle: "Lesson skipped",
      skippedBody:
        "You can skip sensitive topics at any time and choose another lesson whenever you are ready.",
      completeButton: "Mark lesson complete",
      completedMessage:
        "Lesson recorded for this browser session. Thank you for investing time in prevention.",
      nextLessonButton: "Continue to next lesson",
      lessonNotFound: "We could not find that micro-lesson.",
      offlineSaveButton: "Save offline",
      offlineSavedLabel: "Saved offline",
      offlineDownloadPackButton: "Download offline lesson pack",
      offlineDownloadSingleButton: "Download lesson file",
      offlinePackSavedNote: "Saved on this device for low-data & offline reading.",
      audioBadge: "Audio lesson",
      audioHeading: "Listen to this 3-minute lesson",
      audioPlayButton: "Listen",
      audioPauseButton: "Pause",
      audioStopButton: "Stop",
      audioTranscriptToggle: "Audio script",
    },
    practice: {
      title: "Practice",
      subtitle:
        "Fictional, expert-reviewed \"What would you do?\" scenarios for safe bystander and prevention choices.",
      openScenario: "Try scenario",
      backToPractice: "Back to all scenarios",
      warningTitle: "Optional content warning",
      continueButton: "Continue to scenario",
      skipButton: "Skip scenario",
      skippedTitle: "Scenario skipped",
      skippedBody:
        "Taking care of your wellbeing comes first. You can return to learning paths or choose another topic anytime.",
      chooseActionHeading: "What would you do?",
      feedbackHeading: "Prevention & bystander feedback",
      preventionTipHeading: "Key takeaway",
      takeawayHeading: "Takeaway",
      relatedLessonLabel: "Related lesson",
      tryAnotherChoice: "Explore another option",
      scenarioNotFound: "We could not find that scenario.",
    },
    challenges: {
      title: "Daily Challenges",
      subtitle:
        "Small, practical 3-minute actions you can take today. Only aggregate completion counts are shown.",
      todayLabel: "Today's 3-minute challenge",
      stepsHeading: "How to complete today's challenge",
      completionsLabel: "Community completions",
      completeButton: "I completed today's challenge",
      completedButton: "Challenge completed",
      completedHelper:
        "Thank you! Your completion has been added to today's aggregate count.",
      privacyNote:
        "We never ask you to share personal experiences or track individual identity.",
    },
  },
  am: {
    brandName: "SafeHer",
    tagline: "ይማሩ። ይወቁ። ይከላከሉ።",
    safetyNotice:
      "የመከላከልና የትምህርት መድረክ ብቻ ነው — የአደጋ ጊዜ አገልግሎት ወይም የጉዳይ ሪፖርት መድረክ አይደለም።",
    footerPrivacy:
      "መለያ መክፈት አያስፈልግም። ስም-አልባ መሆን ሙሉ በሙሉ አይታይም ማለት አይደለም።",
    skipToContent: "ወደ ዋናው ይዘት ይለፉ",
    demoDataLabel: "የሙከራ ውሂብ (Demo data)",
    minutesUnit: "ደቂቃ",
    themeToggle: {
      switchToDark: "ወደ ጨለማ ገጽታ ቀይር",
      switchToLight: "ወደ ብርሃን ገጽታ ቀይር",
    },
    pages: {
      assistantTitle: "SafeHer ይጠይቁ",
      assistantSubtitle:
        "መልሶች የሚመጡት ከተገመገሙ የመከላከል እና የትምህርት ምንጮች ብቻ ነው።",
      assistantLabel: "ስለ መከላከል ወይም ግንዛቤ አጠቃላይ ጥያቄ ይጠይቁ",
      assistantPlaceholder:
        "ምሳሌ፡ ታዛቢዎች ግጭት ሳያባብሱ አንድን ሰው በደህንነት እንዴት መደገፍ ይችላሉ?",
      assistantSend: "ጥያቄ ላክ",
      assistantSending: "የተገመገሙ መረጃዎችን በመፈተሽ ላይ...",
      assistantFallbackBadge: "ጥንቃቄ የተሞላበት መልስ",
      assistantSourceLabel: "ምንጭ",
      communityTitle: "ማህበረሰብ",
      communitySubtitle:
        "በጥንቃቄ የሚመሩ የውይይት ርዕሶች። አዲስ ጽሑፎች አወያይ እስኪያጸድቃቸው ድረስ በPENDING_REVIEW ይቆያሉ።",
      communityPromptLabel: "የማህበረሰብ ርዕስ",
      communityHoldLabel: "የግምገማ ፖሊሲ",
      communityNotice:
        "አዲስ ጽሑፎች በራስ-ሰር አይታተሙም፤ የግል ገጠመኝንም አይጠይቁም። ሰብአዊ አወያይ ከመታተሙ በፊት ይገመግማል።",
      directoryTitle: "ድጋፍ ያግኙ",
      directorySubtitle:
        "የተረጋገጡ የድጋፍ መረጃዎች ብቻ። እያንዳንዱ መረጃ ምንጭ እና የተረጋገጠበት ቀን ያስፈልገዋል።",
      directoryCardTitle: "የተረጋገጡ ዝርዝሮች ብቻ",
      directoryCardBody:
        "ያልተረጋገጡ ስልክ ቁጥሮች ወይም ተቋማት አይታዩም። የተረጋገጡ ዝርዝሮች ሲገናኙ እዚህ ይታያሉ።",
      partnersTitle: "ከእኛ ጋር ይተባበሩ",
      partnersSubtitle:
        "ዩኒቨርሲቲዎች፣ መንግሥታዊ ያልሆኑ ድርጅቶች፣ ትምህርት ቤቶች እና ቀጣሪዎች ለስልጠና ከSafeHer ጋር መተባበር ይችላሉ።",
      partnersCardTitle: "የድርጅት አጋርነት ጥያቄ",
      partnersCardBody: "ከአጋርነት ጥያቄዎች እና ከማህበረሰብ ዝግጅቶች ጋር ለመገናኘት ዝግጁ ነው።",
      adminTitle: "የአስተዳዳሪ አጠቃላይ እይታ",
      adminSubtitle: "የሰራተኞች እና የአስተዳዳሪ እይታ። ሁሉም የሙከራ ቁጥሮች Demo data ተብለው ተሰይመዋል።",
    },
    adminAuth: {
      portalBadge: "የሰራተኞች እና አስተዳዳሪ መግቢያ",
      signInTitle: "ወደ SafeHer የአስተዳዳሪ ገጽ ይግቡ",
      signInSubtitle:
        "ተማሪዎች መለያ አይፈጥሩም ወይም አይገቡም። የተፈቀደላቸው አስተዳዳሪዎች፣ አወያዮች እና የአጋርነት ኃላፊዎች ብቻ እዚህ ይገባሉ።",
      learnerNote:
        "ትምህርት ወይም ድጋፍ ይፈልጋሉ? ተማሪዎች ያለመግባት በነፃነት SafeHer ይጠቀማሉ።",
      emailLabel: "የሰራተኛ ኢሜይል",
      passwordLabel: "የይለፍ ቃል",
      signInButton: "ግባ",
      signingInButton: "በመግባት ላይ...",
      signOutButton: "ውጣ",
      signedInAs: "የገቡት እንደ",
      demoAccountsTitle: "የሰራተኛ መለያ ምሳሌዎች (ለግምገማ)",
      demoAccountsNote:
        "ሚና-ተኮር መግቢያን ለመሞከር ከታች ያለውን ይጫኑ።",
      simulatedModeBadge: "የተመሰለ REST Backend (/api/v1)",
      liveModeBadge: "ቀጥታ API ተገናኝቷል",
      moderationTitle: "የማህበረሰብ ግምገማ ወረፋ",
      moderationSubtitle:
        "አዳዲስ ጽሑፎች በPENDING_REVIEW ሁኔታ ይያዛሉ፤ የሚታተሙት አወያይ ሲያጸድቃቸው ብቻ ነው።",
      approveButton: "አጽድቅ",
      rejectButton: "አትቀበል",
      partnerPipelineTitle: "የድርጅት አጋርነት ጥያቄዎች",
      partnerPipelineSubtitle: "ከአጋሮች ገጽ የተላኩ ጥያቄዎች እዚህ ይታያሉ።",
      telemetryTitle: "የተመሰለ የBackend API እንቅስቃሴ",
      telemetrySubtitle: "በዚህ ክፍለ ጊዜ በገጾች ላይ የተደረጉ የቅርብ ጊዜ /api/v1 ጥያቄዎች።",
    },
    nav: {
      home: "መነሻ",
      learn: "ይማሩ",
      practice: "ልምምድ",
      ask: "ይጠይቁ",
      more: "ተጨማሪ",
      challenges: "የዕለቱ ፈተና",
      community: "ማህበረሰብ",
      directory: "የድጋፍ መረጃ",
      partners: "አጋሮች እና ዝግጅቶች",
      ussd: "የUSSD ማስመሰያ (Simulation)",
      mythOrFact: "አፈ ታሪክ ወይም እውነታ",
      normsPulse: "የአመለካከት ምልከታ (Norms Pulse)",
      insights: "ግንዛቤዎች (Insights)",
      anonymousPass: "ተመዝገብ / ግባ",
      admin: "አስተዳዳሪ",
      closeMenu: "ዝርዝሩን ዝጋ",
    },
    insightsPage: {
      title: "የኢትዮጵያ የግንዛቤ እና የመማሪያ መረጃዎች",
      subtitle:
        "የተረጋገጡ ብሔራዊ የዳሰሳ ጥናት አመልካቾች ከስም-አልባ የመከላከል ትምህርት እንቅስቃሴ ጋር።",
      researchHeading: "የኢትዮጵያ መረጃ መዝገብ (A–H)",
      researchSubtitle:
        "እያንዳንዱ መረጃ ዓመቱን፣ የተጠናውን ቡድን፣ ምንጩን እና የማረጋገጫ ሁኔታውን ያሳያል።",
      filterAll: "ሁሉም 8 መረጃዎች",
      filterConfirmed: "የተረጋገጡ ብቻ",
      filterPrevalence: "አመለካከቶች እና ስርጭት",
      filterAccess: "እርዳታ ፍለጋ እና ተደራሽነት",
      confirmedBadge: "ተረጋግጧል",
      verifyNoteBadge: "በሙሉ ሪፖርት ያረጋግጡ",
      comparisonHeading: "ዋና ዋና ለውጦች እና ክፍተቶች",
      comparisonSubtitle: "ልማዶችን እና እንቅፋቶችን መረዳት የመከላከል ስራን ለማጠናከር ይረዳል።",
      platformHeading: "የመድረኩ የመማር አጠቃላይ እይታ",
      platformSubtitle: "በትምህርቶች፣ ሁኔታዎች እና ዕለታዊ ፈተናዎች ላይ የተመዘገቡ አጠቃላይ ቁጥሮች።",
      normsHiddenNote:
        "ከ10 በታች መልሶች ያሉት ቡድን ለግላዊነት ጥበቃ ይደበቃል። Norms Pulse የመማር አመልካች እንጂ የጥቃት መጠን ጥናት አይደለም።",
    },
    anonymousAuth: {
      badge: "አማራጭ · ያለ ግል መረጃ",
      title: "ስም-አልባ ምዝገባ እና መግቢያ (Sign up / Sign in)",
      subtitle:
        "ትምህርቶችዎን ለማስቀመጥ እና ለመመለስ እውነተኛ ስም፣ ኢሜይል ወይም ስልክ ቁጥር ሳይሰጡ በቅጽል ስም ይመዝገቡ ወይም ይግቡ።",
      privacyWarning:
        "ማሳሰቢያ፡ ስም-አልባ መሆን ሙሉ በሙሉ የማይታይ ማለት አይደለም። ሂደትዎን ማስቀመጥ ሲፈልጉ ብቻ ይመዝገቡ፤ በፈለጉት ጊዜ መረጃውን ማጥፋት ይችላሉ።",
      createTab: "ተመዝገብ (Sign up)",
      restoreTab: "ግባ (Sign in)",
      aliasLabel: "ገለልተኛ ቅጽል ስም (እውነተኛ ስም ወይም ኢሜይል አይጻፉ)",
      generateAliasButton: "ቅጽል ስም ፍጠር",
      pinLabel: "የይለፍ ኮድ (PIN)",
      createButton: "በስም-አልባ ተመዝገብ",
      creatingButton: "በመመዝገብ ላይ...",
      identifierLabel: "ቅጽል ስምዎ ወይም የመልሶ ማግኛ ኮድ",
      restoreButton: "ግባ (Sign in)",
      restoringButton: "በመግባት ላይ...",
      activeTitle: "ስም-አልባ ምዝገባ ንቁ ነው",
      recoveryCodeLabel: "ይህን የመልሶ ማግኛ ኮድ ያስቀምጡ",
      recoveryHint:
        "መሳሪያ ከቀየሩ በቅጽል ስምዎ እና በኮድዎ ይመለሱ። የኢሜይል ወይም የስልክ ማገገሚያ የለም።",
      signOutButton: "ውጣ",
      deleteButton: "ምዝገባዬን አጥፋ",
      deletedMessage: "ስም-አልባ ምዝገባዎ ተሰርዟል።",
    },
    safety: {
      quickExit: "ፈጣን መውጫ",
      quickExitHint: "ወዲያውኑ ይወጣል (Esc ሁለት ጊዜ)። የአሳሽ ታሪክን ግን አያጸዳም።",
      camouflageLabel: "መሸፈኛ ሁኔታ (Camouflage)",
      camouflageDescription: "ገጽታውን እና የአሳሽ መስኮቱን ስም ይሸፍናል።",
      camouflageBrand: "Daily Learning",
      deviceDataButton: "የመሣሪያ ውሂብ እና ግላዊነት",
      deviceDataTitle: "በዚህ መሣሪያ ላይ የተቀመጠው ምንድን ነው",
      deviceDataIntro:
        "ከታች ያለው ሁሉ በዚህ አሳሽ ውስጥ ብቻ ይቀመጣል፤ ከማንኛውም መለያ ወይም ግላዊ ማንነት ጋር አይገናኝም።",
      savedItems: [
        "የቋንቋ ምርጫ (English፣ አማርኛ፣ Afaan Oromo ወይም ትግርኛ)",
        "የብርሃን ወይም የጨለማ ገጽታ ምርጫ",
        "የመሸፈኛ ሁኔታ ምርጫ",
        "ያጠናቀቋቸው ትምህርቶች እና የዕለቱ ፈተናዎች",
        "የግላዊነት ማስታወቂያ ስምምነት",
      ],
      clearMyData: "ውሂቤን አጽዳ",
      dataClearedMessage: "በዚህ መሣሪያ ላይ የተቀመጡ ምርጫዎች እና የትምህርት ሂደቶች ጸድተዋል።",
      consentTitle: "ከመጀመርዎ በፊት",
      consentStoredHeading: "በዚህ መሣሪያ ላይ የሚቀመጠው",
      consentStoredBody:
        "የቋንቋ፣ የገጽታ፣ የመሸፈኛ ምርጫ እና ያጠናቀቋቸው ትምህርቶች በዚህ አሳሽ ውስጥ ብቻ ይቀመጣሉ።",
      consentNotStoredHeading: "የማይቀመጠው",
      consentNotStoredBody:
        "ስም፣ መለያ፣ ስልክ ቁጥር፣ አድራሻ፣ የግል ታሪክ ወይም የSafeHer ውይይት አንጠይቅም አናስቀምጥም።",
      consentWarningHeading: "ስም-አልባ መሆን አይታይም ማለት አይደለም",
      consentWarningBody:
        "ስልክዎን፣ የአሳሽ ታሪክዎን ወይም ኔትወርክዎን የሚያይ ሰው ገጹን መጎብኘትዎን ሊያይ ይችላል። ፈጣን መውጫ (Esc ሁለት ጊዜ) ወዲያውኑ ቢያወጣም የአሳሽ ታሪክን አያጸዳም።",
      consentAcceptButton: "ገብቶኛል፣ ቀጥል",
    },
    ussd: {
      badge: "Simulation",
      title: "የUSSD ምናሌ ማስመሰያ",
      subtitle:
        "ያለ ኢንተርኔት በተራ ስልኮች ላይ የSafeHer አጫጭር ትምህርቶች እንዴት ሊሰሩ እንደሚችሉ የሚያሳይ የሙከራ ማስመሰያ (simulation)።",
      dialCodeLabel: "የሙከራ ክፍለ-ጊዜ",
      inputPlaceholder: "ምላሽ (ለምሳሌ 1፣ 2፣ 3 ወይም 0)",
      sendButton: "ላክ",
      resetButton: "*847# እንደገና ጀምር",
    },
    ethiopiaStats: [
      {
        id: "A",
        figure: "30%",
        year: "2024–25",
        group: "ባል ወይም የፍቅር አጋር የነበራቸው ሴቶች",
        statement:
          "ባል ወይም የፍቅር አጋር የነበራቸው ሴቶች በሕይወታቸው አካላዊ፣ ስሜታዊ ወይም ወሲባዊ ጥቃት ደርሶባቸዋል። የ2024–25 ጥናቱ ከቀደሙት ጥናቶች ሰፋ ያለ ቡድን ስለጠየቀ ከ2016 ጋር በቀጥታ አያነጻጽሩ።",
        source: "Ethiopia DHS 2024–25 Key Indicators Report",
        confirmed: true,
      },
      {
        id: "C",
        figure: "55%",
        year: "2024–25",
        group: "ሴቶች (ባል ሚስቱን ስለመምታት ያላቸው አመለካከት)",
        statement:
          "ከተዘረዘሩት ምክንያቶች በአንዱ (ምግብ ማቃጠል፣ መከራከር፣ ሳይነግሩ መውጣት፣ ልጆችን ቸል ማለት፣ ወሲብ እምቢ ማለት) ባል ሚስቱን ቢመታ ትክክል ነው ብለው ያምናሉ (በ2016 63% ነበር — በሙሉ ሪፖርቱ ማረጋገጥ ያስፈልጋል)።",
        source: "Ethiopia DHS 2024–25 summary report",
        confirmed: true,
        note: "የ2016ቱ 63% ቁጥር በሙሉ ሪፖርቱ ሰንጠረዥ ማረጋገጥ ይጠይቃል።",
      },
      {
        id: "G",
        figure: "እንቅፋቶች",
        year: "15 July 2025",
        group: "በኢትዮጵያ እርዳታ ፈላጊዎች",
        statement:
          "የአገልግሎቶችን መኖር አለማወቅ እንዲሁም የመገለል እና የበቀል ፍርሃት እርዳታ ለመጠየቅ የተመዘገቡ እንቅፋቶች ናቸው።",
        source: "ACAPS, Ethiopia GBV Secondary Data Review (15 July 2025)",
        confirmed: true,
      },
    ],
    statLabels: {
      year: "ዓመት",
      group: "ቡድን",
      source: "ምንጭ",
      needsCheck: "በሙሉ ሪፖርቱ ይረጋገጥ",
    },
    mythOrFact: {
      title: "አፈ ታሪክ ወይም እውነታ",
      subtitle: "ስለ ደህንነት፣ ፈቃድ እና መከባበር የተለመዱ አመለካከቶችን የሚፈትሹ 20 አጫጭር ነጥቦች።",
      mythButton: "አፈ ታሪክ (Myth)",
      factButton: "እውነታ (Fact)",
      correctLabel: "ትክክል",
      reviewLabel: "እውነታው ይህ ነው",
      nextButton: "ቀጣይ",
      restartButton: "እንደገና ጀምር",
      progressLabel: "ነጥብ",
      showAllButton: "ሁሉንም 20 አሳይ",
      cardModeButton: "አንድ በአንድ",
    },
    normsPulse: {
      title: "Norms Pulse",
      subtitle: "ከትምህርት በፊት እና በኋላ",
      introText:
        "እያንዳንዱን ዓረፍተ ነገር እውነት ወይም ሐሰት ብለው ይምረጡ። ከእያንዳንዱ መልስ በኋላ አጭር ማብራሪያ ያያሉ። መልሶችዎ ከስምዎ ጋር አይገናኙም።",
      beforeLabel: "ከትምህርት በፊት",
      afterLabel: "ከትምህርት በኋላ",
      trueButton: "እውነት",
      falseButton: "ሐሰት",
      explanationLabel: "ማብራሪያ",
      privacyNote:
        "ይህ የመማሪያ አመልካች እንጂ ጥቃት ምን ያህል የተለመደ እንደሆነ የሚለካ ጥናት አይደለም። ከ10 በታች ምላሽ ያለው ቡድን ይደበቃል።",
      resetButton: "መልሶችን አጽዳ",
    },
    home: {
      heroEyebrow: "",
      heroTitle: "ይማሩ። ይወቁ። ይከላከሉ።",
      heroSubtitle:
        "በአማርኛ፣ በእንግሊዝኛ እና በአፋን ኦሮሞ የተዘጋጁ አጫጭር የ3 ደቂቃ ትምህርቶችን እና የተግባር ሁኔታዎችን በራስዎ ጊዜ ይመልከቱ።",
      startLessonCta: "የ3 ደቂቃ ትምህርት ይጀምሩ",
      noSignupNote: "ለሁሉም ክፍት ነው — መመዝገብ አያስፈልግም።",
      browsePracticeCta: "ሁኔታ ይሞክሩ",
      continueLearningTitle: "አጭር ትምህርት",
      continueLearningResume: "ካቆሙበት ይቀጥሉ",
      continueLearningStart: "ከዚህ ይጀምሩ",
      dailyChallengeTitle: "የዛሬው ትንሽ እርምጃ",
      dailyChallengeCompletedBy: "ሰዎች ዛሬ አድርገውታል",
      dailyChallengeAction: "ዝርዝሩን ይመልከቱ",
      featuredScenarioTitle: "እርስዎ ምን ያደርጋሉ?",
      featuredScenarioAction: "ይህን ሁኔታ ይሞክሩ",
      featuredVideoTitle: "አጭር ቪዲዮ",
      featuredVideoWatchCta: "የቪዲዮውን ማጠቃለያ አንብብ",
      featuredVideoHideCta: "ማጠቃለያውን ደብቅ",
      featuredVideoTakeawayLabel: "ዋና መልእክት",
      impactTitle: "የማህበረሰብ ተሳትፎ",
      sampleDataLabel: "የናሙና ውሂብ",
      impactLearners: "ተማሪዎች",
      impactLessons: "የተጠናቀቁ ትምህርቶች",
      impactChallenges: "የዕለቱ እርምጃዎች",
      completedBadge: "ተጠናቋል",
      quickNavHeading: "ሌሎች ክፍሎች",
      howItWorksHeading: "",
      howItWorksSteps: [],
      topicsRibbonLabel: "",
      faqHeading: "ጥቂት ፈጣን መልሶች",
      faqs: [
        {
          q: "መለያ መክፈት ወይም የግል መረጃ መስጠት ያስፈልጋል?",
          a: "አይደለም። ሁሉም ትምህርቶች እና ልምምዶች ያለ ምዝገባ ክፍት ናቸው።",
        },
        {
          q: "አንድ ሁኔታ ከባድ ሆኖ ከተሰማኝስ?",
          a: "ስሜት ሊነኩ የሚችሉ ሁኔታዎች ማስጠንቀቂያ እና የማለፊያ ቁልፍ አላቸው።",
        },
        {
          q: "SafeHer የአደጋ ጊዜ መስመር ወይም ሪፖርት መቀበያ ነው?",
          a: "አይደለም። SafeHer ለመከላከል እና ለትምህርት ብቻ ነው። የድጋፍ መረጃዎች በድጋፍ ያግኙ ገጽ ይገኛሉ።",
        },
      ],
      quickNav: {
        askTitle: "SafeHer ይጠይቁ",
        askDesc: "ከተገመገሙ መረጃዎች ግልጽ መልስ ያግኙ።",
        communityTitle: "ማህበረሰብ",
        communityDesc: "ከመታተማቸው በፊት የሚገመገሙ የውይይት ርዕሶች።",
        supportTitle: "ድጋፍ ያግኙ",
        supportDesc: "የተረጋገጡ የድጋፍ መረጃዎች እና አድራሻዎች።",
        partnerTitle: "ከእኛ ጋር ይተባበሩ",
        partnerDesc: "ለትምህርት ቤቶች እና ለሥራ ቦታዎች ስልጠና አብረን እንስራ።",
      },
    },
    learn: {
      title: "ይማሩ",
      subtitle: "ለግልጽነት፣ ለመከባበር እና ለተግባራዊ መከላከል የተዘጋጁ አጫጭር የ2–3 ደቂቃ ትምህርቶች።",
      filterLabel: "በርዕስ ያጣሩ",
      allTopics: "ሁሉም ርዕሶች",
      topics: {
        "understand-gbv": "ጾታዊ ጥቃትን መረዳት",
        "healthy-relationships": "ጤናማ ግንኙነቶች",
        "challenge-norms": "ጎጂ ልማዶችን መሞገት",
        "support-someone": "ሌላውን መደገፍ",
        "respect-school-work-online": "በትምህርት፣ በሥራ እና በመስመር ላይ መከባበር",
      },
      openLesson: "ትምህርቱን ክፈት",
      completedLabel: "ተጠናቋል",
      lessonCountLabel: "ትምህርቶች",
      backToLearn: "ወደ ሁሉም ትምህርቶች ተመለስ",
      conceptHeading: "ዋና ጽንሰ-ሐሳብ",
      exampleHeading: "ተጨባጭ ምሳሌ",
      questionHeading: "ፈጣን ጥያቄ",
      feedbackHeading: "ደጋፊ ግብረመልስ",
      takeawayHeading: "ዋና መልእክት",
      comingSoonLabel: "በቅርቡ ይመጣል",
      expertReviewLabel: "የባለሙያ ግምገማ",
      warningTitle: "የይዘት ማስጠንቀቂያ",
      continueButton: "ወደ ትምህርቱ ቀጥል",
      skipButton: "ይህን ትምህርት እለፍ",
      skippedTitle: "ትምህርቱ ታልፏል",
      skippedBody: "ስሜት የሚነኩ ርዕሶችን በማንኛውም ጊዜ ማለፍ ይችላሉ።",
      completeButton: "ትምህርቱን አጠናቅቄያለሁ",
      completedMessage: "ትምህርቱ በዚህ ክፍለ-ጊዜ ተመዝግቧል። ለመከላከል ጊዜ ስለሰጡ እናመሰግናለን።",
      nextLessonButton: "ወደ ቀጣዩ ትምህርት ይቀጥሉ",
      lessonNotFound: "ይህ ትምህርት አልተገኘም።",
      offlineSaveButton: "ከመስመር ውጭ አስቀምጥ",
      offlineSavedLabel: "ከመስመር ውጭ ተቀምጧል",
      offlineDownloadPackButton: "የሁሉም ትምህርቶች ፓክ አውርድ",
      offlineDownloadSingleButton: "ትምህርቱን አውርድ",
      offlinePackSavedNote: "ኢንተርኔት በሌለበት ለማንበብ በዚህ መሣሪያ ተቀምጧል።",
      audioBadge: "የድምፅ ትምህርት",
      audioHeading: "ይህን የ3 ደቂቃ ትምህርት ያዳምጡ",
      audioPlayButton: "አዳምጥ",
      audioPauseButton: "አቁም",
      audioStopButton: "ጨርስ",
      audioTranscriptToggle: "የድምፅ ጽሑፍ",
    },
    practice: {
      title: "ልምምድ",
      subtitle: "ደህንነቱ የተጠበቀ የመከላከል ምርጫዎችን ለመለማመድ የተዘጋጁ ልቦለድ ሁኔታዎች።",
      openScenario: "ሁኔታውን ሞክር",
      backToPractice: "ወደ ሁሉም ሁኔታዎች ተመለስ",
      warningTitle: "የይዘት ማስጠንቀቂያ (አማራጭ)",
      continueButton: "ወደ ሁኔታው ቀጥል",
      skipButton: "ሁኔታውን እለፍ",
      skippedTitle: "ሁኔታው ታልፏል",
      skippedBody: "የራስዎ ደህንነት ይቀድማል። በማንኛውም ጊዜ ወደ ትምህርቶች ወይም ሌላ ርዕስ መመለስ ይችላሉ።",
      chooseActionHeading: "እርስዎ ምን ያደርጋሉ?",
      feedbackHeading: "የመከላከል እና የድጋፍ ግብረመልስ",
      preventionTipHeading: "ዋና ነጥብ",
      takeawayHeading: "ዋና መልእክት",
      relatedLessonLabel: "ተዛማጅ ትምህርት",
      tryAnotherChoice: "ሌላ አማራጭ ይመልከቱ",
      scenarioNotFound: "ይህ ሁኔታ አልተገኘም።",
    },
    challenges: {
      title: "የዕለቱ ፈተናዎች",
      subtitle: "ዛሬ ማድረግ የሚችሏቸው ቀላል የ3 ደቂቃ ተግባራት። አጠቃላይ ድምር ብቻ ይታያል።",
      todayLabel: "የዛሬው የ3 ደቂቃ ፈተና",
      stepsHeading: "የዛሬውን ፈተና እንዴት ማጠናቀቅ ይቻላል",
      completionsLabel: "አጠቃላይ ያጠናቀቁ",
      completeButton: "የዛሬውን ፈተና አጠናቅቄያለሁ",
      completedButton: "ፈተናው ተጠናቋል",
      completedHelper: "እናመሰግናለን! ተሳትፎዎ በዛሬው አጠቃላይ ቁጥር ላይ ተጨምሯል።",
      privacyNote: "የግል ገጠመኝ እንዲያካፍሉ አንጠይቅም፤ ማንነትዎንም አንከታተልም።",
    },
  },
  om: {
    brandName: "SafeHer",
    tagline: "Baradhaa. Hubadhaa. Ittisaa.",
    safetyNotice:
      "Waltajjii ittisaafi barnootaa qofa — tajaajila yeroo hatattamaa ykn gabaasa dhimmaa miti.",
    footerPrivacy:
      "Herrega banuun hin barbaachisu. Maqaa dhoksuun guutummaatti hin argamtu jechuu miti.",
    skipToContent: "Gara qabiyyee ijoo darbi",
    demoDataLabel: "Daataa agarsiisaa (Demo data)",
    minutesUnit: "daq",
    themeToggle: {
      switchToDark: "Gara bifa dukkanaatti jijjiiri",
      switchToLight: "Gara bifa ifaatti jijjiiri",
    },
    pages: {
      assistantTitle: "SafeHer Gaafadhu",
      assistantSubtitle:
        "Deebiin madda ittisaafi barnoota mirkanaa'e qofarraa kennama.",
      assistantLabel: "Gaaffii waliigalaa ittisaafi hubannoo gaafadhu",
      assistantPlaceholder:
        "Fakkeenya: Namoonni naannoo jiran walitti bu'iinsa malee akkamitti gargaaruu danda'u?",
      assistantSend: "Gaaffii ergi",
      assistantSending: "Madda mirkanaa'e sakatta'aa jira...",
      assistantFallbackBadge: "Deebii of eeggannoo",
      assistantSourceLabel: "Madda",
      communityTitle: "Hawaasa",
      communitySubtitle:
        "Marii mataduree to'annaa qabu. Barreeffamni haaraan hanga to'ataan mirkaneessutti PENDING_REVIEW ta'ee tura.",
      communityPromptLabel: "Mataduree hawaasaa",
      communityHoldLabel: "Imaammata to'annoo",
      communityNotice:
        "Barreeffamni haaraan ofumaan hin maxxanfamu; muuxannoo dhuunfaas hin gaafatu.",
      directoryTitle: "Deeggarsa Argadhu",
      directorySubtitle:
        "Odeeffannoo deeggarsaa mirkanaa'e qofa. Galmeen hundi maddaafi guyyaa mirkanaa'e qaba.",
      directoryCardTitle: "Tarree mirkanaa'e qofa",
      directoryCardBody:
        "Lakkoofsi bilbilaa ykn dhaabbanni hin mirkanoofne asitti hin agarsiifamu.",
      partnersTitle: "Nu waliin hojjedhaa",
      partnersSubtitle:
        "Yuunivarsiitiiwwan, NGOwwan, manneen barnootaafi hojjechiistoonni leenjiif SafeHer waliin hojjechuu danda'u.",
      partnersCardTitle: "Gaaffii michummaa dhaabbataa",
      partnersCardBody: "Gaaffii michummaafi taateewwan hawaasaa waliin wal qunnamsiisuuf qophaa'eera.",
      adminTitle: "Bulchiinsa",
      adminSubtitle: "Daashboordii hojjettootaafi bulchitootaa. Lakkoofsi hundi Demo data jedhameera.",
    },
    adminAuth: {
      portalBadge: "Seensa Hojjettootaafi Bulchaa",
      signInTitle: "Gara Mana Hojii Bulchaa SafeHer Seenaa",
      signInSubtitle:
        "Barattoonni herrega hin banatan, hin seenanis. Bulchitoota, gulaaltotaafi hogganoota michummaa hayyamamoo qofatu as seena.",
      learnerNote:
        "Barnoota ykn deeggarsa barbaadduu? Barattoonni seenuu malee itti fayyadamu.",
      emailLabel: "Imeelii hojjetaa",
      passwordLabel: "Jecha icciitii",
      signInButton: "Seeni",
      signingInButton: "Seenaa jira...",
      signOutButton: "Ba'i",
      signedInAs: "Akka kanaan seenameera",
      demoAccountsTitle: "Herrega hojjettootaa (madaalliif)",
      demoAccountsNote:
        "Seensa gahee adda addaa yaaluuf gadi tuqaa.",
      simulatedModeBadge: "REST Backend Fakkeessaa (/api/v1)",
      liveModeBadge: "API Kallattiin Walqabate",
      moderationTitle: "Toora Gulaallii Hawaasaa",
      moderationSubtitle:
        "Barreeffamoonni haaraan PENDING_REVIEW ta'anii tursiifamu; gulaalaan yoo mirkaneesse qofa mul'atu.",
      approveButton: "Mirkaneessi",
      rejectButton: "Kuffisi",
      partnerPipelineTitle: "Gaaffii Michummaa Dhaabbilee",
      partnerPipelineSubtitle: "Gaaffiiwwan fuula Michootaa irraa ergaman asitti mul'atu.",
      telemetryTitle: "Sochii Backend API Fakkeessaa",
      telemetrySubtitle: "Gaaffiiwwan /api/v1 dhiyeenyaa fuulota hunda keessatti hojjetaman.",
    },
    nav: {
      home: "Mana",
      learn: "Baradhu",
      practice: "Shaakali",
      ask: "Gaafadhu",
      more: "Dabalata",
      challenges: "Qormaata Guyyaa",
      community: "Hawaasa",
      directory: "Galmee Deeggarsaa",
      partners: "Michootaafi Taateewwan",
      ussd: "Fakkeessaa USSD (Simulation)",
      mythOrFact: "Sobaa moo Dhugaa",
      normsPulse: "Norms Pulse",
      insights: "Hubannoo (Insights)",
      anonymousPass: "Galmaa'i / Seeni",
      admin: "Bulchiinsa",
      closeMenu: "Baafata cufi",
    },
    insightsPage: {
      title: "Hubannoowwan Itoophiyaafi Ragaalee Barnootaa",
      subtitle:
        "Agarsiiftota qorannoo biyyaalessaa mirkanaa'an sochii barnoota ittisaatiin walqabatan.",
      researchHeading: "Galmee Ragaalee Itoophiyaa (A–H)",
      researchSubtitle:
        "Ragaan hundi waggaa, garee qoratame, maddaafi haala mirkanaa'inaa ni agarsiisa.",
      filterAll: "Agarsiiftota 8 hunda",
      filterConfirmed: "Kan mirkanaa'an qofa",
      filterPrevalence: "Barsii fi tatamsa'ina",
      filterAccess: "Deeggarsa barbaaduufi argachuu",
      confirmedBadge: "Mirkanaa'eera",
      verifyNoteBadge: "Gabaasa guutuu keessatti mirkaneessi",
      comparisonHeading: "Jijjiiramootaafi Garaagarummaa Ijoo",
      comparisonSubtitle:
        "Barsii fi gufuuwwan hubachuun ittisa bakka barbaachisutti xiyyeeffachuuf gargaara.",
      platformHeading: "Cuunfaa Barnoota Waltajjichaa",
      platformSubtitle:
        "Lakkoofsa waliigalaa barnoota, shaakala, qormaata guyyaafi Norms Pulse irraa.",
      normsHiddenNote:
        "Gareen deebii 10 gadi qabu iccitii eeguuf ni dhokata. Norms Pulse agarsiiftuu barnootaati malee qorannoo tatamsa'inaa miti.",
    },
    anonymousAuth: {
      badge: "Filannoo · Odeeffannoo Dhuunfaa Malee",
      title: "Galmee fi Seensa Maqaa Malee",
      subtitle:
        "Maqaa dhugaa, imeelii ykn lakkoofsa bilbilaa malee maqaa fakkeessaafi koodiin galmaa'aa ykn seenaa.",
      privacyWarning:
        "Hubachiisa: Maqaa malee jechuun guutummaatti hin hordofamu jechuu miti. Adeemsa keessan kuufachuuf yoo barbaaddan qofa galmaa'aa; yeroo barbaaddan haquu dandeessu.",
      createTab: "Galmaa'i (Sign up)",
      restoreTab: "Seeni (Sign in)",
      aliasLabel: "Maqaa fakkeessaa nagaa (maqaa dhugaa ykn imeelii hin galchinaa)",
      generateAliasButton: "Maqaa uumi",
      pinLabel: "Koodii icciitii (PIN)",
      createButton: "Maqaa malee galmaa'i",
      creatingButton: "Galmaa'aa jira...",
      identifierLabel: "Maqaa fakkeessaa ykn koodii deebisuu",
      restoreButton: "Seeni (Sign in)",
      restoringButton: "Seenaa jira...",
      activeTitle: "Galmeen maqaa malee hojiirra jira",
      recoveryCodeLabel: "Koodii deebisuu kana olkaa'i",
      recoveryHint:
        "Yoo meeshaa jijjiirtan maqaa fakkeessaa fi koodii kanaan deebisaa. Imeeliin ykn bilbilaan deebisuun hin jiru.",
      signOutButton: "Ba'i",
      deleteButton: "Galmee koo haqi",
      deletedMessage: "Galmeen keessan haqameera.",
    },
    safety: {
      quickExit: "Dafii Ba'i",
      quickExitHint: "Yeruma sana ba'a (Esc si'a lama). Seenaa biraawuzarii hin haqu.",
      camouflageLabel: "Haala dhoksaan mul'achuu",
      camouflageDescription: "Fuulaafi mataduree biraawuzarii dhoksa.",
      camouflageBrand: "Daily Learning",
      deviceDataButton: "Daataa meeshaafi iccitii",
      deviceDataTitle: "Meeshaa kana irratti maaltu ol kaa'ame",
      deviceDataIntro:
        "Wanti armaan gadii biraawuzarii meeshaa kanaa keessa qofa tura; herrega ykn eenyummaa dhuunfaa waliin hin walqabatu.",
      savedItems: [
        "Filannoo afaanii (English, አማርኛ, Afaan Oromo, ykn ትግርኛ)",
        "Bifa ifaa ykn dukkanaa",
        "Filannoo haala dhoksaan mul'achuu",
        "Barnootaafi qormaata guyyaa xumuraman",
        "Mirkaneessa beeksisa iccitii",
      ],
      clearMyData: "Daataa koo haqi",
      dataClearedMessage:
        "Filannoowwanii fi adeemsi barnootaa meeshaa kana irra jiran haqamaniiru.",
      consentTitle: "Osooma hin jalqabin",
      consentStoredHeading: "Meeshaa kana irratti maaltu kuufama",
      consentStoredBody:
        "Afaan, bifa fuulaa, haala dhoksaafi barnoonni xumuraman biraawuzarii kana keessatti qofa kuufamu.",
      consentNotStoredHeading: "Maaltu hin kuufamne",
      consentNotStoredBody:
        "Maqaa, herrega, lakkoofsa bilbilaa, bakka jireenyaa, muuxannoo dhuunfaa ykn haasaa Ask SafeHer hin gaafannu hin kuusnus.",
      consentWarningHeading: "Maqaa dhoksuun hin argamtu jechuu miti",
      consentWarningBody:
        "Namni bilbila kee, seenaa biraawuzarii ykn neetworkii ilaalu fuula kana daawwachuu kee arguu danda'a. Dafii Ba'i (Esc si'a lama) yeruma sana gara fuula biraatti geessa garuu seenaa biraawuzarii hin haqu.",
      consentAcceptButton: "Hubadheera, itti fufi",
    },
    ussd: {
      badge: "Simulation",
      title: "Fakkeessaa Baafata USSD",
      subtitle:
        "Bilbila salphaa irratti interneetii malee barnoonni SafeHer akkamitti akka hojjetu kan agarsiisu simulation.",
      dialCodeLabel: "Tamsaasa fakkeessaa",
      inputPlaceholder: "Deebii (fkn 1, 2, 3, ykn 0)",
      sendButton: "Ergi",
      resetButton: "*847# irra deebi'i",
    },
    ethiopiaStats: [
      {
        id: "A",
        figure: "30%",
        year: "2024–25",
        group: "Dubartoota abbaa manaa ykn hiriyaa qabaatanii turan",
        statement:
          "dubartoota abbaa manaa ykn hiriyaa qabaatanii turan keessaa miidhaan qaamaa, sammuu ykn saalqunnamtii isaan mudateera. Qorannoon 2024–25 garee bal'aa waan gaafateef kan 2016 waliin kallattiin hin walbira qabinaa.",
        source: "Ethiopia DHS 2024–25 Key Indicators Report",
        confirmed: true,
      },
      {
        id: "C",
        figure: "55%",
        year: "2024–25",
        group: "Dubartoota (ilaalcha haadha manaa reebuu irratti)",
        statement:
          "dubartoota keessaa sababa tarreeffaman keessaa tokkoon abbaan manaa haadha manaa isaa reebuun sirriidha jedhanii amanu (bara 2016tti 63% ture — gabaasa guutuu keessatti mirkaneessuu barbaachisa).",
        source: "Ethiopia DHS 2024–25 summary report",
        confirmed: true,
        note: "Lakkoofsi 63% kan 2016 gabaasa guutuu keessatti mirkaneessuu barbaachisa.",
      },
      {
        id: "G",
        figure: "Gufuuwwan",
        year: "15 July 2025",
        group: "Namoota deeggarsa barbaadan Itoophiyaa keessaa",
        statement:
          "Tajaajila jiru wallaaluu fi sodaa qeeqaafi haaloo bahuu gargaarsa gaafachuu irratti gufuuwwan galmaa'anidha.",
        source: "ACAPS, Ethiopia GBV Secondary Data Review (15 July 2025)",
        confirmed: true,
      },
    ],
    statLabels: {
      year: "Bara",
      group: "Garee",
      source: "Madda",
      needsCheck: "Gabaasa guutuu keessatti ilaali",
    },
    mythOrFact: {
      title: "Sobaa moo Dhugaa",
      subtitle: "Himaawwan 20 kan hubannoo dogoggoraafi dhugaa adda baasan.",
      mythButton: "Soba (Myth)",
      factButton: "Dhugaa (Fact)",
      correctLabel: "Sirriidha",
      reviewLabel: "Dhugaan isaa kana",
      nextButton: "Itti aanu",
      restartButton: "Irra deebi'i",
      progressLabel: "Hima",
      showAllButton: "20n hunda agarsiisi",
      cardModeButton: "Tokko tokkoon",
    },
    normsPulse: {
      title: "Norms Pulse",
      subtitle: "Barnoota duraa fi booda",
      introText:
        "Hima tokko tokkoof dhugaa ykn soba jedhii mallatteessi. Deebii hunda booda ibsa gabaabaa ni argita. Deebiin kee maqaa kee waliin hin hidhamu.",
      beforeLabel: "Barnoota dura",
      afterLabel: "Barnoota booda",
      trueButton: "Dhugaa",
      falseButton: "Soba",
      explanationLabel: "Ibsa",
      privacyNote:
        "Kun agarsiiftuu barumsaa malee qorannoo bal'ina miidhaa miti. Gareen deebii 10 gadi qabu ni dhokfama.",
      resetButton: "Deebii haqi",
    },
    home: {
      heroEyebrow: "",
      heroTitle: "Baradhaa. Hubadhaa. Ittisaa.",
      heroSubtitle:
        "Barnoota gabaabaa daqiiqaa 3, shaakala dhugaa fakkaatuufi qajeelfama ifaa Afaan Oromoo, Ingilizii fi Amaariffaan suuta dubbisi.",
      startLessonCta: "Barnoota daqiiqaa 3 jalqabi",
      noSignupNote: "Nama hundaaf banaadha — galmeen hin barbaachisu.",
      browsePracticeCta: "Haala yaali",
      continueLearningTitle: "Barnoota gabaabaa",
      continueLearningResume: "Bakka dhaabderraa itti fufi",
      continueLearningStart: "Kana irraa jalqabi",
      dailyChallengeTitle: "Tarkaanfii xiqqaa har'aa",
      dailyChallengeCompletedBy: "namoonni har'a raawwatan",
      dailyChallengeAction: "Tarkaanfiiwwan ilaali",
      featuredScenarioTitle: "Ati maal goota ture?",
      featuredScenarioAction: "Haala kana yaali",
      featuredVideoTitle: "Viidiyoo gabaabaa",
      featuredVideoWatchCta: "Cuunfaa viidiyoo dubbisi",
      featuredVideoHideCta: "Cuunfaa dhoksi",
      featuredVideoTakeawayLabel: "Barumsa ijoo",
      impactTitle: "Hirmaannaa hawaasaa",
      sampleDataLabel: "Daataa fakkeenyaa",
      impactLearners: "Barattoota qaqqabe",
      impactLessons: "Barnoota xumuraman",
      impactChallenges: "Tarkaanfiiwwan guyyaa",
      completedBadge: "Xumurameera",
      quickNavHeading: "Bakkeewwan biroo",
      howItWorksHeading: "",
      howItWorksSteps: [],
      topicsRibbonLabel: "",
      faqHeading: "Deebii gabaabaa muraasa",
      faqs: [
        {
          q: "Herrega banuun ykn odeeffannoo dhuunfaa kennuun barbaachisaadhaa?",
          a: "Lakki. Wanti as jiru hundi galmee malee dubbisuufi shaakaluuf banaadha.",
        },
        {
          q: "Haalli tokko yoo natti ulfaate hoo?",
          a: "Haalaawwan miira namaa tuqan akeekkachiisa gabaabaafi qabduu darbuu qabu.",
        },
        {
          q: "SafeHer sarara hatattamaa ykn bakka gabaasaati?",
          a: "Lakki. SafeHer ittisaafi barnootaaf qofa. Odeeffannoon deeggarsaa mirkanaa'e Deeggarsa Argadhu keessatti argama.",
        },
      ],
      quickNav: {
        askTitle: "SafeHer Gaafadhu",
        askDesc: "Gaaffii gaafadhuu qajeelfama mirkanaa'erraa deebii argadhu.",
        communityTitle: "Hawaasa",
        communityDesc: "Yaada kee qoodi; maxxanfamuu dura ni ilaalama.",
        supportTitle: "Deeggarsa Argadhu",
        supportDesc: "Odeeffannoo deeggarsaa mirkanaa'eefi qabeenyawwan.",
        partnerTitle: "Nu waliin hojjedhaa",
        partnerDesc: "Sagantaa manneen barnootaa ykn bakka hojii irratti nu waliin hojjedhaa.",
      },
    },
    learn: {
      title: "Baradhu",
      subtitle:
        "Barnoota gabaabaa daqiiqaa 2–3 iftoomina, kabajaafi ittisa qabatamaaf qophaa'an.",
      filterLabel: "Matadureen calali",
      allTopics: "Mataduree hunda",
      topics: {
        "understand-gbv": "Miidhaa Koorniyaa Hubachuu",
        "healthy-relationships": "Walitti Dhufeenya Fayyaa",
        "challenge-norms": "Barsiifata Miidhaa Mormuu",
        "support-someone": "Nama Gargaaruu",
        "respect-school-work-online": "Mana Barumsaa, Hojii fi Toora Interneetii",
      },
      openLesson: "Barnoota bani",
      completedLabel: "Xumurameera",
      lessonCountLabel: "barnoota",
      backToLearn: "Gara daandii barnootaa hundaatti deebi'i",
      conceptHeading: "Yaada ijoo",
      exampleHeading: "Fakkeenya qabatamaa",
      questionHeading: "Gaaffii gabaabaa",
      feedbackHeading: "Deebii deeggarsaa",
      takeawayHeading: "Barumsa ijoo",
      comingSoonLabel: "Dhiyootti dhufa",
      expertReviewLabel: "Ilaalcha ogeessaa",
      warningTitle: "Akeekkachiisa qabiyyee",
      continueButton: "Gara barnootaatti itti fufi",
      skipButton: "Barnoota kana darbi",
      skippedTitle: "Barnootni darbamera",
      skippedBody: "Mataduree miira tuqu yeroo kamittuu darbuu dandeessa.",
      completeButton: "Barnoota xumuruu mirkaneessi",
      completedMessage:
        "Barnootni kun tamsaasa kana keessatti galmaa'eera. Yeroo ittisaa kenniteef galatoomi.",
      nextLessonButton: "Gara barnoota itti aanutti darbi",
      lessonNotFound: "Barnootni kun hin argamne.",
      offlineSaveButton: "Offline olkaa'i",
      offlineSavedLabel: "Offline olkaa'ameera",
      offlineDownloadPackButton: "Kuusaa barnootaa offline buusi",
      offlineDownloadSingleButton: "Barnoota buusi",
      offlinePackSavedNote: "Interneetii malee dubbisuuf meeshaa kanarratti olkaa'ameera.",
      audioBadge: "Barnoota sagalee",
      audioHeading: "Barnoota daqiiqaa 3 kana dhaggeeffadhu",
      audioPlayButton: "Dhaggeeffadhu",
      audioPauseButton: "Tursi",
      audioStopButton: "Dhaabi",
      audioTranscriptToggle: "Barreeffama sagalee",
    },
    practice: {
      title: "Shaakali",
      subtitle:
        "Haalaawwan \"Ati maal goota ture?\" jedhanii ogeessotaan ilaalamanii filannoo nageenyaa shaakalsiisan.",
      openScenario: "Haala yaali",
      backToPractice: "Gara haalaawwan hundaatti deebi'i",
      warningTitle: "Akeekkachiisa qabiyyee (filannoo)",
      continueButton: "Gara haalaatti itti fufi",
      skipButton: "Haala kana darbi",
      skippedTitle: "Haalli kun darbamera",
      skippedBody:
        "Nageenyi keessan dursa argata. Yeroo barbaaddanitti gara barnootaa ykn mataduree biraatti deebi'uu dandeessu.",
      chooseActionHeading: "Ati maal goota?",
      feedbackHeading: "Deebii ittisaafi deeggarsaa",
      preventionTipHeading: "Barumsa ijoo",
      takeawayHeading: "Barumsa ijoo",
      relatedLessonLabel: "Barnoota walqabatu",
      tryAnotherChoice: "Filannoo biraa ilaali",
      scenarioNotFound: "Haalli kun hin argamne.",
    },
    challenges: {
      title: "Qormaata Guyyaa",
      subtitle:
        "Gochaalee xixiqqoo daqiiqaa 3 har'a raawwachuu dandeessu. Lakkoofsa waliigalaa qofatu agarsiifama.",
      todayLabel: "Qormaata daqiiqaa 3 har'aa",
      stepsHeading: "Akkaataa qormaata har'aa itti xumuran",
      completionsLabel: "Xumura hawaasaa",
      completeButton: "Qormaata har'aa xumureera",
      completedButton: "Qormaanni xumurameera",
      completedHelper:
        "Galatoomi! Hirmaannaan kee lakkoofsa waliigalaa har'aatti dabalameera.",
      privacyNote:
        "Muuxannoo dhuunfaa akka qooddan hin gaafannu; eenyummaas hin hordofnu.",
    },
  },
  ti: {
    brandName: "SafeHer",
    tagline: "ተምሃሩ። ኣለልዩ። ተኸላኸሉ።",
    safetyNotice:
      "ንምክልኻልን ትምህርትን ጥራይ — ናይ ህጹጽ እዋን ኣገልግሎት ወይ መመዝገቢ ጉዳያት ኣይኮነን።",
    footerPrivacy:
      "ናይ ተምሃራይ ሕሳብ ምኽፋት ኣየድልን። ስም-ኣልቦ ምዃን ፈጺምካ ዘይትርከብ ማለት ኣይኮነን።",
    skipToContent: "ናብ ቀንዲ ትሕዝቶ ሕለፍ",
    demoDataLabel: "ናይ መርኣያ ሓበሬታ (Demo data)",
    minutesUnit: "ደቒቕ",
    themeToggle: {
      switchToDark: "ናብ ጸልማት ቅዲ ቀይር",
      switchToLight: "ናብ ብርሃን ቅዲ ቀይር",
    },
    pages: {
      assistantTitle: "ንSafeHer ሕተቱ",
      assistantSubtitle:
        "መልስታት ካብ ዝተረጋገጹ ናይ ምክልኻልን ትምህርትን ምንጭታት ጥራይ ይመጹ።",
      assistantLabel: "ብዛዕባ ምክልኻል ወይ ንቕሓት ሓፈሻዊ ሕቶ ሕተቱ",
      assistantPlaceholder:
        "ኣብነት፡ ተዓዘብቲ ጎንጺ ከየጋደዱ ብኸመይ ብሰላም ክሕግዙ ይኽእሉ?",
      assistantSend: "ሕቶ ስደድ",
      assistantSending: "ዝተረጋገጹ ምንጭታት ይምርመሩ ኣለዉ...",
      assistantFallbackBadge: "ጥንቁቕ መልሲ",
      assistantSourceLabel: "ምንጪ",
      communityTitle: "ማሕበረሰብ",
      communitySubtitle:
        "ብጥንቃቐ ዝምርሑ ናይ ዘተ ኣርእስትታት። ሓደሽቲ ጽሑፋት ክሳብ ብኣወያዪ ዝጸድቁ ብPENDING_REVIEW ይጸንሑ።",
      communityPromptLabel: "ናይ ማሕበረሰብ ኣርእስቲ",
      communityHoldLabel: "ፖሊሲ ምርመራ",
      communityNotice:
        "ሓደሽቲ ጽሑፋት ብቐጥታ ኣይሕተሙን፤ ውልቃዊ ተመኩሮ እውን ኣይሓቱን። ሰብኣዊ ኣወያዪ ቅድሚ ምሕታም ይምርምሮም።",
      directoryTitle: "ደገፍ ርኸቡ",
      directorySubtitle:
        "ዝተረጋገጹ ናይ ደገፍ ሓበሬታታት ጥራይ። ነፍሲ ወከፍ ሓበሬታ ምንጭን ዝተረጋገጸሉ ዕለትን የድልዮ።",
      directoryCardTitle: "ዝተረጋገጹ ዝርዝራት ጥራይ",
      directoryCardBody:
        "ዘይተረጋገጹ ናይ ስልኪ መስመራት ወይ ትካላት ኣይረኣዩን። ዝተረጋገጹ ዝርዝራት ምስ ተተሓሓዙ ኣብዚ ይቐርቡ።",
      partnersTitle: "ምሳና ተሓባበሩ",
      partnersSubtitle:
        "ዩኒቨርሲቲታት፣ ዘይመንግስታውያን ትካላት፣ ኣብያተ ትምህርትን ኣስራሕትን ንስልጠና ምስ SafeHer ክሰርሑ ይኽእሉ።",
      partnersCardTitle: "ናይ ትካል ምሕዝነት ሕቶ",
      partnersCardBody: "ምስ ናይ ምሕዝነት ሕቶታትን ናይ ማሕበረሰብ መደባትን ንምትእስሳር ድሉው እዩ።",
      adminTitle: "ሓፈሻዊ ትርኢት ምምሕዳር",
      adminSubtitle: "ናይ ሰራሕተኛታትን ኣመሓደርትን ትርኢት። ኩሎም ናይ ፈተነ ቁጽርታት Demo data ተባሂሎም ተሰምዮም ኣለዉ።",
    },
    adminAuth: {
      portalBadge: "መእተዊ ሰራሕተኛታትን ኣመሓደርትን",
      signInTitle: "ናብ ናይ SafeHer ኣመሓዳሪ ገጽ እተዉ",
      signInSubtitle:
        "ተምሃሮ ሕሳብ ኣይፈጥሩን ወይ ኣይኣትዉን። ፍቓድ ዘለዎም ኣመሓደርቲ፣ ተቆጻጸርቲ ትሕዝቶን ሓለፍቲ ምሕዝነትን ጥራይ እዮም ዝኣትዉ።",
      learnerNote:
        "ትምህርቲ ወይ ደገፍ ትደልዩ? ተምሃሮ ብዘይ መእተዊ ብነጻነት ይጥቀሙ።",
      emailLabel: "ኢመይል ሰራሕተኛ",
      passwordLabel: "መሕለፊ ቃል",
      signInButton: "እተው",
      signingInButton: "ይኣቱ ኣሎ...",
      signOutButton: "ውጻእ",
      signedInAs: "ዝኣተወ",
      demoAccountsTitle: "ናይ ሰራሕተኛ ሕሳባት (ንግምገማ)",
      demoAccountsNote:
        "ዝተፈላለየ ተራ ሰራሕተኛ ንምፍታን ኣብ ታሕቲ ዘሎ ጠውቑ።",
      simulatedModeBadge: "ዝተመሰለ REST Backend (/api/v1)",
      liveModeBadge: "ቀጥታ API ተራኺቡ",
      moderationTitle: "ተርታ ምርመራ ማሕበረሰብ",
      moderationSubtitle:
        "ሓደሽቲ ጽሑፋት ከም PENDING_REVIEW ይጽበዩ፤ ዝሕተሙ ተቆጻጻሪ ምስ ኣጽደቖም ጥራይ እዮም።",
      approveButton: "ኣጽድቕ",
      rejectButton: "ንጸግ",
      partnerPipelineTitle: "ናይ ትካላት ምሕዝነት ሕቶታት",
      partnerPipelineSubtitle: "ካብ ገጽ መሓዙት ዝተላእኩ ሕቶታት ኣብዚ ይረኣዩ።",
      telemetryTitle: "ንጥፈት ዝተመሰለ Backend API",
      telemetrySubtitle: "ኣብዚ መርበብ ብገጻት ዝተገብሩ ናይ ቀረባ /api/v1 ሕቶታት።",
    },
    nav: {
      home: "መበገሲ",
      learn: "ተምሃሩ",
      practice: "ልምምድ",
      ask: "ሕተቱ",
      more: "ተወሳኺ",
      challenges: "ናይ መዓልቲ ብድሆ",
      community: "ማሕበረሰብ",
      directory: "ደገፍ ርኸቡ",
      partners: "ምሳና ተሓባበሩ",
      ussd: "ናይ USSD መርኣያ (Simulation)",
      mythOrFact: "ጽውጽዋይ ወይ ሓቂ",
      normsPulse: "Norms Pulse",
      insights: "ርድኢታት (Insights)",
      anonymousPass: "ተመዝገብ / እተው",
      admin: "ምምሕዳር",
      closeMenu: "ዕጸው",
    },
    insightsPage: {
      title: "ርድኢታት ኢትዮጵያን መረዳእታ ትምህርትን",
      subtitle:
        "ዝተረጋገጹ ሃገራዊ መጽናዕታዊ መለክዒታት ምስ ስም-ኣልቦ ንጥፈታት ምክልኻል።",
      researchHeading: "መዝገብ መርትዖ ኢትዮጵያ (A–H)",
      researchSubtitle:
        "ነፍሲ ወከፍ መለክዒ ዓመቱ፣ ዝተጽንዐ ጉጅለ፣ ምንጩን ኩነታት ምርግጋጹን የርኢ።",
      filterAll: "ኩሎም 8 መለክዒታት",
      filterConfirmed: "ዝተረጋገጹ ጥራይ",
      filterPrevalence: "ኣተሓሳስባን ስፍሓትን",
      filterAccess: "ደገፍ ምድላይን ተበጻሕነትን",
      confirmedBadge: "ተረጋጊጹ",
      verifyNoteBadge: "ኣብ ሙሉእ ጸብጻብ ኣረጋግጽ",
      comparisonHeading: "ቀንዲ ለውጥታትን ክፍተታትን",
      comparisonSubtitle:
        "ልምድታትን ዕንቅፋታትን ምርዳእ ስራሕቲ ምክልኻል ኣብ ዘድሊ ቦታ ንምትኳር ይሕግዝ።",
      platformHeading: "ሓፈሻዊ ስእሊ ትምህርቲ",
      platformSubtitle: "ኣብ ትምህርትታት፣ ኩነታትን ናይ መዓልቲ ብድሆታትን ዝተመዝገቡ ጠቕላላ ቁጽርታት።",
      normsHiddenNote:
        "ብሕትውና ንምሕላው ትሕቲ 10 መልሲ ዘለዎ ጉጅለ ይሕባእ። Norms Pulse መመልከቲ ትምህርቲ እምበር መጽናዕቲ መጠን መጥቃዕቲ ኣይኮነን።",
    },
    anonymousAuth: {
      badge: "ኣማራጺ · ብዘይ ውልቃዊ ሓበሬታ",
      title: "ስም-ኣልቦ ምዝገባን መእተውን (Sign up / Sign in)",
      subtitle:
        "ዝተዛዘሙ ትምህርትታት ንምዕቃብን ንምምላስን ናይ ብሓቂ ስም፣ ኢመይል ወይ ስልኪ ከይሃብኩም ብሳጓ ተመዝገቡ ወይ እተዉ።",
      privacyWarning:
        "ኣገዳሲ፡ ስም-ኣልቦ ማለት ፈጺሙ ዘይርከብ ማለት ኣይኮነን። ትምህርትኹም ክትዕቅቡ ምስ ትደልዩ ጥራይ ተመዝገቡ፤ ኣብ ዝኾነ እዋን ክትድምስሱ ትኽእሉ።",
      createTab: "ተመዝገብ (Sign up)",
      restoreTab: "እተው (Sign in)",
      aliasLabel: "ገለልተኛ ሳጓ (ናይ ብሓቂ ስም ወይ ኢመይል ኣይትጽሓፉ)",
      generateAliasButton: "ሳጓ ፍጠር",
      pinLabel: "ምስጢራዊ ኮድ (PIN)",
      createButton: "ብስም-ኣልባ ተመዝገብ",
      creatingButton: "ይምዝገብ ኣሎ...",
      identifierLabel: "ሳጓኻ ወይ መምለሲ ኮድ",
      restoreButton: "እተው (Sign in)",
      restoringButton: "ይኣቱ ኣሎ...",
      activeTitle: "ስም-ኣልቦ ምዝገባ ንጡፍ እዩ",
      recoveryCodeLabel: "ነዚ መምለሲ ኮድ ዓቅቦ",
      recoveryHint:
        "መሳርሒ እንተቐዪርካ በዚ ሳጓን መምለሲ ኮድን ምለስ። ብኢመይል ወይ ስልኪ ምምላስ የለን።",
      signOutButton: "ውጻእ",
      deleteButton: "ምዝገባይ ደምስስ",
      deletedMessage: "ስም-ኣልቦ ምዝገባኻ ተደምሲሱ ኣሎ።",
    },
    safety: {
      quickExit: "ቅልጡፍ መውጽኢ",
      quickExitHint: "ብኡንብኡ ይወጽእ (Esc ክልተ ግዜ)። ታሪኽ መርበብ ግን ኣየጽርን።",
      camouflageLabel: "መሕብኢ ቅዲ (Camouflage)",
      camouflageDescription: "ነቲ ገጽን ስም መስኮት መርበብን ይሕብኦ።",
      camouflageBrand: "Daily Learning",
      deviceDataButton: "ሓበሬታ መሳርሕን ብሕትውናን",
      deviceDataTitle: "ኣብዚ መሳርሒ እንታይ ተዓቂቡ ኣሎ",
      deviceDataIntro:
        "እዚ ኣብ ታሕቲ ዘሎ ኩሉ ኣብዚ መርበብ ጥራይ ይዕቀብ፤ ምስ ዝኾነ ሕሳብ ወይ ውልቃዊ መንነት ኣይተኣሳሰርን።",
      savedItems: [
        "ምርጫ ቋንቋ (English፣ አማርኛ፣ Afaan Oromo ወይ ትግርኛ)",
        "ናይ ብርሃን ወይ ጸልማት ቅዲ",
        "ምርጫ መሕብኢ ቅዲ",
        "ዝተዛዘሙ ትምህርትታትን ናይ መዓልቲ ብድሆታትን",
        "ምርግጋጽ መዘኻኸሪ ብሕትውና",
      ],
      clearMyData: "ሓበሬታይ ኣጽሪ",
      dataClearedMessage: "ኣብዚ መሳርሒ ዝተዓቀቡ ምርጫታትን ገስጋስ ትምህርትን ጸርዮም ኣለዉ።",
      consentTitle: "ቅድሚ ምጅማርካ",
      consentStoredHeading: "ኣብዚ መሳርሒ ዝዕቀብ",
      consentStoredBody:
        "ቋንቋ፣ ቅዲ፣ መሕብኢ ምርጫን ዝተዛዘሙ ትምህርትታትን ኣብዚ መርበብ ጥራይ ይዕቀቡ።",
      consentNotStoredHeading: "ዘይዕቀብ",
      consentNotStoredBody:
        "ስም፣ ሕሳብ፣ ቁጽሪ ስልኪ፣ ቦታ፣ ውልቃዊ ተመኩሮ ወይ ዝርርብ Ask SafeHer ኣይንሓትትን ኣይንዕቅብን።",
      consentWarningHeading: "ስም-ኣልቦ ምዃን ኣይትርከብን ማለት ኣይኮነን",
      consentWarningBody:
        "ስልክኻ፣ ታሪኽ መርበብ ወይ መርበብ ዝርኢ ሰብ ነዚ ገጽ ምብጻሕካ ክርኢ ይኽእል እዩ። ቅልጡፍ መውጽኢ (Esc ክልተ ግዜ) ብኡንብኡ ናብ ካልእ ገጽ ይወስድ ግን ታሪኽ መርበብ ኣየጽርን።",
      consentAcceptButton: "ተረዲኡኒ፣ ቀጽል",
    },
    ussd: {
      badge: "Simulation",
      title: "ናይ USSD መርኣያ",
      subtitle:
        "ብዘይ ኢንተርኔት ኣብ ተራ ስልክታት ናይ SafeHer ሓጸርቲ ትምህርትታት ብኸመይ ክሰርሑ ከም ዝኽእሉ ዘርኢ simulation።",
      dialCodeLabel: "ናይ መርኣያ ክፍለ-ግዜ",
      inputPlaceholder: "መልሲ (ንኣብነት 1፣ 2፣ 3 ወይ 0)",
      sendButton: "ስደድ",
      resetButton: "*847# እንደገና ጀምር",
    },
    ethiopiaStats: [
      {
        id: "A",
        figure: "30%",
        year: "2024–25",
        group: "ሰብኣይ ወይ መጻምድቲ ዝነበረን ደቂ ኣንስትዮ",
        statement:
          "ሰብኣይ ወይ መጻምድቲ ዝነበረን ደቂ ኣንስትዮ ኣብ ህይወተን ኣካላዊ፣ ስምዒታዊ ወይ ጾታዊ መጥቃዕቲ ኣጋጢምወን። ናይ 2024–25 መጽናዕቲ ካብ ቅድሚኡ ሰፊሕ ጉጅለ ስለዝሓተተ ምስ 2016 ብቐጥታ ኣይተነጻጽሩ።",
        source: "Ethiopia DHS 2024–25 Key Indicators Report",
        confirmed: true,
      },
      {
        id: "C",
        figure: "55%",
        year: "2024–25",
        group: "ደቂ ኣንስትዮ (ኣረኣእያ ብዛዕባ ምውቃዕ ሰበይቲ)",
        statement:
          "ካብቶም ዝተዘርዘሩ ምኽንያታት ብሓደ (መግቢ ምሕራር፣ ምክታዕ፣ ከይነገርካ ምውጻእ፣ ቆልዑ ምርሳዕ፣ ጾታዊ ርክብ ምእባይ) ሰብኣይ ንሰበይቱ ክወቕዓ ይግባእ ኢለን ይኣምና (ኣብ 2016 63% ነይሩ — ኣብ ሙሉእ ጸብጻብ ምርግጋጽ የድሊ)።",
        source: "Ethiopia DHS 2024–25 summary report",
        confirmed: true,
        note: "ናይ 2016 63% ኣብ ሙሉእ ጸብጻብ ምርግጋጽ የድልዮ።",
      },
      {
        id: "G",
        figure: "ዕንቅፋታት",
        year: "15 July 2025",
        group: "ኣብ ኢትዮጵያ ደገፍ ዝደልዩ ሰባት",
        statement:
          "ኣገልግሎታት ከም ዘለዉ ዘይምፍላጥን ፍርሂ ምግላልን ሕነ ምፍዳይን ደገፍ ንምሕታት ዝተመዝገቡ ዕንቅፋታት እዮም።",
        source: "ACAPS, Ethiopia GBV Secondary Data Review (15 July 2025)",
        confirmed: true,
      },
    ],
    statLabels: {
      year: "ዓመት",
      group: "ጉጅለ",
      source: "ምንጪ",
      needsCheck: "ኣብ ሙሉእ ጸብጻብ ኣረጋግጽ",
    },
    mythOrFact: {
      title: "ጽውጽዋይ ወይ ሓቂ",
      subtitle: "ብዛዕባ ድሕንነት፣ ፍቓድን ምክብባርን ልሙዳት ግጉይ ሓሳባት ዝፈትሹ 20 ነጥብታት።",
      mythButton: "ጽውጽዋይ (Myth)",
      factButton: "ሓቂ (Fact)",
      correctLabel: "ቅኑዕ",
      reviewLabel: "እቲ ሓቂ እዚ እዩ",
      nextButton: "ዝቕጽል",
      restartButton: "እንደገና ጀምር",
      progressLabel: "ነጥቢ",
      showAllButton: "ኩሎም 20 ኣርኢ",
      cardModeButton: "ሓደ ብሓደ",
    },
    normsPulse: {
      title: "Norms Pulse",
      subtitle: "ቅድሚ ትምህርትን ድሕሪ ትምህርትን",
      introText:
        "ነፍሲ ወከፍ ዓረፍተ ነገር ሓቂ ወይ ሓሶት ኢልካ ምረጽ። ድሕሪ ነፍሲ ወከፍ መልሲ ሓጺር መብርሂ ክትርኢ ኢኻ። መልስታትካ ምስ ስምካ ኣይተኣሳሰሩን።",
      beforeLabel: "ቅድሚ ትምህርቲ",
      afterLabel: "ድሕሪ ትምህርቲ",
      trueButton: "ሓቂ",
      falseButton: "ሓሶት",
      explanationLabel: "መብርሂ",
      privacyNote:
        "እዚ ናይ ምምሃር መመልከቲ እምበር መጥቃዕቲ ክንደይ ከም ዝበዝሕ ዝዕቅን መጽናዕቲ ኣይኮነን። ትሕቲ 10 መልሲ ዘለዎ ጉጅለ ይሕባእ።",
      resetButton: "መልስታት ኣጽሪ",
    },
    home: {
      heroEyebrow: "",
      heroTitle: "ተምሃሩ። ኣለልዩ። ተኸላኸሉ።",
      heroSubtitle:
        "ብትግርኛ፣ ብኣምሓርኛ፣ ብኣፋን ኦሮሞን ብእንግሊዝኛን ዝተዳለዉ ሓጸርቲ ናይ 3 ደቒቕ ትምህርትታትን ግብራዊ ኩነታትን ብናትኩም ፍጥነት ኣንብቡ።",
      startLessonCta: "ናይ 3 ደቒቕ ትምህርቲ ጀምር",
      noSignupNote: "ንኹሉ ክፉት እዩ — ምዝገባ ኣየድልን።",
      browsePracticeCta: "ኩነት ፈትን",
      continueLearningTitle: "ሓጺር ትምህርቲ",
      continueLearningResume: "ካብ ዘቋረጽካዮ ቀጽል",
      continueLearningStart: "ካብዚ ጀምር",
      dailyChallengeTitle: "ናይ ሎሚ ንእሽቶ ስጉምቲ",
      dailyChallengeCompletedBy: "ሰባት ሎሚ ፈጺሞምዎ",
      dailyChallengeAction: "ዝርዝር ርአ",
      featuredScenarioTitle: "ንስኻ እንታይ ምገበርካ?",
      featuredScenarioAction: "ነዚ ኩነት ፈትኖ",
      featuredVideoTitle: "ሓጺር ቪድዮ",
      featuredVideoWatchCta: "ጽማቝ ቪድዮ ኣንብብ",
      featuredVideoHideCta: "ጽማቝ ሕባእ",
      featuredVideoTakeawayLabel: "ቀንዲ መልእኽቲ",
      impactTitle: "ተሳትፎ ማሕበረሰብ",
      sampleDataLabel: "ናይ መርኣያ ሓበሬታ",
      impactLearners: "ተምሃሮ",
      impactLessons: "ዝተዛዘሙ ትምህርትታት",
      impactChallenges: "ናይ መዓልቲ ስጉምትታት",
      completedBadge: "ተዛዚሙ",
      quickNavHeading: "ካልኦት ክፋላት",
      howItWorksHeading: "",
      howItWorksSteps: [],
      topicsRibbonLabel: "",
      faqHeading: "ቅሩብ ቅልጡፋት መልስታት",
      faqs: [
        {
          q: "ንምምሃር ሕሳብ ምኽፋት ወይ ውልቃዊ ሓበሬታ ምሃብ የድሊ ድዩ?",
          a: "ኣይፋልን። ኩሎም ትምህርትታትን ልምምዳትን ብዘይ ምዝገባ ክፉታት እዮም።",
        },
        {
          q: "ሓደ ኩነት ከቢድ እንተተሰምዓኒ ከ?",
          a: "ስምዒት ክትንክፉ ዝኽእሉ ኩነታት ሓጺር መጠንቀቕታን መሕለፊ ቁልፍን ኣለዎም።",
        },
        {
          q: "SafeHer ናይ ህጹጽ እዋን መስመር ወይ መመዝገቢ ድዩ?",
          a: "ኣይኮነን። SafeHer ንምክልኻልን ትምህርትን ጥራይ እዩ። ዝተረጋገጹ ናይ ደገፍ ሓበሬታታት ኣብ ደገፍ ርኸቡ ይርከቡ።",
        },
      ],
      quickNav: {
        askTitle: "ንSafeHer ሕተቱ",
        askDesc: "ካብ ዝተመርመሩ መምርሒታት ንጹር መልሲ ርኸቡ።",
        communityTitle: "ማሕበረሰብ",
        communityDesc: "ቅድሚ ምሕታም ብኣወያዪ ዝምርመሩ ናይ ዘተ ሓሳባት።",
        supportTitle: "ደገፍ ርኸቡ",
        supportDesc: "ዝተረጋገጹ ናይ ከባቢ ደገፍ ሓበሬታታት።",
        partnerTitle: "ምሳና ተሓባበሩ",
        partnerDesc: "ንኣብያተ ትምህርቲ፣ ዩኒቨርሲቲታትን ስራሕ ቦታታትን ስልጠና።",
      },
    },
    learn: {
      title: "ተምሃሩ",
      subtitle: "ንንጽርነት፣ ምክብባርን ግብራዊ ምክልኻልን ዝተዳለዉ ሓጸርቲ ናይ 2–3 ደቒቕ ትምህርትታት።",
      filterLabel: "ብኣርእስቲ ፍለ",
      allTopics: "ኩሎም ኣርእስትታት",
      topics: {
        "understand-gbv": "ጾታዊ መጥቃዕቲ ምርዳእ",
        "healthy-relationships": "ጥዑያት ርክባት",
        "challenge-norms": "ጎዳእቲ ልምድታት ምብዳህ",
        "support-someone": "ንኻልእ ምድጋፍ",
        "respect-school-work-online": "ኣብ ቤት ትምህርቲ፣ ስራሕን መስመርን ምክብባር",
      },
      openLesson: "ትምህርቲ ክፈት",
      completedLabel: "ተዛዚሙ",
      lessonCountLabel: "ትምህርትታት",
      backToLearn: "ናብ ኩሎም መገድታት ትምህርቲ ተመለስ",
      conceptHeading: "ቀንዲ ሓሳብ",
      exampleHeading: "ጭቡጥ ኣብነት",
      questionHeading: "ቅልጡፍ ሕቶ",
      feedbackHeading: "ደጋፊ ግብረመልሲ",
      takeawayHeading: "ቀንዲ መልእኽቲ",
      comingSoonLabel: "ኣብ ቀረባ እዋን",
      expertReviewLabel: "ምርመራ ክኢላ",
      warningTitle: "ናይ ትሕዝቶ መጠንቀቕታ",
      continueButton: "ናብቲ ትምህርቲ ቀጽል",
      skipButton: "ነዚ ትምህርቲ ሕለፎ",
      skippedTitle: "ትምህርቲ ተሓሊፉ",
      skippedBody: "ስምዒት ዝትንክፉ ኣርእስትታት ኣብ ዝኾነ ግዜ ክትሓልፎም ትኽእል ኢኻ።",
      completeButton: "ትምህርቲ ዛዚመ ኣለኹ",
      completedMessage: "እዚ ትምህርቲ ኣብዚ ክፍለ-ግዜ ተመዝጊቡ ኣሎ። ንምክልኻል ግዜ ስለ ዝሃብካ ነመስግን።",
      nextLessonButton: "ናብ ዝቕጽል ትምህርቲ ቀጽል",
      lessonNotFound: "እዚ ትምህርቲ ኣይተረኽበን።",
      offlineSaveButton: "ብዘይ ኢንተርነት ዓቅብ",
      offlineSavedLabel: "ብዘይ ኢንተርነት ተዓቂቡ",
      offlineDownloadPackButton: "ናይ ኩሎም ትምህርትታት ጥርናፈ ኣውርድ",
      offlineDownloadSingleButton: "ትምህርቲ ኣውርድ",
      offlinePackSavedNote: "ኢንተርነት ኣብ ዘይብሉ ንምንባብ ኣብዚ መሳርሒ ተዓቂቡ ኣሎ።",
      audioBadge: "ናይ ድምጺ ትምህርቲ",
      audioHeading: "ነዚ ናይ 3 ደቒቕ ትምህርቲ ስምዑ",
      audioPlayButton: "ስማዕ",
      audioPauseButton: "ኣዕርፍ",
      audioStopButton: "ደው ኣብል",
      audioTranscriptToggle: "ጽሑፍ ድምጺ",
    },
    practice: {
      title: "ልምምድ",
      subtitle: "ውሑስ ምርጫታት ምክልኻል ንምልማድ ዝተዳለዉ ብኽኢላታት ዝተመርመሩ ልቢ-ወለድ ኩነታት።",
      openScenario: "ኩነት ፈትን",
      backToPractice: "ናብ ኩሎም ኩነታት ተመለስ",
      warningTitle: "ናይ ትሕዝቶ መጠንቀቕታ (ኣማራጺ)",
      continueButton: "ናብቲ ኩነት ቀጽል",
      skipButton: "ነዚ ኩነት ሕለፎ",
      skippedTitle: "እቲ ኩነት ተሓሊፉ",
      skippedBody: "ድሕንነትካ ቅድሚ ኹሉ ይስራዕ። ኣብ ዝደለኻዮ ግዜ ናብ ትምህርትታት ወይ ካልእ ኣርእስቲ ክትምለስ ትኽእል ኢኻ።",
      chooseActionHeading: "ንስኻ እንታይ ምገበርካ?",
      feedbackHeading: "ናይ ምክልኻልን ደገፍን ግብረመልሲ",
      preventionTipHeading: "ቀንዲ ነጥቢ",
      takeawayHeading: "ቀንዲ መልእኽቲ",
      relatedLessonLabel: "ዝተኣሳሰረ ትምህርቲ",
      tryAnotherChoice: "ካልእ ኣማራጺ ርአ",
      scenarioNotFound: "እዚ ኩነት ኣይተረኽበን።",
    },
    challenges: {
      title: "ናይ መዓልቲ ብድሆታት",
      subtitle: "ሎሚ ክትገብሮም እትኽእል ቀለልቲ ናይ 3 ደቒቕ ተግባራት። ጠቕላላ ድምር ጥራይ ይረአ።",
      todayLabel: "ናይ ሎሚ ናይ 3 ደቒቕ ብድሆ",
      stepsHeading: "ናይ ሎሚ ብድሆ ብኸመይ ይዛዘም",
      completionsLabel: "ጠቕላላ ዝፈጸሙ",
      completeButton: "ናይ ሎሚ ብድሆ ዛዚመ ኣለኹ",
      completedButton: "ብድሆ ተዛዚሙ",
      completedHelper: "የቐንየልና! ተሳትፎኻ ኣብ ናይ ሎሚ ጠቕላላ ቁጽሪ ተወሲኹ ኣሎ።",
      privacyNote: "ውልቃዊ ተመኩሮ ክተካፍል ኣይንሓትትን፤ መንነትካ እውን ኣይንከታተልን።",
    },
  },
};

export function getDictionary(
  lang: Language = DEFAULT_LANGUAGE
): TranslationDictionary {
  return TRANSLATIONS[lang] ?? TRANSLATIONS[DEFAULT_LANGUAGE];
}
