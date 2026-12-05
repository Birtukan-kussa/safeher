import { CommunityPromptCard } from "@/components/community/CommunityPromptCard";

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Community</h1>
        <p className="text-sm text-slate-600">
          Safely moderated topic discussions (P1). New submissions are held as{" "}
          <code>PENDING_REVIEW</code> until a human moderator approves them.
        </p>
      </header>

      <CommunityPromptCard promptText="What respectful practices help make shared campus or workplace spaces safer for everyone?" />
    </div>
  );
}
