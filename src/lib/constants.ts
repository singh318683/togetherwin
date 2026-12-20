import type { Effort, Pillar } from "@/lib/types";

export const APP_NAME = "TogetherWin";
export const TAGLINE = "Small daily health wins, together";
export const STORAGE_KEY = "togetherwin:v1";
export const LOCALE_KEY = "togetherwin:locale";
export const LEGACY_DEMO_GROUP_CODE = "SUN429";
export const INVITE_CODE_LENGTH = 6;
export const RECENT_CHALLENGE_WINDOW = 14;
export const MAX_GROUP_MEMBERS = 8;

export const PILLARS: { id: Pillar }[] = [
  { id: "movement" },
  { id: "hydration" },
  { id: "mindful-eating" },
  { id: "rest" },
];

export const EFFORTS: { id: Effort; range: string }[] = [
  { id: "easy", range: "20–30" },
  { id: "medium", range: "35–45" },
  { id: "stretch", range: "50–60" },
];

export const AVATARS = ["🌸", "🏃", "🌿", "☀️", "🦁", "🐼", "🌼", "🔥", "🍀", "🎯", "🌈", "⭐"];

