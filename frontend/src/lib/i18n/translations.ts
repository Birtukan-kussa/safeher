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
    admin: string;
    closeMenu: string;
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
    completeButton: string;
    completedMessage: string;
    nextLessonButton: string;
    lessonNotFound: string;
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
      admin: "Admin Overview",
      closeMenu: "Close menu",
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
        boundaries: "Boundaries & Respect",
        relationships: "Healthy Relationships",
        bystander: "Safe Bystander Action",
        digital: "Digital Safety",
      },
      openLesson: "Start lesson",
      completedLabel: "Completed",
      lessonCountLabel: "lessons",
      backToLearn: "Back to all learning paths",
      conceptHeading: "Key concept",
      exampleHeading: "Realistic example",
      questionHeading: "Quick check",
      feedbackHeading: "Supportive feedback",
      completeButton: "Mark lesson complete",
      completedMessage:
        "Lesson recorded for this browser session. Thank you for investing time in prevention.",
      nextLessonButton: "Continue to next lesson",
      lessonNotFound: "We could not find that micro-lesson.",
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
      admin: "አስተዳዳሪ",
      closeMenu: "ዝርዝሩን ዝጋ",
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
        boundaries: "ድንበር እና መከባበር",
        relationships: "ጤናማ ግንኙነት",
        bystander: "ደህንነቱ የተጠበቀ ድጋፍ",
        digital: "የዲጂታል ደህንነት",
      },
      openLesson: "ትምህርቱን ክፈት",
      completedLabel: "ተጠናቋል",
      lessonCountLabel: "ትምህርቶች",
      backToLearn: "ወደ ሁሉም ትምህርቶች ተመለስ",
      conceptHeading: "ዋና ጽንሰ-ሐሳብ",
      exampleHeading: "ተጨባጭ ምሳሌ",
      questionHeading: "ፈጣን ጥያቄ",
      feedbackHeading: "ደጋፊ ግብረመልስ",
      completeButton: "ትምህርቱን አጠናቅቄያለሁ",
      completedMessage: "ትምህርቱ በዚህ ክፍለ-ጊዜ ተመዝግቧል። ለመከላከል ጊዜ ስለሰጡ እናመሰግናለን።",
      nextLessonButton: "ወደ ቀጣዩ ትምህርት ይቀጥሉ",
      lessonNotFound: "ይህ ትምህርት አልተገኘም።",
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
      admin: "Bulchiinsa",
      closeMenu: "Baafata cufi",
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
        boundaries: "Daangaafi Kabaja",
        relationships: "Walitti Dhufeenya Fayyaa",
        bystander: "Deeggarsa Nageenya Qabu",
        digital: "Nageenya Dijitaalaa",
      },
      openLesson: "Barnoota bani",
      completedLabel: "Xumurameera",
      lessonCountLabel: "barnoota",
      backToLearn: "Gara daandii barnootaa hundaatti deebi'i",
      conceptHeading: "Yaada ijoo",
      exampleHeading: "Fakkeenya qabatamaa",
      questionHeading: "Gaaffii gabaabaa",
      feedbackHeading: "Deebii deeggarsaa",
      completeButton: "Barnoota xumuruu mirkaneessi",
      completedMessage:
        "Barnootni kun tamsaasa kana keessatti galmaa'eera. Yeroo ittisaa kenniteef galatoomi.",
      nextLessonButton: "Gara barnoota itti aanutti darbi",
      lessonNotFound: "Barnootni kun hin argamne.",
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
      admin: "ምምሕዳር",
      closeMenu: "ዕጸው",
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
        boundaries: "ደረትን ምክብባርን",
        relationships: "ጥዑይ ርክብ",
        bystander: "ውሑስ ናይ ተዓዛቢ ሓገዝ",
        digital: "ዲጂታላዊ ድሕንነት",
      },
      openLesson: "ትምህርቲ ክፈት",
      completedLabel: "ተዛዚሙ",
      lessonCountLabel: "ትምህርትታት",
      backToLearn: "ናብ ኩሎም መገድታት ትምህርቲ ተመለስ",
      conceptHeading: "ቀንዲ ሓሳብ",
      exampleHeading: "ጭቡጥ ኣብነት",
      questionHeading: "ቅልጡፍ ሕቶ",
      feedbackHeading: "ደጋፊ ግብረመልሲ",
      completeButton: "ትምህርቲ ዛዚመ ኣለኹ",
      completedMessage: "እዚ ትምህርቲ ኣብዚ ክፍለ-ግዜ ተመዝጊቡ ኣሎ። ንምክልኻል ግዜ ስለ ዝሃብካ ነመስግን።",
      nextLessonButton: "ናብ ዝቕጽል ትምህርቲ ቀጽል",
      lessonNotFound: "እዚ ትምህርቲ ኣይተረኽበን።",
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
