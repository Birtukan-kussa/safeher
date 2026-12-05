import { AssistantPanel } from "@/components/assistant/AssistantPanel";

export default function AssistantPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Ask SafeHer</h1>
        <p className="text-sm text-slate-600">
          AI assistant grounded in approved SafeHer knowledge sources, with a
          safe fallback when a question falls outside verified material.
        </p>
      </header>

      <AssistantPanel />
    </div>
  );
}
