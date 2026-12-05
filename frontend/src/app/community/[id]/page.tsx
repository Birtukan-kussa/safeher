"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock, Flag, TriangleAlert } from "lucide-react";
import { TONES, TOPIC_ICONS } from "@/components/community/TopicCard";
import {
  COMMUNITY_RULES,
  COMMUNITY_TOPICS,
  SAMPLE_POSTS,
} from "@/lib/community-topics";

// Flags phone numbers, emails and links before the post is sent.
const SENSITIVE = /(\+?\d[\d\s-]{7,})|([\w.-]+@[\w-]+\.\w+)|(https?:\/\/|www\.)/i;

function randomAlias() {
  const code = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .toUpperCase()
    .padStart(4, "0");
  return `Community Member ${code}`;
}

export default function CommunityThreadPage() {
  const params = useParams<{ id: string }>();
  const topic = COMMUNITY_TOPICS.find((t) => t.id === params.id);

  const [text, setText] = useState("");
  const [alias, setAlias] = useState<string | null>(null);
  const [reported, setReported] = useState<string[]>([]);

  if (!topic) {
    return (
      <div className="mx-auto max-w-3xl space-y-3">
        <p className="text-(--sh-body)">This discussion was not found.</p>
        <Link href="/community" className="font-semibold text-[#6b46a8] underline">
          Back to all prompts
        </Link>
      </div>
    );
  }

  const tone = TONES[topic.tone];
  const Icon = TOPIC_ICONS[topic.icon];
  const looksSensitive = SENSITIVE.test(text);
  const canSubmit = text.trim().length > 0 && !looksSensitive;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    // Later: POST /community/prompts/:id/posts -> saved as PENDING_REVIEW.
    // The post is NOT added to the visible list. A moderator approves it first.
    setAlias(randomAlias());
    setText("");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/community"
        className="inline-flex items-center gap-1 text-sm font-semibold text-[#6b46a8] hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        All prompts
      </Link>

      <header
        style={{
          backgroundImage: `linear-gradient(145deg, ${tone.from}, ${tone.to})`,
          color: tone.text,
        }}
        className="flex items-start gap-4 rounded-3xl p-6"
      >
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/85">
          <Icon size={28} color={tone.icon} aria-hidden="true" />
        </span>
        <h1 className="text-xl font-bold leading-snug sm:text-2xl">{topic.text}</h1>
      </header>

      <section
        aria-labelledby="rules-heading"
        className="rounded-2xl border border-[#e4d9f2] bg-white p-5 text-[#2b1b3d]"
      >
        <h2 id="rules-heading" className="font-semibold">
          Community rules
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {COMMUNITY_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-[#e4d9f2] bg-white p-5 text-[#2b1b3d]">
        {alias ? (
          <div role="status" className="space-y-3">
            <p className="flex items-start gap-2 rounded-xl bg-[#efe6fa] p-3 text-sm">
              <Clock size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                Thank you. Your post is held for review (PENDING_REVIEW). A person
                reviews every post before it appears. If it is approved, it will show as{" "}
                <strong>{alias}</strong>.
              </span>
            </p>
            <button
              type="button"
              onClick={() => setAlias(null)}
              className="text-sm font-semibold text-[#6b46a8] underline"
            >
              Write another post
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <label htmlFor="community-post" className="block font-semibold">
              Share your thoughts or challenges on this topic
            </label>
            <p className="text-xs text-[#5a4a70]">
              Your post will show a random label such as &quot;Community Member 7F3A&quot;.
              Anonymous does not mean untraceable: we may process limited technical data
              for security and moderation.
            </p>
            <textarea
              id="community-post"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
              rows={4}
              className="w-full rounded-xl border border-[#d6c8ea] bg-white p-3 text-[#2b1b3d] outline-none focus:ring-4 focus:ring-[#6b46a8]/30"
            />
            <div className="flex items-center justify-between text-xs text-[#5a4a70]">
              <span>{text.length}/500</span>
            </div>

            {looksSensitive && (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-xl bg-[#fff4d6] p-3 text-sm font-medium text-[#805500]"
              >
                <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                Warning: this looks like it has a phone number, email or link. Please
                remove it before you post.
              </p>
            )}

            <button
              type="submit"
              disabled={!canSubmit}
              className="rounded-full bg-[#6b46a8] px-6 py-2.5 font-semibold text-white transition hover:bg-[#573788] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Post anonymously
            </button>
          </form>
        )}
      </section>

      <section aria-labelledby="posts-heading" className="space-y-3">
        <h2 id="posts-heading" className="text-lg font-semibold text-(--sh-heading)">
          Discussion <span className="text-sm font-normal">(sample posts, demo data)</span>
        </h2>
        <ul className="space-y-3">
          {SAMPLE_POSTS.map((p) => (
            <li
              key={p.id}
              className="rounded-2xl border border-[#e4d9f2] bg-white p-4 text-[#2b1b3d]"
            >
              <p className="text-sm font-semibold text-[#6b46a8]">{p.alias}</p>
              <p className="mt-1">{p.body}</p>
              {reported.includes(p.id) ? (
                <p className="mt-2 text-xs text-[#5a4a70]">
                  Reported. A moderator will review this post.
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setReported((r) => [...r, p.id])}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#5a4a70] underline"
                >
                  <Flag size={12} aria-hidden="true" />
                  Report this post
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}