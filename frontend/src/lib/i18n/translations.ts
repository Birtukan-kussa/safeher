import { SUPPORTED_LANGUAGES, type Language, type TopicId } from "@/lib/types";

export const DEFAULT_LANGUAGE: Language = "en";

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  am: "አማርኛ",
  om: "Afaan Oromo",
};

export const LANGUAGE_SHORT_LABELS: Record<Language, string> = {
  en: "EN",
  am: "አማ",
  om: "OM",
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
    browsePracticeCta: string;
    continueLearningTitle: string;
    continueLearningResume: string;
    continueLearningStart: string;
    dailyChallengeTitle: string;
    dailyChallengeAction: string;
    featuredScenarioTitle: string;
    featuredScenarioAction: string;
    impactTitle: string;
    impactLearners: string;
    impactLessons: string;
    impactChallenges: string;
    completedBadge: string;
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
      heroEyebrow: "GBV Prevention & Awareness • Ethiopia",
      heroTitle: "Learn. Recognise. Prevent.",
      heroSubtitle:
        "Build everyday awareness with short 2–3 minute lessons, practical decision scenarios, and reviewed guidance—at your own pace.",
      startLessonCta: "Start a 3-minute lesson",
      browsePracticeCta: "Practice a scenario",
      continueLearningTitle: "Continue learning",
      continueLearningResume: "Resume where you left off",
      continueLearningStart: "Recommended first micro-lesson",
      dailyChallengeTitle: "Today's 3-minute challenge",
      dailyChallengeAction: "Open daily challenge",
      featuredScenarioTitle: "Featured scenario",
      featuredScenarioAction: "What would you do?",
      impactTitle: "Impact snapshot",
      impactLearners: "Learners reached",
      impactLessons: "Lessons completed",
      impactChallenges: "Challenges completed",
      completedBadge: "Completed",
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
      heroEyebrow: "ጾታዊ ጥቃትን መከላከል እና ግንዛቤ • ኢትዮጵያ",
      heroTitle: "ይማሩ። ይወቁ። ይከላከሉ።",
      heroSubtitle:
        "በአጭር የ2–3 ደቂቃ ትምህርቶች፣ በተግባራዊ ሁኔታዎች እና በተረጋገጠ መረጃ በራስዎ ፍጥነት ግንዛቤዎን ያሳድጉ።",
      startLessonCta: "የ3 ደቂቃ ትምህርት ይጀምሩ",
      browsePracticeCta: "ሁኔታ ይለማመዱ",
      continueLearningTitle: "ትምህርትዎን ይቀጥሉ",
      continueLearningResume: "ካቆሙበት ይቀጥሉ",
      continueLearningStart: "የመጀመሪያ ተመራጭ ትምህርት",
      dailyChallengeTitle: "የዛሬው የ3 ደቂቃ ፈተና",
      dailyChallengeAction: "የዕለቱን ፈተና ይክፈቱ",
      featuredScenarioTitle: "ተመራጭ ሁኔታ",
      featuredScenarioAction: "እርስዎ ምን ያደርጋሉ?",
      impactTitle: "የተሳትፎ አጠቃላይ እይታ",
      impactLearners: "ተማሪዎች",
      impactLessons: "የተጠናቀቁ ትምህርቶች",
      impactChallenges: "የተጠናቀቁ ፈተናዎች",
      completedBadge: "ተጠናቋል",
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
      heroEyebrow: "Ittisaafi Hubannoo Miidhaa Koorniyaa • Itoophiyaa",
      heroTitle: "Baradhaa. Hubadhaa. Ittisaa.",
      heroSubtitle:
        "Barnoota gabaabaa daqiiqaa 2–3, shaakala murtoo dhugaa fakkaatuufi qajeelfama mirkanaa'een suuta hubannoo kee guddifadhu.",
      startLessonCta: "Barnoota daqiiqaa 3 jalqabi",
      browsePracticeCta: "Haala shaakali",
      continueLearningTitle: "Barumsa kee itti fufi",
      continueLearningResume: "Bakka dhaabderraa itti fufi",
      continueLearningStart: "Barnoota jalqabaa filatame",
      dailyChallengeTitle: "Qormaata daqiiqaa 3 har'aa",
      dailyChallengeAction: "Qormaata guyyaa bani",
      featuredScenarioTitle: "Shaakala filatame",
      featuredScenarioAction: "Ati maal goota ture?",
      impactTitle: "Agarsiisa bu'aa",
      impactLearners: "Barattoota qaqqabe",
      impactLessons: "Barnoota xumuraman",
      impactChallenges: "Qormaata xumuraman",
      completedBadge: "Xumurameera",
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
};

export function getDictionary(
  lang: Language = DEFAULT_LANGUAGE
): TranslationDictionary {
  return TRANSLATIONS[lang] ?? TRANSLATIONS[DEFAULT_LANGUAGE];
}
