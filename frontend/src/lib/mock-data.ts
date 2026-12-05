import type {
  AdminOverview,
  AssistantReply,
  Challenge,
  CommunityPrompt,
  HomeData,
  Language,
  LearningPath,
  Lesson,
  Scenario,
  TopicId,
} from "@/lib/types";

type Localized<T> = Record<Language, T>;

function pick<T>(map: Localized<T>, lang: Language): T {
  return map[lang] ?? map.en;
}

interface LocalizedLessonSeed {
  id: string;
  slug: string;
  pathId: string;
  topic: TopicId;
  durationMinutes: number;
  nextLessonSlug?: string;
  content: Localized<{
    topicLabel: string;
    title: string;
    summary: string;
    concept: string;
    example: string;
    questionPrompt: string;
    options: Array<{
      id: string;
      text: string;
      isRecommended: boolean;
      feedback: string;
    }>;
  }>;
}

const LESSON_SEEDS: LocalizedLessonSeed[] = [
  {
    id: "lesson-boundaries-1",
    slug: "recognising-everyday-boundaries",
    pathId: "path-boundaries",
    topic: "boundaries",
    durationMinutes: 3,
    nextLessonSlug: "healthy-relationships-consent",
    content: {
      en: {
        topicLabel: "Boundaries & Respect",
        title: "Recognising everyday boundaries and respect",
        summary:
          "Understand personal boundaries, respectful listening, and early signs of boundary-crossing in daily life.",
        concept:
          "Respectful communities begin when everyone's personal space, privacy, and right to say \"no\" are honoured without pressure or ridicule. Ignoring small boundaries—like mocking someone's refusal or insisting after a clear \"no\"—normalises harm over time.",
        example:
          "During a university group project, Selam asks a classmate not to share her phone number in a wider chat. A respectful teammate immediately agrees and reminds the group to message only inside the shared study channel.",
        questionPrompt:
          "What is the most supportive response when someone states a clear personal boundary?",
        options: [
          {
            id: "a",
            text: "Accept it calmly without teasing, arguing, or asking them to justify it.",
            isRecommended: true,
            feedback:
              "Exactly right. Honouring a boundary right away builds safety and trust without putting pressure on the other person.",
          },
          {
            id: "b",
            text: "Insist that they are overreacting because everyone else is comfortable.",
            isRecommended: false,
            feedback:
              "Dismissing someone's boundary pressures them to give in. Each person decides what feels safe and respectful for them.",
          },
          {
            id: "c",
            text: "Keep asking repeatedly until they change their mind.",
            isRecommended: false,
            feedback:
              "Repeated pressure turns a simple request into coercion. A clear \"no\" should be respected the first time.",
          },
        ],
      },
      am: {
        topicLabel: "ድንበር እና መከባበር",
        title: "የዕለት ተዕለት ድንበሮችን እና መከባበርን መለየት",
        summary: "የግል ድንበሮችን፣ በአክብሮት ማዳመጥን እና የመጀመሪያ የድንበር መጣስ ምልክቶችን ይረዱ።",
        concept:
          "መከባበር የሚጀምረው የሁሉም ሰው የግል ቦታ፣ ግላዊነት እና \"አይ\" የማለት መብት ያለ ጫና እና ያለ ፌዝ ሲከበር ነው። ትናንሽ ድንበሮችን ችላ ማለት በጊዜ ሂደት ጉዳትን የተለመደ ያደርገዋል።",
        example:
          "በዩኒቨርሲቲ የቡድን ሥራ ወቅት ሰላም ስልክ ቁጥሯ በሌላ ቡድን ውስጥ እንዳይጋራ ትጠይቃለች። አክባሪ የቡድን አባል ወዲያውኑ ይስማማል እና ሁሉም በጋራ የጥናት መድረኩ ብቻ እንዲገናኙ ያስታውሳል።",
        questionPrompt: "አንድ ሰው ግልጽ የሆነ የግል ድንበር ሲያስቀምጥ በጣም ደጋፊው ምላሽ የቱ ነው?",
        options: [
          {
            id: "a",
            text: "ያለ ፌዝ፣ ያለ ክርክር እና ማብራሪያ ሳይጠይቁ በእርጋታ መቀበል።",
            isRecommended: true,
            feedback: "ትክክል ነው። ድንበርን ወዲያውኑ ማክበር ያለ ጫና ደህንነትንና መተማመንን ይገነባል።",
          },
          {
            id: "b",
            text: "ሌሎች ስለተስማሙ ብቻ እያጋነነች ነው ብሎ ማቃለል።",
            isRecommended: false,
            feedback: "ድንበርን ማቃለል ጫና ይፈጥራል። ለእያንዳንዱ ሰው ደህንነቱ የተጠበቀውን የሚወስነው ራሱ ነው።",
          },
          {
            id: "c",
            text: "ሐሳቡን እስኪቀይር ድረስ በተደጋጋሚ መጠየቅ።",
            isRecommended: false,
            feedback: "ተደጋጋሚ ጫና አክብሮት አይደለም። ግልጽ \"አይ\" በመጀመሪያው ጊዜ መከበር አለበት።",
          },
        ],
      },
      om: {
        topicLabel: "Daangaafi Kabaja",
        title: "Daangaa guyyaa guyyaafi kabaja adda baasuu",
        summary:
          "Daangaa dhuunfaa, dhaggeeffannaa kabaja qabuufi mallattoolee jalqabaa daangaa cabsuu hubadhu.",
        concept:
          "Hawaasni wal kabaju kan uumamu yeroo bakki dhuunfaa, iccitiifi mirgi \"lakki\" jechuu nama hundaa dhiibbaafi qoosaarraa bilisa ta'ee kabajamuudha.",
        example:
          "Yeroo hojii garee yuunivarsiitii keessatti Salaamiin lakkoofsi bilbila ishee garee biraatti akka hin qoodamne gaafatti. Miseensi kabaja qabu yeruma sana tole jedhee gareen karaa barnootaa qofaan akka wal qunnamu yaadachiisa.",
        questionPrompt:
          "Namni tokko daangaa dhuunfaa ifaa yeroo kaa'u deebiin deeggarsaa isa gaariin kami?",
        options: [
          {
            id: "a",
            text: "Qoosaa ykn falmii malee tasgabbiin fudhachuu.",
            isRecommended: true,
            feedback:
              "Sirriidha. Daangaa yeruma sana kabajuun dhiibbaa malee nageenyaafi amanamummaa ijaara.",
          },
          {
            id: "b",
            text: "Namni biraa waan hin mormineef akka isheen garmalee yaadde dubbachuu.",
            isRecommended: false,
            feedback:
              "Daangaa namaa salphisuun dhiibbaa uuma. Wanti nageenya namaaf kennu dhuunfaan murtaa'a.",
          },
          {
            id: "c",
            text: "Hanga yaada jijjiiranitti irra deddeebi'anii gaafachuu.",
            isRecommended: false,
            feedback:
              "Dhiibbaan irra deddeebi'amu kabaja miti. \"Lakki\" ifaan yeroo jalqabaatti kabajamuu qaba.",
          },
        ],
      },
      ti: {
        topicLabel: "ደረትን ምክብባርን",
        title: "መዓልታዊ ደረታትን ምክብባርን ምልላይ",
        summary: "ውልቃዊ ደረታት፣ ብኣኽብሮት ምስማዕን ናይ መጀመርታ ምልክታት ምጥሓስ ደረትን ተረድኡ።",
        concept:
          "ምክብባር ዝጅምር ናይ ነፍሲ ወከፍ ሰብ ውልቃዊ ቦታ፣ ብሕትውናን \"ኣይፋልን\" ናይ ምባል መሰልን ብዘይ ጸቕጥን ላግጽን ክኽበር ከሎ እዩ። ንኣሽቱ ደረታት ምንዓቕ ብግዜ ጉዳት ልሙድ ይገብሮ።",
        example:
          "ኣብ ናይ ዩኒቨርሲቲ ጉጅለ ስራሕ ሰላም ቁጽሪ ስልካ ኣብ ካልእ ጉጅለ ከይካፈል ትሓትት። ኣኽባሪ ኣባል ጉጅለ ብኡንብኡ ተሰማሚዑ ኩሎም ኣብቲ ናይ መጽናዕቲ መድረኽ ጥራይ ክራኸቡ የዘኻኽር።",
        questionPrompt: "ሓደ ሰብ ንጹር ውልቃዊ ደረት ከቐምጥ ከሎ እቲ ዝበለጸ ደጋፊ ምላሽ ኣየናይ እዩ?",
        options: [
          {
            id: "a",
            text: "ብዘይ ላግጺ፣ ብዘይ ክርክርን መብርሂ ከይሓተትካን ብህድኣት ምቕባል።",
            isRecommended: true,
            feedback: "ቅኑዕ እዩ። ደረት ብኡንብኡ ምኽባር ብዘይ ጸቕጢ ድሕንነትን እምነትን ይሃንጽ።",
          },
          {
            id: "b",
            text: "ካልኦት ስለ ዝተሰማምዑ ጥራይ ተጋንን ኣላ ኢልካ ምንኣስ።",
            isRecommended: false,
            feedback: "ደረት ምንኣስ ጸቕጢ ይፈጥር። ነፍሲ ወከፍ ሰብ እንታይ ከም ዘሐግዞ ባዕሉ ይውስን።",
          },
          {
            id: "c",
            text: "ሓሳቡ ክሳብ ዝቕይር ብተደጋጋሚ ምሕታት።",
            isRecommended: false,
            feedback: "ተደጋጋሚ ጸቕጢ ኣኽብሮት ኣይኮነን። ንጹር \"ኣይፋልን\" ኣብ መጀመርታ ክኽበር ኣለዎ።",
          },
        ],
      },
    },
  },
  {
    id: "lesson-relationships-1",
    slug: "healthy-relationships-consent",
    pathId: "path-relationships",
    topic: "relationships",
    durationMinutes: 3,
    nextLessonSlug: "safe-bystander-support",
    content: {
      en: {
        topicLabel: "Healthy Relationships",
        title: "Mutual respect and free choice in relationships",
        summary:
          "Explore what equal, pressure-free communication looks like among peers, friends, and partners.",
        concept:
          "Healthy relationships rely on equality, honest communication, and freely given agreement. Silence, fear, guilt-tripping, or financial and social pressure never equal genuine consent.",
        example:
          "Dawit checks with his friend whether she still wants to attend a community evening event, making it easy for her to say she prefers to head home early.",
        questionPrompt:
          "Which statement best describes freely given agreement in a relationship?",
        options: [
          {
            id: "a",
            text: "Both people feel safe to say yes or no at any time without fear of anger or punishment.",
            isRecommended: true,
            feedback:
              "Yes. True agreement is voluntary, ongoing, and free from intimidation or guilt.",
          },
          {
            id: "b",
            text: "If someone agreed once before, they do not need to be asked again.",
            isRecommended: false,
            feedback:
              "Agreeing once does not remove a person's right to change their mind later.",
          },
          {
            id: "c",
            text: "Staying quiet out of discomfort counts as agreement.",
            isRecommended: false,
            feedback:
              "Silence is not consent. Checking in openly ensures everyone feels comfortable and respected.",
          },
        ],
      },
      am: {
        topicLabel: "ጤናማ ግንኙነት",
        title: "በግንኙነት ውስጥ መከባበር እና ነጻ ምርጫ",
        summary: "በጓደኞች እና በጥንዶች መካከል ያለ ጫና የሚደረግ እኩል መግባባት ምን እንደሚመስል ይመልከቱ።",
        concept:
          "ጤናማ ግንኙነት በእኩልነት፣ በግልጽ ውይይት እና በነጻ ፈቃድ ላይ ይመሰረታል። ዝምታ፣ ፍርሃት ወይም የጥፋተኝነት ስሜት መፍጠር እውነተኛ ፈቃድ አይደለም።",
        example:
          "ዳዊት ጓደኛው ወደ ምሽቱ የማህበረሰብ ዝግጅት መሄድ እንደምትፈልግ በግልጽ ይጠይቃል፤ በጊዜ ወደ ቤት መመለስ ከፈለገችም በነጻነት እንድትናገር ያበረታታል።",
        questionPrompt: "በግንኙነት ውስጥ ነጻ ፈቃድን በተሻለ ሁኔታ የሚገልጸው የቱ ነው?",
        options: [
          {
            id: "a",
            text: "ሁለቱም ሰዎች ቁጣን ወይም ቅጣትን ሳይፈሩ በማንኛውም ጊዜ አዎ ወይም አይ ለማለት ደህንነት ሲሰማቸው።",
            isRecommended: true,
            feedback: "ትክክል። እውነተኛ ፈቃድ በፍላጎት ላይ የተመሰረተ እና ከማስፈራራት የጸዳ ነው።",
          },
          {
            id: "b",
            text: "አንድ ጊዜ ከተስማሙ በኋላ ዳግም መጠየቅ አያስፈልግም።",
            isRecommended: false,
            feedback: "አንድ ጊዜ መስማማት ሐሳብን የመቀየር መብትን አያጠፋም።",
          },
          {
            id: "c",
            text: "ከምቾት ማጣት የተነሳ ዝም ማለት እንደ ስምምነት ይቆጠራል።",
            isRecommended: false,
            feedback: "ዝምታ ስምምነት አይደለም። በግልጽ መጠየቅ መከባበርን ያረጋግጣል።",
          },
        ],
      },
      om: {
        topicLabel: "Walitti Dhufeenya Fayyaa",
        title: "Kabaja waloo fi filannoo bilisaa walitti dhufeenya keessatti",
        summary:
          "Walitti dhufeenya hiriyootaa fi jaalalleewwanii keessatti haasaa walqixaa fi dhiibbaa malee ilaali.",
        concept:
          "Walitti dhufeenyi fayyaan walqixxummaa, marii ifaafi hayyama bilisaan kennamu irratti hundaa'a. Callisuun ykn sodaan hayyama dhugaa miti.",
        example:
          "Daawit hiriyaan isaa sagantaa hawaasaa galgalaa irratti hirmaachuu barbaaduu ishee gaafatee, yoo dafnee galuu feetes bilisaan akka dubbattu haala mijeessa.",
        questionPrompt:
          "Walitti dhufeenya keessatti hayyama bilisaa sirriitti kan ibsu kami?",
        options: [
          {
            id: "a",
            text: "Namoonni lamaan sodaafi adabbii malee yeroo kamittuu eeyyee ykn lakki jechuuf nageenyi itti dhagahamuu.",
            isRecommended: true,
            feedback:
              "Sirriidha. Hayyamni dhugaan fedhii irratti kan hundaa'eefi sodaarraa bilisa.",
          },
          {
            id: "b",
            text: "Yeroo tokko yoo walii galan lammata gaafachuun hin barbaachisu.",
            isRecommended: false,
            feedback: "Yeroo tokko eeyyamuun mirga booda yaada jijjiiruu hin haqu.",
          },
          {
            id: "c",
            text: "Sodaadhaan callisuun akka walii galteetti lakkaa'ama.",
            isRecommended: false,
            feedback:
              "Callisuun hayyama miti. Ifaan wal gaafachuun kabaja mirkaneessa.",
          },
        ],
      },
      ti: {
        topicLabel: "ጥዑይ ርክብ",
        title: "ኣብ ርክብ ምክብባርን ነጻ ምርጫን",
        summary: "ኣብ መንጎ መሓዙትን ጽምድታትን ብዘይ ጸቕጢ ዝግበር ማዕረ ዘተ እንታይ ከም ዝመስል ርኣዩ።",
        concept:
          "ጥዑይ ርክብ ኣብ ማዕርነት፣ ግልጺ ዘተን ብነጻ ዝወሃብ ፍቓድን ይምስረት። ስቕታ፣ ፍርሂ ወይ ስምዒት ገበን ምፍጣር ሓቀኛ ፍቓድ ኣይኮነን።",
        example:
          "ዳዊት ንዓርኩ ናብቲ ምሸታዊ ናይ ማሕበረሰብ መደብ ክትከይድ ትደሊ እንተኾይና ብግልጺ ይሓትት፤ ቀልጢፋ ናብ ገዛ ክትምለስ እንተደልያ እውን ብነጻነት ክትዛረብ የበረታትዕ።",
        questionPrompt: "ኣብ ርክብ ነጻ ፍቓድ ብዝበለጸ ዝገልጽ ኣየናይ እዩ?",
        options: [
          {
            id: "a",
            text: "ክልቲኦም ሰባት ቁጥዓ ወይ መቕጻዕቲ ከይፈርሑ ኣብ ዝኾነ ግዜ እወ ወይ ኣይፋልን ንምባል ድሕንነት ክስምዖም ከሎ።",
            isRecommended: true,
            feedback: "ቅኑዕ። ሓቀኛ ፍቓድ ኣብ ድሌት ዝተመስረተን ካብ ምፍርራሕ ነጻን እዩ።",
          },
          {
            id: "b",
            text: "ሓንሳብ ምስ ተሰማምዑ ዳግም ምሕታት ኣየድልን።",
            isRecommended: false,
            feedback: "ሓንሳብ ምስምማዕ ድሒርካ ሓሳብ ናይ ምቕያር መሰል ኣየጥፍእን።",
          },
          {
            id: "c",
            text: "ካብ ምቾት ምስኣን ስቕ ምባል ከም ስምምዕ ይቑጸር።",
            isRecommended: false,
            feedback: "ስቕታ ፍቓድ ኣይኮነን። ብግልጺ ምሕታት ምክብባር የረጋግጽ።",
          },
        ],
      },
    },
  },
  {
    id: "lesson-bystander-1",
    slug: "safe-bystander-support",
    pathId: "path-bystander",
    topic: "bystander",
    durationMinutes: 2,
    nextLessonSlug: "digital-respect-safety",
    content: {
      en: {
        topicLabel: "Safe Bystander Action",
        title: "Safe bystander support without escalating harm",
        summary:
          "Learn practical steps—distract, check in, or seek help—that centre safety.",
        concept:
          "Bystanders can interrupt harassment safely without confronting someone aggressively. Using calm distraction (asking for directions or starting an unrelated conversation) or quietly checking in with the person targeted helps reduce risk while keeping everyone safer.",
        example:
          "On a crowded minibus, Hanna notices a passenger looking uncomfortable because someone keeps leaning into her seat. Hanna gently asks the passenger if she would like to switch seats near the window.",
        questionPrompt:
          "Why is offering a calm distraction or seat switch often effective in public spaces?",
        options: [
          {
            id: "a",
            text: "It breaks the situation quietly and gives the person a safe exit without starting a physical confrontation.",
            isRecommended: true,
            feedback:
              "Well spotted. Low-conflict actions prioritise the person's safety and avoid escalating danger.",
          },
          {
            id: "b",
            text: "It forces everyone on the bus to argue publicly.",
            isRecommended: false,
            feedback:
              "Public arguments can heighten tension and risk. Calm, practical support keeps focus on safety.",
          },
          {
            id: "c",
            text: "It asks the person experiencing harassment to explain what happened to strangers.",
            isRecommended: false,
            feedback:
              "Never pressure anyone to share personal details or justify their discomfort.",
          },
        ],
      },
      am: {
        topicLabel: "ደህንነቱ የተጠበቀ ድጋፍ",
        title: "ጉዳትን ሳያባብሱ ደህንነቱ የተጠበቀ የታዛቢ ድጋፍ",
        summary: "ደህንነትን የሚያስቀድሙ ተግባራዊ እርምጃዎችን—ትኩረት ማስቀየር፣ መጠየቅ ወይም እርዳታ መጥራት—ይማሩ።",
        concept:
          "ታዛቢዎች በኃይል ሳይጋጩ ትንኮሳን በሰላም ማቋረጥ ይችላሉ። ትኩረትን በእርጋታ ማስቀየር ወይም የተጨነቀውን ሰው በጸጥታ መደገፍ አደጋን ይቀንሳል።",
        example:
          "በተጨናነቀ ሚኒባስ ውስጥ ሃና አንድ ተሳፋሪ ምቾት እንዳጣች ታያለች። ሃና በእርጋታ ወደ መስኮቱ አጠገብ ቦታ መቀያየር ትፈልግ እንደሆነ ትጠይቃታለች።",
        questionPrompt: "በሕዝብ ቦታዎች ላይ በእርጋታ ትኩረት ማስቀየር ወይም ቦታ መቀያየር ለምን ውጤታማ ይሆናል?",
        options: [
          {
            id: "a",
            text: "አካላዊ ግጭት ሳይፈጥር ሁኔታውን በጸጥታ ያቋርጣል እና ደህንነቱ የተጠበቀ መውጫ ይሰጣል።",
            isRecommended: true,
            feedback: "ትክክል ነው። አነስተኛ ግጭት ያላቸው እርምጃዎች ደህንነትን ያስቀድማሉ።",
          },
          {
            id: "b",
            text: "በአውቶቡሱ ውስጥ ያሉትን ሰዎች ሁሉ በግልጽ እንዲጨቃጨቁ ያደርጋል።",
            isRecommended: false,
            feedback: "ግጭት አደጋን ሊጨምር ይችላል። እርጋታ የተሞላበት ድጋፍ የተሻለ ነው።",
          },
          {
            id: "c",
            text: "ተሳፋሪዋ የግል ዝርዝር ለማታውቃቸው ሰዎች እንድታስረዳ ይጠይቃል።",
            isRecommended: false,
            feedback: "ማንኛውንም ሰው የግል ጉዳይ እንዲናገር ጫና ማድረግ የለብንም።",
          },
        ],
      },
      om: {
        topicLabel: "Deeggarsa Nageenya Qabu",
        title: "Miidhaa osoo hin hammeessin deeggarsa nageenyaa kennuu",
        summary:
          "Tarkaanfiiwwan qabatamoo nageenya dursan—yaada jijjiiruu, haala gaafachuu ykn gargaarsa waamuu—baradhu.",
        concept:
          "Namoonni naannoo jiran walitti bu'iinsa malee miidhaa dhaabsisuu danda'u. Tasgabbiin haasaa biraa jalqabuun ykn nama sanatti siqanii gargaaruun balaa hir'isa.",
        example:
          "Minibaasii keessatti Hannaan imaltuun tokko akka hin mijanne argitee, bakka foddaa biraa akka wal jijjiiran tasgabbiin gaafatti.",
        questionPrompt:
          "Bakka uummataatti tasgabbiin yaada jijjiiruun ykn bakka wal jijjiiruun maaliif bu'a qabeessa ta'a?",
        options: [
          {
            id: "a",
            text: "Walitti bu'iinsa malee haala sana addaan kutee karaa nageenyaa kenna.",
            isRecommended: true,
            feedback:
              "Sirriidha. Tarkaanfiin walitti bu'iinsa hir'isu nageenya namaa dursa kenna.",
          },
          {
            id: "b",
            text: "Namoota hunda akka waliin falman dirqisiisa.",
            isRecommended: false,
            feedback:
              "Falmiin balaa dabaluu danda'a. Deeggarsi tasgabbaa'aan nageenya irratti xiyyeeffata.",
          },
          {
            id: "c",
            text: "Namni sun waan mudate namoota hin beekneef akka ibsu gaafata.",
            isRecommended: false,
            feedback: "Namni kamiyyuu iccitii dhuunfaa akka dubbatu dhiibamuu hin qabu.",
          },
        ],
      },
      ti: {
        topicLabel: "ውሑስ ናይ ተዓዛቢ ሓገዝ",
        title: "ጉዳት ከየጋደዱ ውሑስ ናይ ተዓዛቢ ደገፍ",
        summary: "ድሕንነት ዘቐድሙ ግብራዊ ስጉምትታት—ኣቓልቦ ምቕያር፣ ምሕታት ወይ ሓገዝ ምጽዋዕ—ተምሃሩ።",
        concept:
          "ተዓዘብቲ ብሓይሊ ከይተጋጨዉ ምሽጋር ብሰላም ከቋርጹ ይኽእሉ። ብህድኣት ኣቓልቦ ምቕያር ወይ ነቲ ዝተጨነቐ ሰብ ብጸጥታ ምድጋፍ ሓደጋ ይንኪ።",
        example:
          "ኣብ ዝተጨናነቐ ሚኒባስ ሃና ሓንቲ ተሳፋሪት ምቾት ከም ዝሰኣነት ትርኢ። ሃና ብህድኣት ናብ ጥቓ መስኮት ቦታ ክቀያየራ ትደሊ እንተኾይና ትሓታ።",
        questionPrompt: "ኣብ ህዝባዊ ቦታታት ብህድኣት ኣቓልቦ ምቕያር ወይ ቦታ ምቅይያር ስለምንታይ ውጽኢታዊ ይኸውን?",
        options: [
          {
            id: "a",
            text: "ኣካላዊ ጎንጺ ከይፈጠረ ነቲ ኩነት ብጸጥታ የቋርጾን ውሑስ መውጽኢ ይህብን።",
            isRecommended: true,
            feedback: "ቅኑዕ እዩ። ዝተሓተ ጎንጺ ዘለዎም ስጉምትታት ድሕንነት የቐድሙ።",
          },
          {
            id: "b",
            text: "ኣብታ ኣውቶቡስ ዘለዉ ሰባት ብግልጺ ከም ዝበኣሱ ይገብር።",
            isRecommended: false,
            feedback: "ባእሲ ሓደጋ ክውስኽ ይኽእል። ዝተረጋግአ ደገፍ ይሓይሽ።",
          },
          {
            id: "c",
            text: "እታ ተሳፋሪት ውልቃዊ ዝርዝር ንዘይትፈልጦም ሰባት ክትገልጽ ይሓትት።",
            isRecommended: false,
            feedback: "ንዝኾነ ሰብ ውልቃዊ ጉዳይ ክዛረብ ጸቕጢ ክንገብር የብልናን።",
          },
        ],
      },
    },
  },
  {
    id: "lesson-digital-1",
    slug: "digital-respect-safety",
    pathId: "path-digital",
    topic: "digital",
    durationMinutes: 2,
    content: {
      en: {
        topicLabel: "Digital Safety",
        title: "Digital respect and stopping image-based harm",
        summary:
          "Recognise why forwarding private photos or rumours online causes real harm and how to stop the chain.",
        concept:
          "Digital harassment—such as sharing someone's photos without permission, spreading rumours in group chats, or mocking someone online—causes lasting real-world harm. Refusing to forward content and speaking up against sharing protects others' dignity.",
        example:
          "When someone drops an edited screenshot mocking a classmate in a Telegram group, Abel does not forward it and reminds the group that sharing personal images without consent is not acceptable.",
        questionPrompt:
          "What should you do if someone forwards a private or edited photo of another person in a group chat?",
        options: [
          {
            id: "a",
            text: "Do not forward or react with laughter; delete it, discourage sharing, and report it to group moderators.",
            isRecommended: true,
            feedback:
              "Great choice. Stopping the spread immediately protects the person's dignity and discourages online abuse.",
          },
          {
            id: "b",
            text: "Forward it to one close friend to ask if it is real.",
            isRecommended: false,
            feedback:
              "Even forwarding to one person spreads the harm further.",
          },
          {
            id: "c",
            text: "Comment on the photo so everyone knows you saw it.",
            isRecommended: false,
            feedback:
              "Engaging keeps the post active and increases visibility.",
          },
        ],
      },
      am: {
        topicLabel: "የዲጂታል ደህንነት",
        title: "የዲጂታል መከባበር እና የመስመር ላይ ጉዳትን ማስቆም",
        summary: "ያለ ፈቃድ የግል ፎቶዎችን ወይም ወሬዎችን ማጋራት የሚያስከትለውን ጉዳት እና እንዴት ማቆም እንደሚቻል ይወቁ።",
        concept:
          "ያለ ፈቃድ የሌላውን ፎቶ ማጋራት ወይም በመስመር ላይ ማንቋሸሽ እውነተኛ ጉዳት ያደርሳል። አለማስተላለፍ እና ማጋራትን መቃወም የሌሎችን ክብር ይጠብቃል።",
        example:
          "በቴሌግራም ቡድን ውስጥ አንድ ሰው የክፍል ጓደኛን የሚያንቋሽሽ ፎቶ ሲልክ አቤል ፎቶውን አያስተላልፍም፤ ያለ ፈቃድ መላክ ተቀባይነት እንደሌለውም ያስታውሳል።",
        questionPrompt: "በቡድን መልእክት ውስጥ ያለ ፈቃድ የተላከ የሌላ ሰው ፎቶ ቢመጣ ምን ማድረግ ይገባል?",
        options: [
          {
            id: "a",
            text: "አለማስተላለፍ፣ አለመሳቅ፣ መሰረዝ እና ለቡድኑ አስተዳዳሪዎች ሪፖርት ማድረግ።",
            isRecommended: true,
            feedback: "ጥሩ ምርጫ። ስርጭቱን ወዲያውኑ ማስቆም የሰውን ክብር ይጠብቃል።",
          },
          {
            id: "b",
            text: "እውነት መሆኑን ለመጠየቅ ለአንድ የቅርብ ጓደኛ ብቻ መላክ።",
            isRecommended: false,
            feedback: "ለአንድ ሰው እንኳን መላክ ጉዳቱን ያባብሳል።",
          },
          {
            id: "c",
            text: "እንዳዩት ለማሳየት አስተያየት መጻፍ።",
            isRecommended: false,
            feedback: "አስተያየት መጻፍ ልጥፉ እንዲቆይ እና ብዙ ሰው እንዲያየው ያደርጋል።",
          },
        ],
      },
      om: {
        topicLabel: "Nageenya Dijitaalaa",
        title: "Kabaja dijitaalaafi miidhaa toora interneetii dhaabsisuu",
        summary:
          "Suuraalee dhuunfaa ykn oduu sobaa hayyama malee qooduun miidhaa akkamii akka fiduufi akkamitti akka dhaabnu baradhu.",
        concept:
          "Suuraa namaa hayyama malee qooduun ykn toora interneetiirratti nama xiqqeessuun miidhaa dhugaa fida. Dabarsuu diduuniifi mormuun kabaja namootaa eega.",
        example:
          "Garee Telegram keessatti namni tokko suuraa barataa qeequ yoo erge, Abeel hin dabarsu; hayyama malee qooduun sirrii akka hin taanes yaadachiisa.",
        questionPrompt:
          "Garee chat keessatti suuraan dhuunfaa nama biraa hayyama malee yoo ergame maal gochuu qabda?",
        options: [
          {
            id: "a",
            text: "Hin dabarsin, itti hin kofalin; haqii bulchitoota gareetti beeksisi.",
            isRecommended: true,
            feedback:
              "Filannoo gaarii. Tamsa'ina yeruma sana dhaabsisuun kabaja namaa eega.",
          },
          {
            id: "b",
            text: "Dhugaa ta'uu isaa gaafachuuf hiriyaa tokkoof qofa erguu.",
            isRecommended: false,
            feedback: "Nama tokkoof illee erguun miidhaa itti fufsiisa.",
          },
          {
            id: "c",
            text: "Akka argite agarsiisuuf yaada jalatti barreessuu.",
            isRecommended: false,
            feedback: "Yaada kennuun maxxansi sun akka mul'atu taasisa.",
          },
        ],
      },
      ti: {
        topicLabel: "ዲጂታላዊ ድሕንነት",
        title: "ዲጂታላዊ ምክብባርን ናይ መስመር ጉዳት ምቁራጽን",
        summary: "ብዘይ ፍቓድ ውልቃዊ ስእልታት ወይ ወረታት ምክፋል ዘስዕቦ ጉዳትን ብኸመይ ደው ከም ዝብልን ፍለጡ።",
        concept:
          "ብዘይ ፍቓድ ናይ ካልእ ሰብ ስእሊ ምክፋል ወይ ኣብ መስመር ምንኣስ ሓቀኛ ጉዳት የስዕብ። ዘይምምሕልላፍን ምክፋል ምቅዋምን ክብሪ ካልኦት ይሕሉ።",
        example:
          "ኣብ ጉጅለ ቴሌግራም ሓደ ሰብ ንመማህርቲ ዘላግጽ ስእሊ ምስ ሰደደ፣ ኣቤል ነቲ ስእሊ ኣየመሓላልፍን፤ ብዘይ ፍቓድ ምልኣኽ ቅቡል ከም ዘይኮነ እውን የዘኻኽር።",
        questionPrompt: "ኣብ ጉጅለ መልእኽቲ ብዘይ ፍቓድ ዝተላእከ ናይ ካልእ ሰብ ስእሊ እንተመጸ እንታይ ክትገብር ኣለካ?",
        options: [
          {
            id: "a",
            text: "ዘይምምሕልላፍ፣ ዘይምስሓቕ፣ ምድምሳስን ንኣመሓደርቲ እታ ጉጅለ ምሕባርን።",
            isRecommended: true,
            feedback: "ጽቡቕ ምርጫ። ምዝርጋሕ ብኡንብኡ ምቁራጽ ክብሪ ሰብ ይሕሉ።",
          },
          {
            id: "b",
            text: "ሓቂ ምዃኑ ንምሕታት ንሓደ ቀረባ ዓርኪ ጥራይ ምልኣኽ።",
            isRecommended: false,
            feedback: "ንሓደ ሰብ እኳ ምልኣኽ ነቲ ጉዳት ይቕጽሎ።",
          },
          {
            id: "c",
            text: "ከም ዝረኣኻዮ ንምርኣይ ርእይቶ ምጽሓፍ።",
            isRecommended: false,
            feedback: "ርእይቶ ምጽሓፍ እቲ ልጥፍ ክጸንሕን ብዙሓት ክርእይዎን ይገብር።",
          },
        ],
      },
    },
  },
];

interface LocalizedScenarioSeed {
  id: string;
  durationMinutes: number;
  content: Localized<{
    title: string;
    summary: string;
    setting: string;
    contentWarning?: string;
    context: string;
    prompt: string;
    choices: Array<{
      id: string;
      label: string;
      isSafeChoice: boolean;
      feedback: string;
      preventionTip: string;
    }>;
  }>;
}

const SCENARIO_SEEDS: LocalizedScenarioSeed[] = [
  {
    id: "campus-study-group",
    durationMinutes: 3,
    content: {
      en: {
        title: "Welcoming and safe study spaces",
        summary:
          "Practice supporting a classmate when repeated unwelcome remarks make a study group uncomfortable.",
        setting: "University library",
        contentWarning:
          "Mentions repeated unwelcome verbal remarks in a fictional campus study group. You may skip this scenario at any time.",
        context:
          "You notice that during your weekly study group, one student keeps making personal remarks about Rahel's appearance even after she looks away and asks to stick to the assignment.",
        prompt: "What would you do in this moment?",
        choices: [
          {
            id: "c1",
            label:
              "Redirect the group calmly back to the assignment and check in privately with Rahel afterwards.",
            isSafeChoice: true,
            feedback:
              "Strong prevention choice. Redirecting sets a clear group norm without putting Rahel on the spot, and checking in privately centres her choice.",
            preventionTip:
              "Calm redirection signals that disrespectful remarks are not welcome while avoiding unnecessary escalation.",
          },
          {
            id: "c2",
            label:
              "Ask Rahel in front of everyone why she did not speak up louder.",
            isSafeChoice: false,
            feedback:
              "This places responsibility on the person experiencing the remarks instead of addressing the behaviour.",
            preventionTip:
              "Never blame or question a person experiencing harassment for how they reacted.",
          },
          {
            id: "c3",
            label:
              "Laugh politely so the group atmosphere does not feel awkward.",
            isSafeChoice: false,
            feedback:
              "Polite laughter can make the person making remarks think their behaviour is acceptable to the group.",
            preventionTip:
              "Even a neutral change of topic is better than signalling approval.",
          },
          {
            id: "c4",
            label:
              "Suggest moving the group table closer to a shared study area or taking a quick break together.",
            isSafeChoice: true,
            feedback:
              "Helpful bystander strategy. Creating space or a brief pause interrupts the behaviour safely and gives Rahel options.",
            preventionTip:
              "Distraction and changing the physical setting are safe, low-conflict tools.",
          },
        ],
      },
      am: {
        title: "ደህንነቱ የተጠበቀ የጥናት ቡድን",
        summary: "በጥናት ቡድን ውስጥ የማይፈለግ አስተያየት ሲደጋገም የክፍል ጓደኛን እንዴት መደገፍ እንደሚቻል ይለማመዱ።",
        setting: "የዩኒቨርሲቲ ቤተ-መጻሕፍት",
        contentWarning:
          "ይህ ልቦለድ ሁኔታ በጥናት ቡድን ውስጥ ስለተደጋገመ የማይፈለግ ንግግር ይጠቅሳል። በማንኛውም ጊዜ ማለፍ ይችላሉ።",
        context:
          "በሳምንታዊ የጥናት ቡድን ውስጥ አንድ ተማሪ ራሔል ትምህርቱ ላይ እንዲያተኩሩ ብትጠይቅም ስለ መልኳ ተገቢ ያልሆነ አስተያየት መስጠቱን ቀጥሏል።",
        prompt: "በዚህ ጊዜ እርስዎ ምን ያደርጋሉ?",
        choices: [
          {
            id: "c1",
            label: "ቡድኑን በእርጋታ ወደ ትምህርቱ መመለስ እና በኋላ ራሔልን በግል ደህንነቷን መጠየቅ።",
            isSafeChoice: true,
            feedback: "ጥሩ የመከላከል ምርጫ። ትኩረቱን ወደ ትምህርቱ መመለስ ግጭት ሳይፈጥር ግልጽ መልእክት ያስተላልፋል።",
            preventionTip: "በእርጋታ ርዕሱን መቀየር እና በግል መደገፍ ደህንነትን ያስቀድማል።",
          },
          {
            id: "c2",
            label: "ራሔልን በሁሉም ፊት ለምን ከፍ አድርጋ እንዳልተቃወመች መጠየቅ።",
            isSafeChoice: false,
            feedback: "ይህ ኃላፊነቱን ንግግሩን ባደረገው ሰው ፋንታ በተጎጂዋ ላይ ይጥላል።",
            preventionTip: "ትንኮሳ የደረሰበትን ሰው ለምላሹ መውቀስ ተገቢ አይደለም።",
          },
          {
            id: "c3",
            label: "ድባቡ እንዳይበላሽ በትህትና መሳቅ።",
            isSafeChoice: false,
            feedback: "መሳቅ ተገቢ ያልሆነው ባህሪ ተቀባይነት እንዳለው ሊያስመስል ይችላል።",
            preventionTip: "በትህትና ርዕስ መቀየር ዝም ብሎ ከመሳቅ የተሻለ ነው።",
          },
          {
            id: "c4",
            label: "አጭር እረፍት መውሰድ ወይም ወደ ጋራ የጥናት ቦታ መጠጋትን መጠቆም።",
            isSafeChoice: true,
            feedback: "ጠቃሚ የታዛቢ እርምጃ። ሁኔታውን በሰላም ያቋርጣል።",
            preventionTip: "ትኩረትን ማስቀየር ደህንነቱ የተጠበቀ መንገድ ነው።",
          },
        ],
      },
      om: {
        title: "Bakka qu'annaa nagaa qabu",
        summary:
          "Garee qu'annaa keessatti dubbiin hin barbaachifne yeroo irra deddeebi'amu hiriyaa akkamitti akka deeggartu shaakali.",
        setting: "Mana kitaabaa yuunivarsiitii",
        contentWarning:
          "Haalli kun garee qu'annaa keessatti dubbii hin barbaachifne eeruu danda'a. Yeroo barbaaddetti darbuu dandeessa.",
        context:
          "Garee qu'annaa torbanii keessatti barataan tokko Raheel hojii irratti akka xiyyeeffatan gaafattus waa'ee bifa ishee dubbachuu itti fufe.",
        prompt: "Yeroo kana ati maal goota?",
        choices: [
          {
            id: "c1",
            label:
              "Garee tasgabbiin gara barnootaatti deebisuu fi booda kophaatti Raheel haala ishee gaafachuu.",
            isSafeChoice: true,
            feedback:
              "Filannoo ittisa gaarii. Garee gara hojiitti deebisuun walitti bu'iinsa malee daangaa kabachiisa.",
            preventionTip:
              "Tasgabbiin yaada jijjiiruu fi dhuunfaatti gargaaruun nageenya dursa kenna.",
          },
          {
            id: "c2",
            label: "Fuuldura hundaatti Raheel maaliif sagalee ol kaastee hin mormine gaafachuu.",
            isSafeChoice: false,
            feedback:
              "Kun itti gaafatamummaa nama miidhaa geessisee irra kaa'uu dhiisee ishee qeeqa.",
            preventionTip: "Nama miidhaan irra gahe deebii isaaf hin komatin.",
          },
          {
            id: "c3",
            label: "Haalli akka hin jabaanneef suuta kolfuu.",
            isSafeChoice: false,
            feedback: "Kolfuun amalli sun akka waan fudhatamaa ta'etti mul'isa.",
            preventionTip: "Mataduree jijjiiruun callisanii kolfuu caalaa bu'a qabeessa.",
          },
          {
            id: "c4",
            label: "Boqonnaa gabaabaa fudhachuu ykn gara minjaala biraatti siquu yaada dhiyeessuu.",
            isSafeChoice: true,
            feedback:
              "Tarkaanfii gaarii. Haala sana tasgabbiin addaan kuta.",
            preventionTip: "Bakka jijjiiruun mala walitti bu'iinsa hir'isuudha.",
          },
        ],
      },
      ti: {
        title: "ውሑስ ናይ መጽናዕቲ ጉጅለ",
        summary: "ኣብ ናይ መጽናዕቲ ጉጅለ ዘይድለ ርእይቶ ክደጋገም ከሎ መማህርቲ ብኸመይ ከም እትድግፍ ተለማመድ።",
        setting: "ቤተ-መጻሕፍቲ ዩኒቨርሲቲ",
        contentWarning:
          "እዚ ልቢ-ወለድ ኩነት ኣብ ጉጅለ መጽናዕቲ ብዛዕባ ዝተደጋገመ ዘይድለ ዘረባ ይጠቅስ። ኣብ ዝኾነ ግዜ ክትሓልፎ ትኽእል።",
        context:
          "ኣብ ሰሙናዊ ጉጅለ መጽናዕቲ ሓደ ተምሃራይ ራሄል ኣብቲ ትምህርቲ ከተኩሩ እኳ እንተሓተተት ብዛዕባ መልክዓ ዘይግባእ ርእይቶ ምሃብ ይቕጽል።",
        prompt: "ኣብዚ እዋን እንታይ ምገበርካ?",
        choices: [
          {
            id: "c1",
            label: "ነታ ጉጅለ ብህድኣት ናብቲ ትምህርቲ ምምላስን ድሒርካ ንራሄል ብብሕቲ ድሕንነታ ምሕታትን።",
            isSafeChoice: true,
            feedback: "ጽቡቕ ምርጫ ምክልኻል። ኣቓልቦ ናብ ትምህርቲ ምምላስ ብዘይ ባእሲ ንጹር ደረት የቐምጥ።",
            preventionTip: "ብህድኣት ኣርእስቲ ምቕያርን ብብሕቲ ምድጋፍን ድሕንነት የቐድም።",
          },
          {
            id: "c2",
            label: "ንራሄል ኣብ ቅድሚ ኩሉ ስለምንታይ ብድምጺ ከም ዘይተቓወመት ምሕታት።",
            isSafeChoice: false,
            feedback: "እዚ ነቲ ሓላፍነት ኣብ ክንዲ ኣብቲ ዘረባ ዝገበረ ሰብ ኣብታ ጓል የውድቆ።",
            preventionTip: "ምሽጋር ዝበጽሖ ሰብ ንምላሹ ኣይትውቀስ።",
          },
          {
            id: "c3",
            label: "እቲ ሃዋህው ከይበላሾ ብትሕትና ምስሓቕ።",
            isSafeChoice: false,
            feedback: "ምስሓቕ እቲ ዘይግባእ ባህሪ ቅቡል ከም ዝኾነ የምስል።",
            preventionTip: "ብትሕትና ኣርእስቲ ምቕያር ስቕ ኢልካ ካብ ምስሓቕ ይሓይሽ።",
          },
          {
            id: "c4",
            label: "ሓጺር ዕረፍቲ ምውሳድ ወይ ናብ ናይ ሓባር ቦታ መጽናዕቲ ምቕራብ ምሕሳብ።",
            isSafeChoice: true,
            feedback: "ጠቓሚ ናይ ተዓዛቢ ስጉምቲ። ነቲ ኩነት ብሰላም የቋርጾ።",
            preventionTip: "ኣቓልቦ ምቕያር ውሑስ መገዲ እዩ።",
          },
        ],
      },
    },
  },
  {
    id: "public-transit-bystander",
    durationMinutes: 2,
    content: {
      en: {
        title: "Safe support on public transit",
        summary:
          "Practice a calm, low-conflict way to support a fellow passenger who looks uncomfortable.",
        setting: "Morning minibus",
        contentWarning:
          "Briefly depicts crowding and unwanted personal-space intrusion on public transport. Skip anytime.",
        context:
          "On a busy morning minibus, someone standing near the door keeps pressing into a young woman's personal space even though there is room further back.",
        prompt: "How can you help safely?",
        choices: [
          {
            id: "t1",
            label:
              "Offer her your seat or invite her to step further inside next to you.",
            isSafeChoice: true,
            feedback:
              "Great bystander action. Creating physical distance gives her a safe option immediately without escalating conflict.",
            preventionTip:
              "Simple everyday offers—like trading places—are among the safest ways to help.",
          },
          {
            id: "t2",
            label:
              "Start a loud argument with the person standing near the door.",
            isSafeChoice: false,
            feedback:
              "Escalating into shouting can create danger for the passenger and everyone in a confined space.",
            preventionTip:
              "Prioritise de-escalation and safe space first.",
          },
          {
            id: "t3",
            label:
              "Ask the driver's assistant calmly to make sure the aisle stays clear near the door.",
            isSafeChoice: true,
            feedback:
              "Smart delegation. Involving transit staff keeps responsibility on maintaining a safe environment.",
            preventionTip:
              "Delegating to drivers, attendants, or staff is a reliable bystander option.",
          },
        ],
      },
      am: {
        title: "በሕዝብ ትራንስፖርት ላይ ደህንነቱ የተጠበቀ ድጋፍ",
        summary: "ምቾት ያጣች ተሳፋሪን በሰላማዊ እና ግጭት በማይፈጥር መንገድ መርዳትን ይለማመዱ።",
        setting: "የጠዋት ሚኒባስ",
        contentWarning: "በሕዝብ ትራንስፖርት ውስጥ ስለ የግል ቦታ መጣስ በአጭሩ ይጠቅሳል። በማንኛውም ጊዜ ማለፍ ይችላሉ።",
        context: "በተጨናነቀ ሚኒባስ ውስጥ ከኋላ ቦታ ቢኖርም ከበሩ አጠገብ የቆመ ሰው ወደ አንዲት ተሳፋሪ በጣም እየተጠጋ ነው።",
        prompt: "ደህንነቱ በተጠበቀ ሁኔታ እንዴት መርዳት ይችላሉ?",
        choices: [
          {
            id: "t1",
            label: "መቀመጫዎን መስጠት ወይም ወደ ውስጥ ከእርስዎ ጎን እንድትገባ መጋበዝ።",
            isSafeChoice: true,
            feedback: "ጥሩ የታዛቢ እርምጃ። ግጭት ሳይፈጥር አካላዊ ርቀትን ወዲያውኑ ይፈጥራል።",
            preventionTip: "ቦታ መቀያየር ደህንነቱ የተጠበቀ ቀላል ድጋፍ ነው።",
          },
          {
            id: "t2",
            label: "ከበሩ አጠገብ ከቆመው ሰው ጋር በጩኸት መጨቃጨቅ።",
            isSafeChoice: false,
            feedback: "በጠባብ ቦታ ውስጥ ጩኸት እና ግጭት ለሁሉም አደጋ ሊፈጥር ይችላል።",
            preventionTip: "ቅድሚያ ሰላምንና ደህንነትን ይጠብቁ።",
          },
          {
            id: "t3",
            label: "ረዳቱን በእርጋታ ከበሩ አጠገብ መተላለፊያው ክፍት እንዲሆን መጠየቅ።",
            isSafeChoice: true,
            feedback: "ጥሩ አማራጭ። የትራንስፖርት ሰራተኞችን ማሳተፍ ደህንነትን ያጠናክራል።",
            preventionTip: "ሰራተኞችን ማሳተፍ አስተማማኝ የታዛቢ እርምጃ ነው።",
          },
        ],
      },
      om: {
        title: "Deeggarsa nageenya qabu geejjiba uummataa irratti",
        summary:
          "Imaltuu haalli itti hin tolle tasgabbiifi walitti bu'iinsa malee akkamitti akka gargaartu shaakali.",
        setting: "Minibaasii ganamaa",
        contentWarning:
          "Geejjiba keessatti daangaa dhuunfaa darbuu gabaabinaan eera. Yeroo barbaaddetti darbi.",
        context:
          "Minibaasii ganamaa keessatti duubatti bakki osoo jiruu namni balbala bira dhaabbate gara imaltuu tokkootti garmalee siqaa jira.",
        prompt: "Nageenyaan akkamitti gargaaruu dandeessa?",
        choices: [
          {
            id: "t1",
            label: "Teessoo kee kennuufii ykn gara keessaa si bira akka dhuftu afeeri.",
            isSafeChoice: true,
            feedback:
              "Tarkaanfii gaarii. Walitti bu'iinsa malee fageenya nageenyaa yeruma sana uuma.",
            preventionTip: "Bakka jijjiiruun mala salphaafi nageenya qabuudha.",
          },
          {
            id: "t2",
            label: "Nama balbala bira dhaabbate waliin sagalee guddaan wal loluu.",
            isSafeChoice: false,
            feedback: "Bakka dhiphoo keessatti waci balaa dabaluu danda'a.",
            preventionTip: "Tasgabbiifi nageenya dursa kenni.",
          },
          {
            id: "t3",
            label: "Gargaaraa konkolaataa tasgabbiin karaa balbalaa akka banu gaafachuu.",
            isSafeChoice: true,
            feedback:
              "Mala gaarii. Hojjettoota geejjibaa hirmaachisuun nageenya mirkaneessa.",
            preventionTip: "Hojjettoota naannoo hirmaachisuun fala amansiisaadha.",
          },
        ],
      },
      ti: {
        title: "ኣብ ህዝባዊ መጓዓዝያ ውሑስ ደገፍ",
        summary: "ምቾት ዝሰኣነት ተሳፋሪት ብሰላማውን ጎንጺ ዘይፈጥርን መገዲ ምሕጋዝ ተለማመድ።",
        setting: "ናይ ንግሆ ሚኒባስ",
        contentWarning: "ኣብ ህዝባዊ መጓዓዝያ ብዛዕባ ምጥሓስ ውልቃዊ ቦታ ብሓጺሩ ይጠቅስ። ኣብ ዝኾነ ግዜ ክትሓልፎ ትኽእል።",
        context: "ኣብ ጽቕጥቕጥ ዝበለ ሚኒባስ ንድሕሪት ቦታ እናሃለወ ኣብ ጥቓ ማዕጾ ዝቖመ ሰብ ናብ ሓንቲ ተሳፋሪት ብዙሕ ይቐርብ ኣሎ።",
        prompt: "ብውሑስ መገዲ ብኸመይ ክትሕግዝ ትኽእል?",
        choices: [
          {
            id: "t1",
            label: "መንበርካ ምሃብ ወይ ናብ ውሽጢ ኣብ ጎድንኻ ክትኣቱ ምዕዳም።",
            isSafeChoice: true,
            feedback: "ጽቡቕ ናይ ተዓዛቢ ስጉምቲ። ጎንጺ ከይፈጠረ ኣካላዊ ርሕቀት ብኡንብኡ ይፈጥር።",
            preventionTip: "ቦታ ምቅይያር ውሑስን ቀሊልን ደገፍ እዩ።",
          },
          {
            id: "t2",
            label: "ምስቲ ኣብ ጥቓ ማዕጾ ዝቖመ ሰብ ብዓውታ ምብኣስ።",
            isSafeChoice: false,
            feedback: "ኣብ ጸቢብ ቦታ ጫውጫውታን ባእስን ንኹሉ ሓደጋ ክውስኽ ይኽእል።",
            preventionTip: "ቅድሚ ኹሉ ህድኣትን ድሕንነትን ሓሉ።",
          },
          {
            id: "t3",
            label: "ነቲ ረዳት ብህድኣት ኣብ ጥቓ ማዕጾ መተሓላለፊ ክፉት ክኸውን ምሕታት።",
            isSafeChoice: true,
            feedback: "ጽቡቕ ኣማራጺ። ሰራሕተኛታት መጓዓዝያ ምስታፍ ድሕንነት የጠናኽር።",
            preventionTip: "ሰራሕተኛታት ምስታፍ እሙን ናይ ተዓዛቢ ስጉምቲ እዩ።",
          },
        ],
      },
    },
  },
  {
    id: "workplace-respect",
    durationMinutes: 2,
    content: {
      en: {
        title: "Responding to dismissive workplace jokes",
        summary:
          "Practice setting a respectful tone when jokes target women colleagues during team breaks.",
        setting: "Office break room",
        context:
          "During a tea break, a colleague tells a joke implying women interns are only there to serve coffee and cannot lead technical tasks.",
        prompt: "What is a constructive way to respond?",
        choices: [
          {
            id: "w1",
            label:
              "Say calmly, \"Actually, our interns have been doing strong technical work—let's keep jokes respectful.\"",
            isSafeChoice: true,
            feedback:
              "Clear and steady. Naming the standard calmly shows allies won't let belittling comments slide.",
            preventionTip:
              "Everyday workplace respect prevents bigger patterns of exclusion and harassment.",
          },
          {
            id: "w2",
            label:
              "Stay silent and tell the intern privately later that it is just how people joke here.",
            isSafeChoice: false,
            feedback:
              "Normalising belittling jokes signals to newcomers that disrespect is expected.",
            preventionTip:
              "Challenging small norms early helps shift workplace culture.",
          },
          {
            id: "w3",
            label:
              "Change the conversation smoothly while acknowledging the interns' actual project contributions.",
            isSafeChoice: true,
            feedback:
              "Constructive redirect. Highlighting professional work counters stereotypes without creating hostility.",
            preventionTip:
              "Affirming colleagues' competence reinforces an equitable culture.",
          },
        ],
      },
      am: {
        title: "በሥራ ቦታ ለሚነገሩ አንቋሻሽ ቀልዶች ምላሽ መስጠት",
        summary: "በቡድን እረፍት ወቅት ሴት ባልደረቦችን የሚነኩ ቀልዶች ሲነገሩ የመከባበር መንፈስን መጠበቅን ይለማመዱ።",
        setting: "የቢሮ እረፍት ክፍል",
        context: "በሻይ እረፍት ወቅት አንድ ባልደረባ ሴት ተለማማጆች ቴክኒካዊ ሥራ መምራት እንደማይችሉ የሚያመለክት ቀልድ ይናገራል።",
        prompt: "ገንቢ የሆነ ምላሽ የቱ ነው?",
        choices: [
          {
            id: "w1",
            label: "በእርጋታ \"ተለማማጆቻችን ጠንካራ ቴክኒካዊ ሥራ እየሠሩ ነው፤ ቀልዶቻችን አክባሪ ይሁኑ\" ማለት።",
            isSafeChoice: true,
            feedback: "ግልጽ እና የተረጋጋ ምላሽ። አንቋሻሽ ንግግሮች ተቀባይነት እንደሌላቸው ያሳያል።",
            preventionTip: "በየዕለቱ መከባበርን መጠበቅ ትልቅ መገለልን ይከላከላል።",
          },
          {
            id: "w2",
            label: "ዝም ማለት እና ለተለማማጇ እዚህ ሰዎች እንዲህ ነው የሚቀልዱት ማለት።",
            isSafeChoice: false,
            feedback: "አንቋሻሽ ቀልዶችን መደበኛ ማድረግ መከባበርን ይጎዳል።",
            preventionTip: "ትናንሽ የተሳሳቱ ልማዶችን ቀድሞ ማረም ባህልን ይቀይራል።",
          },
          {
            id: "w3",
            label: "የተለማማጆቹን ትክክለኛ የፕሮጀክት አስተዋጽኦ በማንሳት ውይይቱን ወደ አክባሪ ርዕስ መምራት።",
            isSafeChoice: true,
            feedback: "ገንቢ አቅጣጫ። ብቃታቸውን ማንሳት የተሳሳተ አመለካከትን ያርማል።",
            preventionTip: "የባልደረቦችን ብቃት ማድነቅ ፍትሃዊ ባህልን ያጠናክራል።",
          },
        ],
      },
      om: {
        title: "Qoosaa kabaja hin qabne bakka hojiitti deebisuu",
        summary:
          "Yeroo boqonnaa gareetti qoosaa hojjettoota dubartoota xiqqeessuuf deebii kabaja qabu kennuu shaakali.",
        setting: "Kutaa boqonnaa waajjiraa",
        context:
          "Yeroo shaayii hojjetaan tokko leenjifamtoonni dubartootaa hojii teeknikaa hogganuu hin danda'an jechuun qoosaa dubbate.",
        prompt: "Karaa ijaaraa ta'een akkamitti deebista?",
        choices: [
          {
            id: "w1",
            label:
              "Tasgabbiin \"Leenjifamtoonni keenya hojii teeknikaa cimaa hojjechaa jiru; qoosaan keenya kabaja haa qabaatu\" jechuu.",
            isSafeChoice: true,
            feedback:
              "Ifaafi tasgabbaa'aa. Qoosaa xiqqeessu akka hin fudhatamne agarsiisa.",
            preventionTip:
              "Kabaja guyyaa guyyaa eeguun miidhaa guddaa dura dhaabbata.",
          },
          {
            id: "w2",
            label: "Callisuu fi booda asitti akkasitti qoosama jedhanii itti himuu.",
            isSafeChoice: false,
            feedback: "Qoosaa xiqqeessu barsiifata gochuun kabaja hir'isa.",
            preventionTip:
              "Barsiifata dogoggoraa dafanii sirreessuun aadaa hojii fooyyessa.",
          },
          {
            id: "w3",
            label: "Hojii dhugaa leenjifamtoonni hojjetan kaasaa haasaa gara kabajaatti jijjiiruu.",
            isSafeChoice: true,
            feedback:
              "Yaada ijaaraa. Dandeettii isaanii mirkaneessuun ilaalcha dogoggoraa morma.",
            preventionTip: "Gumaacha hiriyootaa beekuun aadaa walqixxummaa cimsa.",
          },
        ],
      },
      ti: {
        title: "ኣብ ስራሕ ቦታ ንዝበሃሉ ዘናእሱ ዋዛታት ምላሽ ምሃብ",
        summary: "ኣብ ናይ ጉጅለ ዕረፍቲ ንደቂ ኣንስትዮ መሳርሕቲ ዝትንክፉ ዋዛታት ክበሃሉ ከለዉ ምክብባር ምሕላው ተለማመድ።",
        setting: "ናይ ቢሮ ዕረፍቲ ክፍሊ",
        context: "ኣብ ዕረፍቲ ሻሂ ሓደ መሳርሕቲ ደቂ ኣንስትዮ ተለማመድቲ ቴክኒካዊ ስራሕ ክመርሓ ከም ዘይክእላ ዘመልክት ዋዛ ይዛረብ።",
        prompt: "ሃናጺ ዝኾነ ምላሽ ኣየናይ እዩ?",
        choices: [
          {
            id: "w1",
            label: "ብህድኣት \"ተለማመድትና ሓያል ቴክኒካዊ ስራሕ ይሰርሓ ኣለዋ፤ ዋዛታትና ኣኽባሪ ይኹን\" ምባል።",
            isSafeChoice: true,
            feedback: "ንጹርን ዝተረጋግአን ምላሽ። ዘናእሱ ዘረባታት ቅቡላት ከም ዘይኮኑ የርኢ።",
            preventionTip: "መዓልታዊ ምክብባር ምሕላው ዓቢ ምግላል ይከላኸል።",
          },
          {
            id: "w2",
            label: "ስቕ ምባልን ነታ ተለማማዲት ኣብዚ ሰባት ከምዚ እዮም ዝዋዘዩ ምባልን።",
            isSafeChoice: false,
            feedback: "ዘናእሱ ዋዛታት ልሙድ ምግባር ምክብባር ይጎድእ።",
            preventionTip: "ንኣሽቱ ዝተጋገዩ ልምድታት ቀዲምካ ምእራም ባህሊ ይቕይር።",
          },
          {
            id: "w3",
            label: "ናይተን ተለማመድቲ ሓቀኛ ኣበርክቶ ብምልዓል ነቲ ዘተ ናብ ኣኽባሪ ኣርእስቲ ምምራሕ።",
            isSafeChoice: true,
            feedback: "ሃናጺ ኣንፈት። ብቕዓተን ምልዓል ዝተጋገየ ኣረኣእያ ይኣርም።",
            preventionTip: "ብቕዓት መሳርሕቲ ምምስጋን ፍትሓዊ ባህሊ የጠናኽር።",
          },
        ],
      },
    },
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
      description: "ማንኛውንም ሰው የግል ገጠመኝ እንዲናገር ሳይጠይቁ በአካባቢዎ መከባበርን ለማጠናከር ዛሬ 3 ደቂቃ ይውሰዱ።",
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
  const byTopic = new Map<TopicId, Lesson[]>();
  for (const seed of LESSON_SEEDS) {
    const localized = pick(seed.content, lang);
    const lesson: Lesson = {
      id: seed.id,
      slug: seed.slug,
      pathId: seed.pathId,
      topic: seed.topic,
      topicLabel: localized.topicLabel,
      title: localized.title,
      summary: localized.summary,
      durationMinutes: seed.durationMinutes,
      concept: localized.concept,
      example: localized.example,
      question: {
        prompt: localized.questionPrompt,
        options: localized.options,
      },
      nextLessonSlug: seed.nextLessonSlug,
    };
    const current = byTopic.get(seed.topic) ?? [];
    current.push(lesson);
    byTopic.set(seed.topic, current);
  }

  const pathMeta: Record<TopicId, Localized<{ title: string; description: string }>> = {
    boundaries: {
      en: {
        title: "Boundaries & Everyday Respect",
        description:
          "Recognise early boundary-crossing and practice respectful everyday communication.",
      },
      am: {
        title: "ድንበር እና የዕለት ተዕለት መከባበር",
        description: "የመጀመሪያ የድንበር መጣስ ምልክቶችን ይለዩ እና አክባሪ ግንኙነትን ይለማመዱ።",
      },
      om: {
        title: "Daangaafi Kabaja Guyyaa Guyyaa",
        description: "Mallattoolee daangaa cabsuu dafii adda baasi; haasaa kabaja qabu shaakali.",
      },
      ti: {
        title: "ደረትን መዓልታዊ ምክብባርን",
        description: "ናይ መጀመርታ ምልክታት ምጥሓስ ደረት ኣለልዩን ኣኽባሪ ዘተ ተለማመዱን።",
      },
    },
    relationships: {
      en: {
        title: "Healthy Relationships & Consent",
        description:
          "Build clear, pressure-free communication among friends, peers, and partners.",
      },
      am: {
        title: "ጤናማ ግንኙነት እና ነጻ ፈቃድ",
        description: "በጓደኞች እና በጥንዶች መካከል ግልጽ እና ከጫና ነጻ የሆነ ግንኙነት ይገንቡ።",
      },
      om: {
        title: "Walitti Dhufeenya Fayyaafi Hayyama",
        description: "Hiriyootaaf jaalalleewwan gidduutti marii bilisaafi ifa ijaari.",
      },
      ti: {
        title: "ጥዑይ ርክብን ነጻ ፍቓድን",
        description: "ኣብ መንጎ መሓዙትን ጽምድታትን ግልጽን ካብ ጸቕጢ ነጻን ዝኾነ ዘተ ህነጹ።",
      },
    },
    bystander: {
      en: {
        title: "Safe Bystander Action",
        description:
          "Step in safely using calm distraction, check-ins, and support without escalation.",
      },
      am: {
        title: "ደህንነቱ የተጠበቀ የታዛቢ እርምጃ",
        description: "ሁኔታውን ሳያባብሱ በእርጋታ ትኩረት በማስቀየር እና በመደገፍ ጣልቃ ይግቡ።",
      },
      om: {
        title: "Tarkaanfii Deeggarsaa Nageenya Qabu",
        description: "Haala osoo hin hammeessin tasgabbiin yaada jijjiiruun gargaari.",
      },
      ti: {
        title: "ውሑስ ናይ ተዓዛቢ ስጉምቲ",
        description: "ኩነታት ከየጋደድኩም ብህድኣት ኣቓልቦ ብምቕያርን ብምድጋፍን ሓግዙ።",
      },
    },
    digital: {
      en: {
        title: "Digital Respect & Online Safety",
        description:
          "Stop non-consensual sharing and promote dignity in messaging groups.",
      },
      am: {
        title: "የዲጂታል መከባበር እና ደህንነት",
        description: "ያለ ፈቃድ መረጃ ማጋራትን ያቁሙ እና በመስመር ላይ ክብርን ያበረታቱ።",
      },
      om: {
        title: "Kabaja Dijitaalaafi Nageenya Toora Interneetii",
        description: "Hayyama malee qooduu dhaabsisi; kabaja gareewwan keessatti eegi.",
      },
      ti: {
        title: "ዲጂታላዊ ምክብባርን ድሕንነትን",
        description: "ብዘይ ፍቓድ ሓበሬታ ምክፋል ደው ኣብሉን ኣብ መስመር ክብሪ ኣተባብዑን።",
      },
    },
  };

  return (Array.from(byTopic.entries()) as Array<[TopicId, Lesson[]]>).map(
    ([topic, lessons]) => {
      const meta = pick(pathMeta[topic], lang);
      return {
        id: `path-${topic}`,
        topic,
        topicLabel: lessons[0].topicLabel,
        title: meta.title,
        description: meta.description,
        lessonCount: lessons.length,
        estimatedMinutes: lessons.reduce((acc, item) => acc + item.durationMinutes, 0),
        lessons: lessons.map((item) => ({
          id: item.id,
          slug: item.slug,
          topic: item.topic,
          topicLabel: item.topicLabel,
          title: item.title,
          summary: item.summary,
          durationMinutes: item.durationMinutes,
        })),
      };
    }
  );
}

export function getMockLessonBySlug(slug: string, lang: Language): Lesson | null {
  const seed = LESSON_SEEDS.find((item) => item.slug === slug);
  if (!seed) {
    return null;
  }
  const localized = pick(seed.content, lang);
  return {
    id: seed.id,
    slug: seed.slug,
    pathId: seed.pathId,
    topic: seed.topic,
    topicLabel: localized.topicLabel,
    title: localized.title,
    summary: localized.summary,
    durationMinutes: seed.durationMinutes,
    concept: localized.concept,
    example: localized.example,
    question: {
      prompt: localized.questionPrompt,
      options: localized.options,
    },
    nextLessonSlug: seed.nextLessonSlug,
  };
}

export function getMockScenarios(lang: Language): Scenario[] {
  return SCENARIO_SEEDS.map((seed) => {
    const localized = pick(seed.content, lang);
    return {
      id: seed.id,
      durationMinutes: seed.durationMinutes,
      title: localized.title,
      summary: localized.summary,
      setting: localized.setting,
      contentWarning: localized.contentWarning,
      context: localized.context,
      prompt: localized.prompt,
      choices: localized.choices,
    };
  });
}

export function getMockScenarioById(id: string, lang: Language): Scenario | null {
  return getMockScenarios(lang).find((item) => item.id === id) ?? null;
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
  const allLessons = paths.flatMap((path) => path.lessons);
  const featuredLesson =
    allLessons.find((lesson) => lesson.slug === options?.lastLessonSlug) ??
    allLessons[0];
  const scenarios = getMockScenarios(lang);
  const featuredScenario = scenarios[0];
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
          en: "Safe bystander support focuses on reducing harm without escalating conflict. You can use calm distraction (like starting an unrelated conversation or asking to trade seats), check in privately with the person afterwards, or involve trusted staff/moderators.",
          am: "ደህንነቱ የተጠበቀ የታዛቢ ድጋፍ ግጭትን ሳያባብሱ ጉዳትን መቀነስ ላይ ያተኩራል። ትኩረትን በእርጋታ ማስቀየር፣ በኋላ በግል መጠየቅ ወይም ኃላፊነት ያላቸውን ሰዎች ማሳተፍ ይችላሉ።",
          om: "Deeggarsi nageenya qabu walitti bu'iinsa osoo hin uumin miidhaa hir'isuu irratti xiyyeeffata. Tasgabbiin yaada jijjiiruu, booda kophaatti haala gaafachuu ykn hojjettoota amanamoo hirmaachisuu dandeessa.",
          ti: "ውሑስ ናይ ተዓዛቢ ደገፍ ጎንጺ ከየጋደዱ ጉዳት ምንካይ የቐድም። ብህድኣት ኣቓልቦ ምቕያር፣ ድሒርካ ብብሕቲ ምሕታት ወይ እሙናት ሰራሕተኛታት ምስታፍ ትኽእል ኢኻ።",
        },
        lang
      ),
      isFallback: false,
      sources: [
        {
          id: "kb-bystander-01",
          title: "SafeHer Bystander Prevention Guide",
          reviewedBy: "Safeguarding & Content Review Team",
        },
      ],
    };
  }

  return {
    answer: pick(
      {
        en: "SafeHer answers only from reviewed prevention and education material. For personal support, counselling, medical care, or legal guidance, please consult verified professionals listed in the Support Directory rather than relying on an automated tool.",
        am: "SafeHer መልስ የሚሰጠው ከተገመገሙ የመከላከልና የትምህርት ምንጮች ብቻ ነው። ለግል ድጋፍ፣ ምክር ወይም ሕክምና እባክዎ በድጋፍ መረጃ ዝርዝር ውስጥ ያሉ የተረጋገጡ ባለሙያዎችን ያማክሩ።",
        om: "SafeHer madda barnootaafi ittisa mirkanaa'e qofarraa deebisa. Deeggarsa dhuunfaa, gorsa ykn yaalaaf ogeessota Galmee Deeggarsaa keessatti mirkanaa'an qunnamaa.",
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
