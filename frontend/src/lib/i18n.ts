export const SUPPORTED_LANGUAGES = ["en", "am", "om"] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "en";

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  am: "አማርኛ",
  om: "Afaan Oromo",
};

export function isSupportedLanguage(value: string): value is Language {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

export interface TranslationDictionary {
  brandName: string;
  tagline: string;
  safetyNotice: string;
  nav: {
    home: string;
    learn: string;
    practice: string;
    challenges: string;
    assistant: string;
    community: string;
    directory: string;
    partners: string;
    admin: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandName: "SafeHer",
    tagline: "Learn. Recognise. Prevent.",
    safetyNotice:
      "SafeHer is a prevention and education platform, not an emergency service or case-reporting tool.",
    nav: {
      home: "Home",
      learn: "Learn",
      practice: "Practice",
      challenges: "Challenges",
      assistant: "Ask SafeHer",
      community: "Community",
      directory: "Support Directory",
      partners: "Partners & Events",
      admin: "Admin",
    },
  },
  am: {
    brandName: "SafeHer",
    tagline: "ይማሩ። ይወቁ። ይከላከሉ።",
    safetyNotice:
      "SafeHer የመከላከልና የትምህርት መድረክ ነው፤ የአደጋ ጊዜ አገልግሎት ወይም የጉዳይ ሪፖርት መድረክ አይደለም።",
    nav: {
      home: "መነሻ",
      learn: "ይማሩ",
      practice: "ልምምድ",
      challenges: "ፈተናዎች",
      assistant: "SafeHer ይጠይቁ",
      community: "ማህበረሰብ",
      directory: "የድጋፍ መረጃ",
      partners: "አጋሮች እና ዝግጅቶች",
      admin: "አስተዳዳሪ",
    },
  },
  om: {
    brandName: "SafeHer",
    tagline: "Baradhaa. Hubadhaa. Ittisaa.",
    safetyNotice:
      "SafeHer waltajjii ittisaafi barnootaati malee tajaajila yeroo hatattamaa ykn gabaasa dhimmaa miti.",
    nav: {
      home: "Mana",
      learn: "Baradhu",
      practice: "Shaakali",
      challenges: "Qormaata",
      assistant: "SafeHer Gaafadhu",
      community: "Hawaasa",
      directory: "Galmee Deeggarsaa",
      partners: "Michootaafi Taateewwan",
      admin: "Bulchiinsa",
    },
  },
};

export function getDictionary(lang: Language = DEFAULT_LANGUAGE): TranslationDictionary {
  return TRANSLATIONS[lang] ?? TRANSLATIONS[DEFAULT_LANGUAGE];
}
