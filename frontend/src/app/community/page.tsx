"use client";

import { useEffect, useState } from "react";
import { CommunityPromptCard } from "@/components/community/CommunityPromptCard";
import { fetchCommunityPrompts } from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import { getMockCommunityPrompts } from "@/lib/mock-data";
import type { CommunityPrompt } from "@/lib/types";

export default function CommunityPage() {
  const { language, t } = useLanguage();
  const [prompts, setPrompts] = useState<CommunityPrompt[]>(() =>
    getMockCommunityPrompts("en")
  );

  useEffect(() => {
    let cancelled = false;
    fetchCommunityPrompts(language).then((res) => {
      if (!cancelled) {
        setPrompts(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
          {t.pages.communityTitle}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--sh-body)] sm:text-base">
          {t.pages.communitySubtitle}
        </p>
      </header>

      <div className="space-y-4">
        {prompts.map((prompt) => (
          <CommunityPromptCard
            key={prompt.id}
            promptText={prompt.promptText}
          />
        ))}
      </div>
    </div>
  );
}
