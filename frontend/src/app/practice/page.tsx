import { ScenarioCard } from "@/components/scenarios/ScenarioCard";

export default function PracticePage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Practice</h1>
        <p className="text-sm text-slate-600">
          Fictional, expert-reviewed &ldquo;What would you do?&rdquo; scenarios
          with content warnings and a skip option.
        </p>
      </header>

      <ScenarioCard
        title="Supporting a classmate experiencing verbal harassment"
        contentWarning="This fictional scenario mentions workplace or campus verbal harassment. You can skip it at any time."
        prompt="A peer shares that someone in a study group repeatedly makes unwelcome comments after being asked to stop. What safe step could you take first?"
      />
    </div>
  );
}
