export type Pillar = "movement" | "hydration" | "mindful-eating" | "rest";

export type Effort = "easy" | "medium" | "stretch";

export type ChallengeSource = "auto" | "manual" | "custom";

export type TabId = "today" | "family" | "explore" | "you";

export type Locale = "en" | "hi";

export const REACTION_EMOJIS = ["👏", "🔥", "💪", "❤️"] as const;

export type ReactionEmoji = (typeof REACTION_EMOJIS)[number];

export interface Challenge {
  id: string;
  title: string;
  description: string;
  titleHi: string;
  detailHi: string;
  pillar: Pillar;
  effort: Effort;
  points: number;
  lighterVersion?: string;
  lighterVersionHi?: string;
}

export interface Member {
  id: string;
  name: string;
  avatar: string;
  points: number;
  streak: number;
  lastCompletedDayId: string | null;
  badges: string[];
  cheersSent: number;
  challengesSet: number;
  graceUsedDayIds?: string[];
}

export interface DailyChallenge {
  dayId: string;
  challenge: Challenge;
  setByMemberId: string;
  setByName: string;
  setAt: string;
  source: ChallengeSource;
}

export interface Completion {
  memberId: string;
  dayId: string;
  completedAt: string;
  points: number;
}

export interface Cheer {
  id: string;
  fromMemberId: string;
  toMemberId: string;
  dayId: string;
  createdAt: string;
}

export interface Reaction {
  id: string;
  fromMemberId: string;
  toMemberId: string;
  dayId: string;
  emoji: ReactionEmoji;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HistoryEntry {
  dayId: string;
  challenge: Challenge;
  setByName: string;
  completedMemberIds: string[];
}

export interface Group {
  code: string;
  name: string;
  createdAt: string;
  members: Member[];
  recentChallengeIds: string[];
  daily: Record<string, DailyChallenge>;
  completions: Completion[];
  cheers: Cheer[];
  history: HistoryEntry[];
  timeZone?: string;
  resetHour?: number;
  reactions?: Reaction[];
  removedMemberIds?: string[];
  updatedAt?: string;
}

export interface Session {
  memberId: string;
  groupCode: string;
}

export interface AppState {
  session: Session | null;
  groups: Record<string, Group>;
  memberships: Record<string, string>;
  locale: Locale;
}

export interface ClaimRequest {
  code: string;
  memberId: string;
  dayId: string;
  challenge: Challenge;
  source: ChallengeSource;
  nowIso?: string;
}

export interface ClaimResult {
  claimed: boolean;
  daily: DailyChallenge;
  group: Group;
}

export interface GroupCycle {
  timeZone: string;
  resetHour: number;
}
