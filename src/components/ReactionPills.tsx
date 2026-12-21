"use client";

import { useApp } from "@/components/AppProvider";
import { hasReacted, reactionCounts } from "@/lib/game";
import { REACTION_EMOJIS, type ReactionEmoji } from "@/lib/types";

export function ReactionPills({ toMemberId }: { toMemberId: string }) {
  const { group, member, dayId, react } = useApp();
  if (!group || !member) return null;
  const counts = reactionCounts(group, toMemberId, dayId);

  return (
    <div className="flex flex-wrap gap-1">
      {REACTION_EMOJIS.map((emoji) => {
        const active = hasReacted(group, member.id, toMemberId, dayId, emoji);
        const count = counts[emoji as ReactionEmoji];
        return (
          <button
            key={emoji}
            className={`rounded-full px-2 py-1 text-sm ${
              active ? "bg-mint ring-1 ring-forest" : "bg-white"
            }`}
            onClick={() => void react(toMemberId, emoji)}
          >
            {emoji}
            {count > 0 ? ` ${count}` : ""}
          </button>
        );
      })}
    </div>
  );
}
