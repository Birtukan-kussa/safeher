interface CommunityPromptCardProps {
  promptText: string;
  moderationStatus?: "PENDING_REVIEW" | "APPROVED";
}

export function CommunityPromptCard({
  promptText,
  moderationStatus = "PENDING_REVIEW",
}: CommunityPromptCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-teal-800">
          Community prompt
        </span>
        <span className="rounded-full border border-slate-300 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          Hold policy: {moderationStatus}
        </span>
      </div>
      <p className="text-sm text-slate-800">{promptText}</p>
      <p className="text-xs text-slate-600">
        New submissions are never auto-published and do not ask for personal
        experiences. A human moderator reviews every post before display.
      </p>
    </article>
  );
}
