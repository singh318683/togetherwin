import type { Effort, Pillar } from "@/lib/types";

export const APP_NAME = "TogetherWin";
export const TAGLINE = "Small daily health wins, together";
export const STORAGE_KEY = "togetherwin:v1";
export const DEMO_GROUP_CODE = "SUN429";
export const DEMO_GROUP_NAME = "Demo Family";
export const INVITE_CODE_LENGTH = 6;
export const RECENT_CHALLENGE_WINDOW = 14;
export const MAX_GROUP_MEMBERS = 8;

export const PILLARS: { id: Pillar; label: string; hint: string }[] = [
  { id: "movement", label: "Movement", hint: "Active living" },
  { id: "hydration", label: "Hydration", hint: "Daily refresh" },
  { id: "mindful-eating", label: "Mindful Eating", hint: "Honor-system meals" },
  { id: "rest", label: "Rest & Mindfulness", hint: "Recharge and calm" },
];

export const EFFORTS: { id: Effort; label: string; range: string }[] = [
  { id: "easy", label: "Easy", range: "20–30 pts" },
  { id: "medium", label: "Medium", range: "35–45 pts" },
  { id: "stretch", label: "Stretch", range: "50–60 pts" },
];

export const AVATARS = ["🌸", "🏃", "🌿", "☀️", "🦁", "🐼", "🌼", "🔥", "🍀", "🎯", "🌈", "⭐"];

export const PILLAR_LABEL: Record<Pillar, string> = {
  movement: "Movement",
  hydration: "Hydration",
  "mindful-eating": "Mindful Eating",
  rest: "Rest & Mindfulness",
};

export const EFFORT_LABEL: Record<Effort, string> = {
  easy: "Easy",
  medium: "Medium",
  stretch: "Stretch",
};
