"use client";

import { useState } from "react";

interface ScenarioCardProps {
  title: string;
  contentWarning: string;
  prompt: string;
}

export function ScenarioCard({
  title,
  contentWarning,
  prompt,
}: ScenarioCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [skipped, setSkipped] = useState(false);

  if (skipped) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-sm font-medium text-slate-800">
          Scenario skipped. You can choose another topic or return to learning
          paths whenever you feel ready.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="space-y-1">
        <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          Fictional scenario
        </span>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      </div>

      {!revealed ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 space-y-3">
          <p className="text-sm text-amber-950">
            <strong>Content warning:</strong> {contentWarning}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="rounded-lg bg-teal-700 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Continue to scenario
            </button>
            <button
              type="button"
              onClick={() => setSkipped(true)}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Skip this scenario
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-slate-700">{prompt}</p>
          <p className="text-xs text-slate-500">
            Connect to <code>GET /api/v1/scenarios</code> and{" "}
            <code>POST /api/v1/scenarios/:id/answers</code> to load choices and
            reviewed feedback.
          </p>
        </div>
      )}
    </section>
  );
}
