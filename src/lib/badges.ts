export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  emoji: string;
}

export const BADGES: BadgeDefinition[] = [
  {
    id: "first-win",
    name: "First Win",
    description: "Completed your first daily challenge.",
    emoji: "🌱",
  },
  {
    id: "early-bird",
    name: "Early Bird Setter",
    description: "Locked in the day's challenge for your group.",
    emoji: "🐦",
  },
  {
    id: "spark-3",
    name: "3-Day Spark",
    description: "Showed up three days in a row.",
    emoji: "✨",
  },
  {
    id: "streak-7",
    name: "7-Day Streak",
    description: "Kept a full week of daily wins.",
    emoji: "🔥",
  },
  {
    id: "club-250",
    name: "250 Points Club",
    description: "Earned 250 honor-system points.",
    emoji: "🏅",
  },
  {
    id: "cheerleader",
    name: "Family Cheerleader",
    description: "Sent five cheers to people you care about.",
    emoji: "👏",
  },
];

export function badgeById(id: string): BadgeDefinition | undefined {
  return BADGES.find((badge) => badge.id === id);
}
