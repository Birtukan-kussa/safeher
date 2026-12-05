export type TopicTone = "purple" | "mint" | "lavender" | "deep" | "teal";
export type TopicIcon =
    | "heart"
    | "school"
    | "stereotype"
    | "witness"
    | "privacy"
    | "allies"
    | "rural"
    | "workplace"
    | "share"
    | "disagree";

export type CommunityTopic = {
    id: string;
    text: string;
    tone: TopicTone;
    icon: TopicIcon;
};

export const COMMUNITY_TOPICS: CommunityTopic[] = [
    {
        id: "respectful-relationships",
        text: "What does a respectful relationship look like in everyday decisions?",
        tone: "purple",
        icon: "heart",
    },
    {
        id: "consent-at-university",
        text: "How can a university make it easier to learn about consent and boundaries?",
        tone: "mint",
        icon: "school",
    },
    {
        id: "gender-stereotypes",
        text: "What is one harmful gender stereotype that communities should challenge?",
        tone: "lavender",
        icon: "stereotype",
    },
    {
        id: "safe-witness",
        text: "How can a witness safely support someone facing harassment?",
        tone: "deep",
        icon: "witness",
    },
    {
        id: "sharing-photos",
        text: "What should people know before sharing another person's photo or private information online?",
        tone: "teal",
        icon: "privacy",
    },
    {
        id: "men-and-boys",
        text: "How can men and boys contribute to preventing GBV?",
        tone: "purple",
        icon: "allies",
    },
    {
        id: "rural-access",
        text: "What would make awareness lessons more accessible in rural communities?",
        tone: "mint",
        icon: "rural",
    },
    {
        id: "workplace-culture",
        text: "How can a workplace create a culture where harassment is not normalised?",
        tone: "lavender",
        icon: "workplace",
    },
    {
        id: "sharing-lessons",
        text: "What would make lessons easier to share in your community?",
        tone: "deep",
        icon: "share",
    },
    {
        id: "respectful-disagreement",
        text: "What is a respectful way to disagree with someone you care about?",
        tone: "teal",
        icon: "disagree",
    },
];

export const COMMUNITY_RULES = [
    "No names, phone numbers, addresses or school or class details.",
    "No photos or personal abuse stories.",
    "Be respectful. Harmful content may be held for review or removed.",
    "New posts are reviewed by a person before they appear.",
];

// Demo data only. Replace with approved posts from the API later.
export const SAMPLE_POSTS = [
    {
        id: "s1",
        alias: "Community Member 7F3A",
        body: "Clear rules and trained staff make people feel safer to speak up.",
    },
    {
        id: "s2",
        alias: "Community Member 2B91",
        body: "Talking about boundaries early makes respect a habit instead of a surprise.",
    },
];