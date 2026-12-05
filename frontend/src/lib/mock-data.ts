import type {
  AdminOverview,
  AssistantReply,
  Challenge,
  CommunityPrompt,
  HomeData,
  Language,
  LearningPath,
  Lesson,
  MythOrFactItem,
  NormsPulseItem,
  Scenario,
  StatisticItem,
  TopicId,
} from "@/lib/types";

type Localized<T> = Record<Language, T>;

function pick<T>(map: Localized<T>, lang: Language): T {
  return map[lang] ?? map.en;
}

export const ALL_STATISTICS: StatisticItem[] = [
  {
    id: "A",
    figure: "30%",
    year: "2024–25",
    group: "Women who have ever had a husband or partner",
    statement:
      "of women who have ever had a husband or partner have experienced physical, emotional or sexual violence from him (lifetime experience). The 2024-25 survey asked a wider group than earlier surveys, so do not compare it directly with 2016.",
    source: "Ethiopia DHS 2024-25 Key Indicators Report",
    confirmed: true,
  },
  {
    id: "B",
    figure: "31%",
    year: "2024–25 (vs 34% in 2016)",
    group: "Ever-married women",
    statement:
      "of ever-married women have experienced physical, sexual or emotional violence from a partner, down from 34% in 2016.",
    source: "UNFPA Ethiopia summary of the 2024-25 survey",
    confirmed: false,
    note: "Check in the full report tables.",
  },
  {
    id: "C",
    figure: "55%",
    year: "2024–25",
    group: "Women",
    statement:
      "of women believe a husband is justified in beating his wife for at least one listed reason (burning food, arguing, going out without telling him, neglecting children, refusing sex). It was 63% in 2016.",
    source: "Ethiopia DHS 2024-25 summary report",
    confirmed: true,
    note: "The 63% figure is from 2016 and needs checking in the full report.",
  },
  {
    id: "D",
    figure: "27%",
    year: "2024–25",
    group: "Survivors (group count pending verification)",
    statement: "of survivors have ever sought help.",
    source: "UNFPA summary of the 2024-25 survey",
    confirmed: false,
    note: "Check the group counted in the full report.",
  },
  {
    id: "E",
    figure: "1 in 5",
    year: "2016 data (published 2023)",
    group: "Women who experienced partner violence in Ethiopia (19.75%)",
    statement:
      "About 1 in 5 women who experienced partner violence in 2016 sought help, the lowest of 18 sub-Saharan countries analysed (Ethiopia 19.75%).",
    source: "PLoS ONE (2023)",
    confirmed: true,
  },
  {
    id: "F",
    figure: "24.5%",
    year: "2016 data (published 2017)",
    group: "Rural women vs urban women (54.2%)",
    statement:
      "of rural women refuse to accept wife-beating, compared with 54.2% of urban women.",
    source: "Gurmu and Endale, BMC International Health and Human Rights (2017)",
    confirmed: true,
  },
  {
    id: "G",
    figure: "Barriers",
    year: "15 July 2025",
    group: "Survivors & people seeking support in Ethiopia",
    statement:
      "Lack of awareness of services and fear of stigma and retaliation are documented barriers to seeking help.",
    source: "ACAPS, Ethiopia GBV Secondary Data Review (15 July 2025)",
    confirmed: true,
  },
  {
    id: "H",
    figure: "36%",
    year: "2026",
    group: "Mobile internet users in Ethiopia (gender gap)",
    statement:
      "36% gender gap in mobile internet use in Ethiopia, the highest among surveyed African countries.",
    source: "GSMA Mobile Gender Gap Report 2026",
    confirmed: false,
    note: "Check in the full report.",
  },
];

const PATH_METADATA: Record<
  TopicId,
  Localized<{ title: string; description: string }>
> = {
  "understand-gbv": {
    en: {
      title: "Understand GBV",
      description:
        "Recognise what counts as gender-based violence, warning signs of control, and clear consent.",
    },
    am: {
      title: "ጾታዊ ጥቃትን መረዳት",
      description: "ጾታዊ ጥቃት ምን እንደሆነ፣ የቁጥጥር ምልክቶችን እና ግልጽ ፈቃድን ይረዱ።",
    },
    om: {
      title: "Miidhaa Koorniyaa Hubachuu",
      description:
        "Waan miidhaa koorniyaatti lakkaa'amu, mallattoolee to'annaafi hayyama ifaa hubadhu.",
    },
    ti: {
      title: "ጾታዊ መጥቃዕቲ ምርዳእ",
      description: "ጾታዊ መጥቃዕቲ እንታይ ከም ዝኾነ፣ ምልክታት ቁጽጽርን ንጹር ፍቓድን ተረድኡ።",
    },
  },
  "healthy-relationships": {
    en: {
      title: "Healthy relationships",
      description:
        "Tell the difference between everyday disagreement and fear-based control.",
    },
    am: {
      title: "ጤናማ ግንኙነቶች",
      description: "በተለመደ አለመግባባት እና በፍርሃት ላይ በተመሰረተ ቁጥጥር መካከል ያለውን ልዩነት ይለዩ።",
    },
    om: {
      title: "Walitti Dhufeenya Fayyaa",
      description: "Garaagarummaa wal-dhabdee guyyaa guyyaafi to'annoo sodaarratti hundaa'e adda baasi.",
    },
    ti: {
      title: "ጥዑያት ርክባት",
      description: "ኣብ መንጎ ልሙድ ዘይምርድዳእን ኣብ ፍርሂ ዝተመስረተ ቁጽጽርን ዘሎ ፍልልይ ኣለልዩ።",
    },
  },
  "challenge-norms": {
    en: {
      title: "Challenge harmful norms",
      description:
        "Check common myths, involve men and boys as allies, and understand harmful practices.",
    },
    am: {
      title: "ጎጂ ልማዶችን መሞገት",
      description: "የተለመዱ አፈ ታሪኮችን ይፈትሹ እና ወንዶችን እንደ አጋር ያሳትፉ።",
    },
    om: {
      title: "Barsiifata Miidhaa Mormuu",
      description: "Ilaalcha dogoggoraa qori; dhiironni tumsa akka ta'an hirmaachisi.",
    },
    ti: {
      title: "ጎዳእቲ ልምድታት ምብዳህ",
      description: "ልሙዳት ግጉይ ሓሳባት ፈትሹ፤ ደቂ ተባዕትዮ ከም መሻርኽቲ ኣሳትፉ።",
    },
  },
  "support-someone": {
    en: {
      title: "Support someone",
      description:
        "Listen without blame when someone confides in you, and practise the 4 Ds safely.",
    },
    am: {
      title: "ሌላውን መደገፍ",
      description: "አንድ ሰው ሲያካፍልዎት ሳይወቅሱ ያዳምጡ እና በደህንነት ጣልቃ ይግቡ።",
    },
    om: {
      title: "Nama Gargaaruu",
      description: "Namni yoo sitti himate osoo hin qeeqin dhaggeeffadhu; nageenyaan gargaari.",
    },
    ti: {
      title: "ንኻልእ ምድጋፍ",
      description: "ሓደ ሰብ ምስ ዘካፍለካ ብዘይ ወቐሳ ስማዕን ብውሑስ መገዲ ሓግዝን።",
    },
  },
  "respect-school-work-online": {
    en: {
      title: "Respect at school, work and online",
      description:
        "Navigate power differences at school or work, protect online privacy, and explore rights (coming soon).",
    },
    am: {
      title: "በትምህርት፣ በሥራ እና በመስመር ላይ መከባበር",
      description: "በትምህርት እና በሥራ ቦታ የኃይል ልዩነቶችን እና የመስመር ላይ ደህንነትን ይረዱ።",
    },
    om: {
      title: "Mana Barumsaa, Hojii fi Toora Interneetii",
      description: "Bakka barumsaa, hojii fi toora interneetiirratti kabaja eegi.",
    },
    ti: {
      title: "ኣብ ቤት ትምህርቲ፣ ስራሕን መስመርን ምክብባር",
      description: "ኣብ ቤት ትምህርትን ስራሕን ዘሎ ፍልልይ ስልጣንን ዲጂታላዊ ድሕንነትን ተረድኡ።",
    },
  },
};

const ALL_LESSONS: Lesson[] = [
  {
    id: "L1",
    code: "L1",
    slug: "what-counts-as-gender-based-violence",
    pathId: "path-understand-gbv",
    topic: "understand-gbv",
    topicLabel: "Understand GBV",
    title: "What counts as gender-based violence",
    summary:
      "Recognise physical, sexual, emotional, economic, and online forms of gender-based harm.",
    durationMinutes: 3,
    concept:
      "Gender-based violence is harm aimed at someone because of their gender. It often involves power and control. It can be physical, sexual, emotional, economic, or happen online.",
    example:
      "A husband controls all the household money and gives his wife nothing without asking. Nobody was hit, but this is still harm.",
    question: {
      prompt: "Which of these can be gender-based violence?",
      options: [
        {
          id: "a",
          text: "Only being hit.",
          isRecommended: false,
          feedback:
            "Not correct. Physical violence is one form. Emotional, economic and online harm count too.",
        },
        {
          id: "b",
          text: "Controlling someone's money so they cannot make choices.",
          isRecommended: true,
          feedback:
            "Correct. Economic control is a common and often unrecognised form of abuse.",
        },
        {
          id: "c",
          text: "Only things that happen at home.",
          isRecommended: false,
          feedback:
            "Not correct. It can also happen at school, at work, in public and online.",
        },
      ],
    },
    takeaway: "Harm does not have to leave a mark to be real.",
    nextLessonSlug: "warning-signs-of-control",
  },
  {
    id: "L2",
    code: "L2",
    slug: "warning-signs-of-control",
    pathId: "path-understand-gbv",
    topic: "understand-gbv",
    topicLabel: "Understand GBV",
    title: "Warning signs of control",
    summary:
      "Spot early signs such as phone checking, isolation from friends, financial control, and fear.",
    durationMinutes: 3,
    concept:
      "Controlling behaviour limits someone's choices. Examples are checking a phone without agreement, pushing someone away from friends and family, controlling their money or work, or making them afraid to disagree.",
    example:
      "Selam's partner asks her to share her phone password and gets angry when she meets her friends.",
    question: {
      prompt: "What is the best way to understand this behaviour?",
      options: [
        {
          id: "a",
          text: "It shows he loves her.",
          isRecommended: false,
          feedback:
            "Not correct. Care respects someone's choices. Control limits them.",
        },
        {
          id: "b",
          text: "It may be controlling because it limits her privacy and independence.",
          isRecommended: true,
          feedback:
            "Correct. Monitoring and isolating are common warning signs.",
        },
        {
          id: "c",
          text: "It is normal in every relationship.",
          isRecommended: false,
          feedback:
            "Not correct. Healthy relationships include privacy and trust.",
        },
        {
          id: "d",
          text: "She should accept it to avoid conflict.",
          isRecommended: false,
          feedback:
            "Not correct. No one should give up their privacy or friendships to keep the peace.",
        },
      ],
    },
    takeaway: "Care respects your choices. Control limits them.",
    nextLessonSlug: "consent",
  },
  {
    id: "L3",
    code: "L3",
    slug: "consent",
    pathId: "path-understand-gbv",
    topic: "understand-gbv",
    topicLabel: "Understand GBV",
    title: "Consent",
    summary:
      "Understand why consent is always clear, free, ongoing, and never assumed from silence or marriage.",
    durationMinutes: 3,
    contentWarning:
      "This lesson discusses consent and pressure in relationships. You can skip it at any time.",
    concept:
      "Consent is a clear, free yes. It can be withdrawn at any time. Silence, fear, pressure or alcohol is not consent. Being married or in a relationship does not remove the need for consent.",
    example:
      "A person says nothing when pressured. Staying quiet is not a yes.",
    question: {
      prompt: "Which is true about consent?",
      options: [
        {
          id: "a",
          text: "Silence means yes.",
          isRecommended: false,
          feedback: "Not correct. Silence, fear or freezing is not consent.",
        },
        {
          id: "b",
          text: "Consent can be withdrawn at any time.",
          isRecommended: true,
          feedback: "Correct. A person can change their mind at any point.",
        },
        {
          id: "c",
          text: "Marriage means consent is always given.",
          isRecommended: false,
          feedback:
            "Not correct. Consent is needed every time, in every relationship.",
        },
      ],
    },
    takeaway: "Consent is clear, free and can be taken back.",
    nextLessonSlug: "disagreeing-without-fear",
  },
  {
    id: "L4",
    code: "L4",
    slug: "disagreeing-without-fear",
    pathId: "path-healthy-relationships",
    topic: "healthy-relationships",
    topicLabel: "Healthy relationships",
    title: "Disagreeing without fear",
    summary:
      "Tell the difference between healthy disagreement and fear- or pressure-based control.",
    durationMinutes: 3,
    concept:
      "Every relationship has disagreements. In a healthy one, both people can say no, ask questions and make their own choices without fear. Conflict is a disagreement. Control is when one person uses fear, pressure or threats to decide for the other.",
    example:
      "One couple disagrees about spending money. One partner listens and they find a plan. In another couple, one partner shouts and takes the other's money.",
    question: {
      prompt: "Which couple shows control?",
      options: [
        {
          id: "a",
          text: "The couple who found a plan together.",
          isRecommended: false,
          feedback:
            "Not correct. They disagreed, but both stayed respected and safe.",
        },
        {
          id: "b",
          text: "The couple where one partner shouts and takes the money.",
          isRecommended: true,
          feedback:
            "Correct. Using fear and taking money to decide for someone is control.",
        },
        {
          id: "c",
          text: "Both are the same.",
          isRecommended: false,
          feedback: "Not correct. A disagreement and control are different.",
        },
      ],
    },
    takeaway:
      "Healthy: both can say no without fear. Control: one decides through fear or pressure.",
    nextLessonSlug: "myth-or-fact-lesson",
  },
  {
    id: "L5",
    code: "L5",
    slug: "myth-or-fact-lesson",
    pathId: "path-challenge-norms",
    topic: "challenge-norms",
    topicLabel: "Challenge harmful norms",
    title: "Myth or fact",
    summary:
      "Check common beliefs that excuse harm and see why community awareness matters.",
    durationMinutes: 3,
    concept:
      "Many harmful beliefs sound like common sense. Checking them helps communities change what they accept.",
    example:
      "A neighbour says violence at home is a private matter and nobody else should get involved.",
    question: {
      prompt: "Violence between partners is a private family matter. Myth or fact?",
      options: [
        {
          id: "a",
          text: "Fact.",
          isRecommended: false,
          feedback:
            "Not correct. Violence harms health and safety, so it matters to the whole community.",
        },
        {
          id: "b",
          text: "Myth.",
          isRecommended: true,
          feedback: "Correct. It is a health, safety and community concern.",
        },
      ],
    },
    takeaway: "Silence helps violence continue. Information helps change.",
    nextLessonSlug: "men-and-boys-as-allies",
  },
  {
    id: "L6",
    code: "L6",
    slug: "men-and-boys-as-allies",
    pathId: "path-challenge-norms",
    topic: "challenge-norms",
    topicLabel: "Challenge harmful norms",
    title: "Men and boys as allies",
    summary:
      "See how men and boys help prevent violence by speaking up calmly and respecting consent.",
    durationMinutes: 3,
    concept:
      "Violence is a choice, not a trait of any gender. Men and boys can prevent it by respecting consent, challenging jokes and excuses, and speaking up safely. Men and boys can also be harmed, and deserve support too.",
    example:
      "A group of friends laughs at a joke that blames a woman for being harassed. One of them is uncomfortable.",
    question: {
      prompt: "What helps most?",
      options: [
        {
          id: "a",
          text: "Laugh along to fit in.",
          isRecommended: false,
          feedback:
            "Not correct. Silence can make harmful attitudes seem normal.",
        },
        {
          id: "b",
          text: "Calmly say the joke is not funny and change the subject.",
          isRecommended: true,
          feedback:
            "Correct. Small, calm actions change what a group accepts.",
        },
        {
          id: "c",
          text: "Start a fight with the speaker.",
          isRecommended: false,
          feedback: "Not correct. Confrontation can make things worse.",
        },
      ],
    },
    takeaway:
      "Respect is learned and shared. Speaking up safely changes what groups accept.",
    nextLessonSlug: "harmful-practices-and-why-they-matter",
  },
  {
    id: "L7",
    code: "L7",
    slug: "harmful-practices-and-why-they-matter",
    pathId: "path-challenge-norms",
    topic: "challenge-norms",
    topicLabel: "Challenge harmful norms",
    title: "Harmful practices and why they matter",
    summary:
      "Explore how community dialogue and education help shift norms around FGM/C and child marriage.",
    durationMinutes: 3,
    contentWarning:
      "This lesson discusses harmful practices including female genital mutilation or cutting and child marriage. You can skip it at any time.",
    expertReviewNote: "Flagged for subject-expert review before final publication.",
    concept:
      "Some harmful practices, such as female genital mutilation or cutting and child marriage, are rooted in social norms and can harm health, education and safety. Communities across Ethiopia have been changing these norms, and education helps families and young people make informed choices.",
    example:
      "A village discussion group learns about health risks and hears from local leaders who support change.",
    question: {
      prompt: "Why does education help?",
      options: [
        {
          id: "a",
          text: "It gives families information and support to change norms together.",
          isRecommended: true,
          feedback:
            "Correct. Change is stronger when communities and leaders talk openly.",
        },
        {
          id: "b",
          text: "It blames individual families.",
          isRecommended: false,
          feedback: "Not correct. Education works best without shaming people.",
        },
        {
          id: "c",
          text: "It does not help.",
          isRecommended: false,
          feedback:
            "Not correct. Information, trusted leaders and community dialogue are all part of change.",
        },
      ],
    },
    takeaway:
      "Norms can change. Information and trusted voices help.",
    nextLessonSlug: "when-someone-tells-you-they-are-being-hurt",
  },
  {
    id: "L8",
    code: "L8",
    slug: "when-someone-tells-you-they-are-being-hurt",
    pathId: "path-support-someone",
    topic: "support-someone",
    topicLabel: "Support someone",
    title: "When someone tells you they are being hurt",
    summary:
      "Respond with belief, privacy, and respect for their choices when someone opens up.",
    durationMinutes: 3,
    concept:
      "If someone trusts you with this, your job is to listen, not to fix. Believe them, do not blame them, keep what they say private, and let them decide what to do. If they ask, you can share verified information about services.",
    example:
      "A classmate quietly tells you her partner shouts at her and controls her phone. She asks you not to tell anyone.",
    question: {
      prompt: "What is the best first response?",
      options: [
        {
          id: "a",
          text: "Ask why she stays with him.",
          isRecommended: false,
          feedback:
            "Not correct. This can feel like blame. Leaving can be hard and risky.",
        },
        {
          id: "b",
          text: "Say you believe her, you are glad she told you, and ask how you can help.",
          isRecommended: true,
          feedback:
            "Correct. Listening without judging builds trust and lets her stay in control.",
        },
        {
          id: "c",
          text: "Tell her parents right away.",
          isRecommended: false,
          feedback:
            "Not correct. Sharing without her permission can break trust and may put her at risk.",
        },
        {
          id: "d",
          text: "Tell her to leave immediately.",
          isRecommended: false,
          feedback: "Not correct. Pressure removes her choice.",
        },
      ],
    },
    takeaway:
      "Listen. Believe. Do not blame. Keep it private. Let them decide.",
    nextLessonSlug: "safe-bystander-the-4-ds",
  },
  {
    id: "L9",
    code: "L9",
    slug: "safe-bystander-the-4-ds",
    pathId: "path-support-someone",
    topic: "support-someone",
    topicLabel: "Support someone",
    title: "Safe bystander: the 4 Ds",
    summary:
      "Practise Distract, Delegate, Delay, and Document safely without risking harm.",
    durationMinutes: 3,
    concept:
      "You can help without putting yourself at risk. Distract, delegate, delay, and document only if it is safe. Never confront someone if that makes you unsafe.",
    example:
      "At a campus event, a classmate keeps pressing someone who clearly wants to leave.",
    question: {
      prompt: "What is a safe first step?",
      options: [
        {
          id: "a",
          text: "Start a fight with the person.",
          isRecommended: false,
          feedback: "Not correct. Confronting can make things more dangerous.",
        },
        {
          id: "b",
          text: "Walk over and ask the person to help you with something else.",
          isRecommended: true,
          feedback:
            "Correct. A calm distraction gives them a chance to leave.",
        },
        {
          id: "c",
          text: "Ignore it and leave.",
          isRecommended: false,
          feedback: "Not correct. Small safe actions can make a big difference.",
        },
      ],
    },
    takeaway: "Distract, delegate, delay, document. Safety comes first.",
    nextLessonSlug: "respect-at-school-and-work",
  },
  {
    id: "L10",
    code: "L10",
    slug: "respect-at-school-and-work",
    pathId: "path-respect-school-work-online",
    topic: "respect-school-work-online",
    topicLabel: "Respect at school, work and online",
    title: "Respect at school and work",
    summary:
      "Recognise how power differences make unwanted remarks harder to refuse and why workplaces set standards.",
    durationMinutes: 3,
    concept:
      "Power differences, like between a teacher and a student or a manager and an employee, can make unwanted comments or pressure harder to refuse. Respectful places set clear rules, listen to concerns, and treat unwelcome behaviour as a problem for the person doing it, not the person affected.",
    example:
      "A manager keeps making comments about a new employee's appearance and says she should be flattered.",
    question: {
      prompt: "What is true here?",
      options: [
        {
          id: "a",
          text: "It is a compliment and should be accepted.",
          isRecommended: false,
          feedback:
            "Not correct. Unwanted comments are not compliments, especially from someone with power.",
        },
        {
          id: "b",
          text: "Unwanted comments from someone with power can be harassment.",
          isRecommended: true,
          feedback: "Correct. The power difference makes it harder to say no.",
        },
        {
          id: "c",
          text: "Only physical contact counts.",
          isRecommended: false,
          feedback: "Not correct. Words and pressure can also be harassment.",
        },
      ],
    },
    takeaway:
      "Respect is shown through what we do, not only what we intend.",
    nextLessonSlug: "staying-safe-online",
  },
  {
    id: "L11",
    code: "L11",
    slug: "staying-safe-online",
    pathId: "path-respect-school-work-online",
    topic: "respect-school-work-online",
    topicLabel: "Respect at school, work and online",
    title: "Staying safe online",
    summary:
      "Protect online privacy, refuse to share non-consensual photos, and report threats.",
    durationMinutes: 3,
    concept:
      "Sharing someone's private photos or information without permission can seriously harm them. Strong passwords and careful privacy settings protect you. Report impersonation and threats through the platform.",
    example:
      "Someone forwards a private photo of a classmate in a group chat.",
    question: {
      prompt: "What should you do?",
      options: [
        {
          id: "a",
          text: "Forward it to be funny.",
          isRecommended: false,
          feedback:
            "Not correct. Sharing private images without consent causes real harm.",
        },
        {
          id: "b",
          text: "Do not share it, and report it on the platform.",
          isRecommended: true,
          feedback:
            "Correct. Not sharing and reporting both protect the person.",
        },
      ],
    },
    takeaway: "Private means private. Do not share what is not yours.",
    nextLessonSlug: "know-your-rights",
  },
  {
    id: "L12",
    code: "L12",
    slug: "know-your-rights",
    pathId: "path-respect-school-work-online",
    topic: "respect-school-work-online",
    topicLabel: "Respect at school, work and online",
    title: "Know your rights",
    summary:
      "Learn core protections against violence, coercion, and harmful practices under Ethiopian constitutional, family, and criminal law.",
    durationMinutes: 3,
    expertReviewNote:
      "Legal-reviewed educational overview referencing the FDRE Constitution (1995, Art. 35), Revised Family Code (Proc. No. 213/2000), and FDRE Criminal Code (Proc. No. 414/2004). For personal legal advice, consult a licensed legal-aid provider.",
    concept:
      "Ethiopian law protects dignity, bodily integrity, and equality. The 1995 FDRE Constitution (Article 35) affirms equal protection and freedom from harmful traditional practices. The Revised Family Code (Proclamation No. 213/2000) sets 18 as the minimum marriage age and requires free consent. The Criminal Code (Proclamation No. 414/2004) criminalises physical assault, sexual violence, abduction, and harmful traditional practices.",
    example:
      "A university student tells her peer adviser that someone told her abuse inside marriage is outside the law. Her adviser shares accurate rights information and connects her to confidential legal-aid options.",
    question: {
      prompt: "Which statement accurately reflects Ethiopian legal protections?",
      options: [
        {
          id: "a",
          text: "Violence or coercion in marriage or family settings is a private matter outside the law.",
          isRecommended: false,
          feedback:
            "Not correct. Violence, coercion, and non-consensual harm remain prohibited regardless of relationship or marital status.",
        },
        {
          id: "b",
          text: "Constitutional, family, and criminal laws protect bodily integrity, equal rights, and marriage only with free adult consent (age 18+).",
          isRecommended: true,
          feedback:
            "Correct. Ethiopian law protects against physical, sexual, and harmful traditional violence and affirms free adult consent.",
        },
        {
          id: "c",
          text: "Seeking medical care requires filing a police report before receiving support.",
          isRecommended: false,
          feedback:
            "Not correct. People experiencing harm can seek health care and confidential support immediately.",
        },
      ],
    },
    takeaway:
      "Your safety and dignity are protected by law, and no relationship removes your legal rights.",
  },
];

const ALL_SCENARIOS: Scenario[] = [
  {
    id: "S1",
    code: "S1",
    title: "Controlling behaviour",
    summary:
      "Your friend Selam tells you her partner checks her phone every day and gets upset when she sees her friends.",
    setting: "Hero demo • Friendship",
    durationMinutes: 2,
    context:
      "Your friend Selam tells you her partner checks her phone every day and gets upset when she sees her friends. She says it is because he cares.",
    prompt: "What is the best response?",
    takeaway:
      "Listen, do not judge, give clear information and let her decide.",
    relatedLessonCode: "L2",
    relatedLessonSlug: "warning-signs-of-control",
    choices: [
      {
        id: "a",
        label: "a) Tell her he is right to worry.",
        isSafeChoice: false,
        feedback: "Not safer. This can make controlling behaviour seem normal.",
        preventionTip:
          "Listen, do not judge, give clear information and let her decide.",
      },
      {
        id: "b",
        label:
          "b) Tell her you are glad she told you, and that checking someone's phone and limiting their friends can be controlling.",
        isSafeChoice: true,
        feedback:
          "SAFER. You listened without judging and gave clear information. Let her decide what to do next.",
        preventionTip:
          "Listen, do not judge, give clear information and let her decide.",
      },
      {
        id: "c",
        label: "c) Tell her she must leave him today.",
        isSafeChoice: false,
        feedback:
          "Not safer. Pressure can make things harder, and leaving can be risky.",
        preventionTip:
          "Listen, do not judge, give clear information and let her decide.",
      },
      {
        id: "d",
        label: "d) Tell her friends what she said.",
        isSafeChoice: false,
        feedback:
          "Not safer. This breaks her trust and could put her at risk.",
        preventionTip:
          "Listen, do not judge, give clear information and let her decide.",
      },
    ],
  },
  {
    id: "S2",
    code: "S2",
    title: "Campus harassment",
    summary:
      "At a campus event, you see a student keep stepping closer to a classmate who keeps moving away.",
    setting: "Campus event",
    durationMinutes: 2,
    contentWarning:
      "Depicts unwanted personal-space intrusion at a campus event. You may skip this scenario at any time.",
    context:
      "At a campus event, you see a student keep stepping closer to a classmate who keeps moving away and looks uncomfortable.",
    prompt: "What is the safest helpful action?",
    takeaway: "Distract, delegate, delay, document. Safety first.",
    relatedLessonCode: "L9",
    relatedLessonSlug: "safe-bystander-the-4-ds",
    choices: [
      {
        id: "a",
        label:
          "a) Walk over and ask the classmate to help you find something, giving her a way to leave.",
        isSafeChoice: true,
        feedback:
          "SAFER. A calm distraction gives her an easy way out without a confrontation.",
        preventionTip: "Distract, delegate, delay, document. Safety first.",
      },
      {
        id: "b",
        label: "b) Shout at the student in front of everyone.",
        isSafeChoice: false,
        feedback: "Not safer. This could escalate things.",
        preventionTip: "Distract, delegate, delay, document. Safety first.",
      },
      {
        id: "c",
        label: "c) Ignore it. It is not your business.",
        isSafeChoice: false,
        feedback:
          "Not safer. Small safe actions can make a big difference.",
        preventionTip: "Distract, delegate, delay, document. Safety first.",
      },
      {
        id: "d",
        label: "d) Film it and post it online.",
        isSafeChoice: false,
        feedback:
          "Not safer. Sharing could harm the person's privacy and safety.",
        preventionTip: "Distract, delegate, delay, document. Safety first.",
      },
    ],
  },
  {
    id: "S3",
    code: "S3",
    title: "Online photo",
    summary:
      "A private photo of a classmate is being shared in a group chat while people laugh and forward it.",
    setting: "Group chat",
    durationMinutes: 2,
    contentWarning:
      "Mentions non-consensual sharing of a private photo in a group chat. You may skip this scenario at any time.",
    context:
      "A private photo of a classmate is being shared in a group chat. People are laughing and forwarding it.",
    prompt: "What is the best response?",
    takeaway:
      "Private means private. Do not share, report, and support the person.",
    relatedLessonCode: "L11",
    relatedLessonSlug: "staying-safe-online",
    choices: [
      {
        id: "a",
        label: "a) Forward it so others can see.",
        isSafeChoice: false,
        feedback: "Not safer. Sharing makes the harm worse.",
        preventionTip:
          "Private means private. Do not share, report, and support the person.",
      },
      {
        id: "b",
        label:
          "b) Do not share it. Report it on the platform and, if you can, check in privately with your classmate.",
        isSafeChoice: true,
        feedback:
          "SAFER. Not sharing and reporting both protect her, and checking in shows support.",
        preventionTip:
          "Private means private. Do not share, report, and support the person.",
      },
      {
        id: "c",
        label: "c) Reply with a joke to lighten the mood.",
        isSafeChoice: false,
        feedback: "Not safer. Jokes can make the person feel worse.",
        preventionTip:
          "Private means private. Do not share, report, and support the person.",
      },
      {
        id: "d",
        label: "d) Screenshot it to keep as proof and send it to others.",
        isSafeChoice: false,
        feedback: "Not safer. Passing it on spreads the image.",
        preventionTip:
          "Private means private. Do not share, report, and support the person.",
      },
    ],
  },
];

export const MYTH_OR_FACT_ITEMS: MythOrFactItem[] = [
  {
    id: "MF1",
    statement: "If she did not leave, it was not that bad.",
    answer: "MYTH",
    explanation:
      "Leaving can be hard and dangerous. The person using violence is responsible.",
  },
  {
    id: "MF2",
    statement: "Beating a partner is a private family matter.",
    answer: "MYTH",
    explanation:
      "Violence harms health and safety and concerns the whole community.",
  },
  {
    id: "MF3",
    statement: "Only physical violence counts.",
    answer: "MYTH",
    explanation: "Emotional, sexual and economic abuse are harmful too.",
  },
  {
    id: "MF4",
    statement: "Clothing or behaviour causes violence.",
    answer: "MYTH",
    explanation: "Violence is the choice of the person who commits it.",
  },
  {
    id: "MF5",
    statement: "Men and boys can help prevent violence.",
    answer: "FACT",
    explanation:
      "Men and boys are essential allies in prevention and can also be affected.",
  },
  {
    id: "MF6",
    statement: "Alcohol makes violence acceptable.",
    answer: "MYTH",
    explanation: "Alcohol may be present, but it is never an excuse.",
  },
  {
    id: "MF7",
    statement: "A person who does not fight back has agreed.",
    answer: "MYTH",
    explanation:
      "Fear, shock or safety concerns can stop someone from resisting. Silence is not consent.",
  },
  {
    id: "MF8",
    statement: "Men and boys cannot experience violence.",
    answer: "MYTH",
    explanation:
      "Women and girls are most affected, but men and boys can be harmed too and deserve support.",
  },
  {
    id: "MF9",
    statement: "Jealousy is proof of love.",
    answer: "MYTH",
    explanation:
      "Jealousy that leads to control or monitoring is not care.",
  },
  {
    id: "MF10",
    statement: "Checking a partner's phone shows you care.",
    answer: "MYTH",
    explanation:
      "Checking without agreement limits privacy and can be controlling.",
  },
  {
    id: "MF11",
    statement: "Consent can be withdrawn at any time.",
    answer: "FACT",
    explanation:
      "A person can change their mind at any point, even after saying yes.",
  },
  {
    id: "MF12",
    statement: "A person is never responsible for someone else's violence.",
    answer: "FACT",
    explanation: "The person who chooses violence is responsible for it.",
  },
  {
    id: "MF13",
    statement:
      "Sharing someone's private photo without permission can cause serious harm.",
    answer: "FACT",
    explanation: "It can hurt safety, mental health and relationships.",
  },
  {
    id: "MF14",
    statement: "If there are no bruises, no abuse happened.",
    answer: "MYTH",
    explanation:
      "Emotional, economic and sexual abuse often leave no visible marks.",
  },
  {
    id: "MF15",
    statement: "Controlling someone's money can be a form of abuse.",
    answer: "FACT",
    explanation:
      "Economic control limits a person's choices and independence.",
  },
  {
    id: "MF16",
    statement: "Violence only comes from strangers.",
    answer: "MYTH",
    explanation:
      "Many people are harmed by someone they know, including a partner or relative.",
  },
  {
    id: "MF17",
    statement: "Speaking up safely when you see harassment can help.",
    answer: "FACT",
    explanation:
      "Small safe actions, like distracting or checking in later, can make a difference.",
  },
  {
    id: "MF18",
    statement: "Being married means a person cannot say no.",
    answer: "MYTH",
    explanation: "Consent is needed every time, in every relationship.",
  },
  {
    id: "MF19",
    statement: "Staying silent protects the family.",
    answer: "MYTH",
    explanation: "Silence can allow harm to continue.",
  },
  {
    id: "MF20",
    statement:
      "Educating boys and men about respect helps prevent violence.",
    answer: "FACT",
    explanation:
      "Respectful attitudes and active allies change what communities accept.",
  },
];

export const NORMS_PULSE_ITEMS: NormsPulseItem[] = [
  {
    id: "NP1",
    statement: "A husband is justified in hitting his wife if she burns the food.",
    isTrue: false,
    explanation: "Nothing a person does justifies violence.",
  },
  {
    id: "NP2",
    statement: "A husband is justified in hitting his wife if she argues with him.",
    isTrue: false,
    explanation: "Disagreement is normal. Violence is never the answer.",
  },
  {
    id: "NP3",
    statement:
      "A husband is justified in hitting his wife if she goes out without telling him.",
    isTrue: false,
    explanation: "Adults make their own choices. Control is not care.",
  },
  {
    id: "NP4",
    statement:
      "A husband is justified in hitting his wife if she neglects the children.",
    isTrue: false,
    explanation: "Concerns can be talked about without violence.",
  },
  {
    id: "NP5",
    statement:
      "A husband is justified in hitting his wife if she refuses to have sex.",
    isTrue: false,
    explanation: "Consent is always needed and can be withdrawn.",
  },
];

const CHALLENGE_SEED: {
  id: string;
  durationMinutes: number;
  baseCount: number;
  content: Localized<{
    title: string;
    description: string;
    dateLabel: string;
    actionSteps: string[];
  }>;
} = {
  id: "daily-bystander-check",
  durationMinutes: 3,
  baseCount: 142,
  content: {
    en: {
      title: "Practice one respectful check-in",
      description:
        "Take 3 minutes today to strengthen everyday safety in your circle without asking anyone to disclose personal experiences.",
      dateLabel: "Today's Challenge",
      actionSteps: [
        "Notice one space you share (a study chat, workplace, or transit ride) and commit to setting a respectful tone.",
        "If someone says \"no\" or asks to change the subject, model immediate respect without questioning them.",
        "Share one SafeHer micro-lesson link with a friend who cares about community safety.",
      ],
    },
    am: {
      title: "አንድ አክባሪ ማረጋገጫ ይለማመዱ",
      description:
        "ማንኛውንም ሰው የግል ገጠመኝ እንዲናገር ሳይጠይቁ በአካባቢዎ መከባበርን ለማጠናከር ዛሬ 3 ደቂቃ ይውሰዱ።",
      dateLabel: "የዛሬው ፈተና",
      actionSteps: [
        "በሚጋሩት አንድ ቦታ (የጥናት ቡድን፣ የሥራ ቦታ ወይም ትራንስፖርት) የመከባበር ድባብ ለመፍጠር ይወስኑ።",
        "አንድ ሰው \"አይ\" ሲል ወይም ርዕስ መቀየር ሲፈልግ ያለ ጥያቄ ወዲያውኑ ያክብሩ።",
        "የማህበረሰብ ደህንነት ለሚያሳስበው ጓደኛ አንድ የSafeHer አጭር ትምህርት ያጋሩ።",
      ],
    },
    om: {
      title: "Gaaffii nageenyaa kabaja qabu tokko shaakali",
      description:
        "Namni kamuu muuxannoo dhuunfaa akka qoodu osoo hin gaafatin naannoo keetti kabaja cimsuuf har'a daqiiqaa 3 fudhadhu.",
      dateLabel: "Qormaata Har'aa",
      actionSteps: [
        "Bakka waliin qooddatan tokko (garee qu'annaa, bakka hojii ykn geejjiba) filadhuu kabaja agarsiisi.",
        "Namni tokko \"lakki\" yoo jedhe ykn mataduree jijjiiruu yoo gaafate gaaffii malee yeruma sana kabaji.",
        "Barnoota gabaabaa SafeHer tokko hiriyaa nageenya hawaasaa jaallatuuf qoodi.",
      ],
    },
    ti: {
      title: "ሓደ ኣኽባሪ ምርግጋጽ ተለማመድ",
      description:
        "ንዝኾነ ሰብ ውልቃዊ ተመኩሮ ክዛረብ ከይሓተትካ ኣብ ከባቢኻ ምክብባር ንምጥንኻር ሎሚ 3 ደቒቕ ውሰድ።",
      dateLabel: "ናይ ሎሚ ብድሆ",
      actionSteps: [
        "ኣብ እትካፈሎ ሓደ ቦታ (ናይ መጽናዕቲ ጉጅለ፣ ስራሕ ቦታ ወይ መጓዓዝያ) ናይ ምክብባር ሃዋህው ክትፈጥር ወስን።",
        "ሓደ ሰብ \"ኣይፋልን\" ክብል ከሎ ወይ ኣርእስቲ ክቕይር ክሓትት ከሎ ብዘይ ሕቶ ብኡንብኡ ኣኽብር።",
        "ንድሕንነት ማሕበረሰብ ዝግደስ ዓርኪ ሓደ ሓጺር ትምህርቲ SafeHer ኣካፍል።",
      ],
    },
  },
};

export function getMockPaths(lang: Language): LearningPath[] {
  const pathOrder: TopicId[] = [
    "understand-gbv",
    "healthy-relationships",
    "challenge-norms",
    "support-someone",
    "respect-school-work-online",
  ];

  return pathOrder.map((topic) => {
    const meta = pick(PATH_METADATA[topic], lang);
    const lessons = ALL_LESSONS.filter((lesson) => lesson.topic === topic);
    return {
      id: `path-${topic}`,
      topic,
      topicLabel: meta.title,
      title: meta.title,
      description: meta.description,
      lessonCount: lessons.length,
      estimatedMinutes: lessons.reduce(
        (acc, item) => acc + (item.comingSoon ? 0 : item.durationMinutes),
        0
      ),
      lessons: lessons.map((item) => ({
        id: item.id,
        code: item.code,
        slug: item.slug,
        topic: item.topic,
        topicLabel: meta.title,
        title: item.title,
        summary: item.summary,
        durationMinutes: item.durationMinutes,
        contentWarning: item.contentWarning,
        comingSoon: item.comingSoon,
        comingSoonNote: item.comingSoonNote,
      })),
    };
  });
}

export function getMockLessonBySlug(slug: string, lang: Language): Lesson | null {
  const lesson = ALL_LESSONS.find((item) => item.slug === slug);
  if (!lesson) {
    return null;
  }
  const pathMeta = pick(PATH_METADATA[lesson.topic], lang);
  return {
    ...lesson,
    topicLabel: pathMeta.title,
  };
}

export function getMockScenarios(): Scenario[] {
  return ALL_SCENARIOS;
}

export function getMockScenarioById(id: string): Scenario | null {
  return (
    ALL_SCENARIOS.find(
      (item) => item.id.toLowerCase() === id.toLowerCase()
    ) ?? null
  );
}

export function getMockDailyChallenge(
  lang: Language,
  extraCompletions = 0,
  completedBySession = false
): Challenge {
  const localized = pick(CHALLENGE_SEED.content, lang);
  return {
    id: CHALLENGE_SEED.id,
    durationMinutes: CHALLENGE_SEED.durationMinutes,
    title: localized.title,
    description: localized.description,
    dateLabel: localized.dateLabel,
    actionSteps: localized.actionSteps,
    completionCount: CHALLENGE_SEED.baseCount + extraCompletions,
    completedBySession,
  };
}

export function getMockHomeData(
  lang: Language,
  options?: {
    lastLessonSlug?: string | null;
    extraChallengeCompletions?: number;
    challengeCompleted?: boolean;
    extraLessonsCompleted?: number;
  }
): HomeData {
  const paths = getMockPaths(lang);
  const allLessons = paths.flatMap((path) => path.lessons).filter((l) => !l.comingSoon);
  const featuredLesson =
    allLessons.find((lesson) => lesson.slug === options?.lastLessonSlug) ??
    allLessons[0];
  const featuredScenario = ALL_SCENARIOS[0];
  const dailyChallenge = getMockDailyChallenge(
    lang,
    options?.extraChallengeCompletions ?? 0,
    options?.challengeCompleted ?? false
  );

  return {
    featuredLesson,
    dailyChallenge,
    featuredScenario: {
      id: featuredScenario.id,
      code: featuredScenario.code,
      title: featuredScenario.title,
      summary: featuredScenario.summary,
      setting: featuredScenario.setting,
      durationMinutes: featuredScenario.durationMinutes,
      contentWarning: featuredScenario.contentWarning,
    },
    featuredVideo: {
      id: "video-everyday-allyship",
      durationMinutes: 2,
      captionsLabel: pick(
        {
          en: "EN / አማ / OM / ትግ captions",
          am: "EN / አማ / OM / ትግ የጽሑፍ ትርጉም",
          om: "EN / አማ / OM / ትግ barreeffama",
          ti: "EN / አማ / OM / ትግ ትርጉም ጽሑፍ",
        },
        lang
      ),
      title: pick(
        {
          en: "Everyday respect: small moments that build safe spaces",
          am: "የዕለት ተዕለት መከባበር፡ ደህንነቱ የተጠበቀ ቦታን የሚገነቡ ትናንሽ እርምጃዎች",
          om: "Kabaja guyyaa guyyaa: tarkaanfii xixiqqoo bakka nagaa ijaaran",
          ti: "መዓልታዊ ምክብባር፡ ውሑስ ቦታ ዝሃንጹ ንኣሽቱ ስጉምትታት",
        },
        lang
      ),
      summary: pick(
        {
          en: "A short, calm explainer on how everyday listening and boundary respect prevent harm before it grows.",
          am: "በየዕለቱ ማዳመጥ እና ድንበርን ማክበር ጉዳትን እንዴት አስቀድሞ እንደሚከላከል የሚያሳይ አጭር ቪዲዮ።",
          om: "Dhaggeeffannaafi daangaa kabajuun akkamitti miidhaa dursanii akka ittisan viidiyoo gabaabaa ibsu.",
          ti: "መዓልታዊ ምስማዕን ደረት ምኽባርን ብኸመይ ጉዳት ቀዲሙ ከም ዝከላኸል ዘርኢ ሓጺር ቪድዮ።",
        },
        lang
      ),
      keyTakeaway: pick(
        {
          en: "Notice early cues, honour clear boundaries right away, and offer calm support without escalating risk.",
          am: "የመጀመሪያ ምልክቶችን ያስተውሉ፣ ግልጽ ድንበሮችን ወዲያውኑ ያክብሩ፣ እና አደጋን ሳያባብሱ በእርጋታ ይደግፉ።",
          om: "Mallattoolee jalqabaa hubadhu, daangaa ifaa yeruma sana kabaji, tasgabbiinis deeggari.",
          ti: "ናይ መጀመርታ ምልክታት ኣስተውዕሉ፣ ንጹር ደረታት ብኡንብኡ ኣኽብሩ፣ ሓደጋ ከየጋደድኩም ብህድኣት ደግፉ።",
        },
        lang
      ),
    },
    impactSnapshot: {
      isDemoData: true,
      learnersReached: 480,
      lessonsCompleted: 915 + (options?.extraLessonsCompleted ?? 0),
      challengesCompleted: dailyChallenge.completionCount,
    },
  };
}

export function getMockAssistantReply(message: string, lang: Language): AssistantReply {
  const normalized = message.toLowerCase();
  const isBystanderQuery =
    normalized.includes("bystander") ||
    normalized.includes("support") ||
    normalized.includes("friend") ||
    normalized.includes("bus") ||
    normalized.includes("help");

  if (isBystanderQuery) {
    return {
      answer: pick(
        {
          en: "Safe bystander support uses the 4 Ds—Distract, Delegate, Delay, and Document only if it is safe. Listen without judging when a friend confides in you, keep what they share private, and let them decide what to do.",
          am: "ደህንነቱ የተጠበቀ የታዛቢ ድጋፍ ግጭትን ሳያባብሱ ጉዳትን መቀነስ ላይ ያተኩራል። ጓደኛዎ ሲያካፍልዎት ሳይወቅሱ ያዳምጡ እና ምርጫውን ያክብሩ።",
          om: "Deeggarsi nageenya qabu walitti bu'iinsa malee miidhaa hir'isuu irratti xiyyeeffata. Hiriyaan kee yoo sitti himate osoo hin qeeqin dhaggeeffadhu.",
          ti: "ውሑስ ናይ ተዓዛቢ ደገፍ ጎንጺ ከየጋደዱ ጉዳት ምንካይ የቐድም። ዓርክኻ ምስ ዘካፍለካ ብዘይ ወቐሳ ስማዕን ምርጫኡ ኣኽብርን።",
        },
        lang
      ),
      isFallback: false,
      sources: [
        {
          id: "L9",
          title: "SafeHer L8 & L9 Reviewed Guides",
          reviewedBy: "Safeguarding & Content Review Team",
        },
      ],
    };
  }

  return {
    answer: pick(
      {
        en: "SafeHer answers only from reviewed prevention and education material. For personal support, counselling, medical care, or legal guidance, please consult verified professionals listed in Find Support rather than relying on an automated tool.",
        am: "SafeHer መልስ የሚሰጠው ከተገመገሙ የመከላከልና የትምህርት ምንጮች ብቻ ነው። ለግል ድጋፍ፣ ምክር ወይም ሕክምና እባክዎ በድጋፍ ያግኙ ገጽ ውስጥ ያሉ የተረጋገጡ ባለሙያዎችን ያማክሩ።",
        om: "SafeHer madda barnootaafi ittisa mirkanaa'e qofarraa deebisa. Deeggarsa dhuunfaa, gorsa ykn yaalaaf ogeessota Deeggarsa Argadhu keessatti mirkanaa'an qunnamaa.",
        ti: "SafeHer ካብ ዝተመርመሩ ናይ ምክልኻልን ትምህርትን ምንጭታት ጥራይ ይምልስ። ንውልቃዊ ደገፍ፣ ምኽሪ ወይ ሕክምና ኣብ ደገፍ ርኸቡ ዝርከቡ ዝተረጋገጹ ክኢላታት ተወከሱ።",
      },
      lang
    ),
    isFallback: true,
    sources: [],
  };
}

export function getMockCommunityPrompts(lang: Language): CommunityPrompt[] {
  return [
    {
      id: "prompt-campus-safety",
      topic: pick(
        {
          en: "Campus & Learning Spaces",
          am: "የትምህርት ቦታዎች",
          om: "Iddoowwan Barnootaa",
          ti: "ቦታታት ትምህርቲ",
        },
        lang
      ),
      title: pick(
        {
          en: "Creating respectful study spaces",
          am: "አክባሪ የጥናት ቦታዎችን መፍጠር",
          om: "Bakka qu'annaa kabaja qabu uumuu",
          ti: "ኣኽባሪ ናይ መጽናዕቲ ቦታታት ምፍጣር",
        },
        lang
      ),
      promptText: pick(
        {
          en: "What respectful practices help make shared campus or workplace spaces safer for everyone?",
          am: "የጋራ የትምህርት ወይም የሥራ ቦታዎችን ለሁሉም ደህንነቱ የተጠበቀ ለማድረግ ምን አክባሪ ልምዶች ይረዳሉ?",
          om: "Iddoowwan barnootaa ykn hojii hundaaf nageenya qabeessa gochuuf gochaaleen kabajaa maal fa'a?",
          ti: "ናይ ሓባር ናይ ትምህርቲ ወይ ስራሕ ቦታታት ንኹሉ ውሑስ ንምግባር እንታይ ኣኽባሪ ልምድታት ይሕግዙ?",
        },
        lang
      ),
      approvedPostCount: 4,
    },
  ];
}

export function getMockAdminOverview(): AdminOverview {
  return {
    isDemoData: true,
    metrics: {
      lessonsCompleted: 915,
      scenariosCompleted: 612,
      dailyChallengesCompleted: CHALLENGE_SEED.baseCount,
      pendingCommunityPosts: 3,
      activePartnerInquiries: 5,
    },
    languageBreakdown: [
      { language: "en", label: "English", sharePercent: 40 },
      { language: "am", label: "አማርኛ", sharePercent: 28 },
      { language: "om", label: "Afaan Oromo", sharePercent: 18 },
      { language: "ti", label: "ትግርኛ", sharePercent: 14 },
    ],
    partnerPipeline: [
      { stage: "Universities", count: 2 },
      { stage: "NGOs", count: 2 },
      { stage: "Schools & Employers", count: 1 },
    ],
  };
}
