"use client";

import { TopicCard } from "@/components/community/TopicCard";
import { COMMUNITY_TOPICS } from "@/lib/community-topics";
import { useLanguage } from "@/lib/i18n";

export default function CommunityPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-(--sh-heading) sm:text-3xl">
          {t.pages.communityTitle}
        </h1>
        <p className="text-sm leading-relaxed text-(--sh-body) sm:text-base">
          {t.pages.communitySubtitle}
        </p>
      </header>

      <section aria-labelledby="prompts-heading" className="space-y-4">
        <h2 id="prompts-heading" className="text-xl font-semibold text-(--sh-heading)">
          Discussion prompts
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_TOPICS.map((topic) => (
            <li key={topic.id} className="flex">
              <div className="flex w-full flex-col">
                <TopicCard topic={topic} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}