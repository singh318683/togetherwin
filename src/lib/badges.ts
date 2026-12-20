export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  nameHi: string;
  descriptionHi: string;
  emoji: string;
}

export const BADGES: BadgeDefinition[] = [
  {
    id: "first-win",
    name: "First Win",
    description: "Completed your first daily challenge.",
    nameHi: "पहली जीत",
    descriptionHi: "अपनी पहली रोज़ की चुनौती पूरी की।",
    emoji: "🌱",
  },
  {
    id: "early-bird",
    name: "Early Bird Setter",
    description: "Locked in the day's challenge for your group.",
    nameHi: "सुबह की चुनौती तय करने वाले",
    descriptionHi: "अपने ग्रुप के लिए दिन की चुनौती तय की।",
    emoji: "🐦",
  },
  {
    id: "spark-3",
    name: "3-Day Spark",
    description: "Showed up three days in a row.",
    nameHi: "3 दिन की चमक",
    descriptionHi: "लगातार तीन दिन हाज़िर रहे।",
    emoji: "✨",
  },
  {
    id: "streak-7",
    name: "7-Day Streak",
    description: "Kept a full week of daily wins.",
    nameHi: "7 दिन की लय",
    descriptionHi: "पूरा सप्ताह रोज़ की जीत बनाए रखी।",
    emoji: "🔥",
  },
  {
    id: "club-250",
    name: "250 Points Club",
    description: "Earned 250 honor-system points.",
    nameHi: "250 अंक क्लब",
    descriptionHi: "भरोसे वाले 250 अंक कमाए।",
    emoji: "🏅",
  },
  {
    id: "cheerleader",
    name: "Family Cheerleader",
    description: "Sent five cheers to people you care about.",
    nameHi: "परिवार के हौसला देने वाले",
    descriptionHi: "अपनों को पाँच बार हौसला दिया।",
    emoji: "👏",
  },
];

export function badgeById(id: string): BadgeDefinition | undefined {
  return BADGES.find((badge) => badge.id === id);
}
