import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  HandHelping,
  HeartHandshake,
  MessageCircle,
  Scale,
  Share2,
  ShieldCheck,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { CommunityTopic, TopicIcon, TopicTone } from "@/lib/community-topics";

export const TONES: Record<
  TopicTone,
  { from: string; to: string; text: string; icon: string }
> = {
  purple: { from: "#e6d9f8", to: "#c9b0ec", text: "#2b1b3d", icon: "#6b46a8" },
  mint: { from: "#d9f2e4", to: "#b4e1c9", text: "#1d3b2c", icon: "#2f7d57" },
  lavender: { from: "#f3dff2", to: "#dcc6f0", text: "#2b1b3d", icon: "#8a4fa0" },
  deep: { from: "#7a55b0", to: "#4b327f", text: "#ffffff", icon: "#5b3d92" },
  teal: { from: "#cdeee6", to: "#a6d9cf", text: "#123a35", icon: "#2a7f74" },
};

export const TOPIC_ICONS: Record<TopicIcon, LucideIcon> = {
  heart: HeartHandshake,
  school: GraduationCap,
  stereotype: Scale,
  witness: HandHelping,
  privacy: ShieldCheck,
  allies: Users,
  rural: Sprout,
  workplace: Briefcase,
  share: Share2,
  disagree: MessageCircle,
};

export function TopicCard({ topic }: { topic: CommunityTopic }) {
  const tone = TONES[topic.tone];
  const Icon = TOPIC_ICONS[topic.icon];

  return (
    <Link
      href={`/community/${topic.id}`}
      style={{
        backgroundImage: `linear-gradient(145deg, ${tone.from}, ${tone.to})`,
        color: tone.text,
      }}
      className="group flex min-h-[280px] flex-col justify-between rounded-3xl p-5 shadow-sm outline-none transition motion-safe:hover:-translate-y-1 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-[#6b46a8]/50"
    >
      <h2 className="text-lg font-semibold leading-snug">{topic.text}</h2>

      <div className="flex justify-center py-4">
        <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/85 shadow-inner">
          <Icon size={36} color={tone.icon} aria-hidden="true" />
        </span>
      </div>

      <span className="inline-flex items-center gap-1 text-sm font-semibold">
        Join the discussion
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition motion-safe:group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}