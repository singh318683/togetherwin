import { DEMO_GROUP_CODE, DEMO_GROUP_NAME } from "@/lib/constants";
import { getChallengeById } from "@/data/challenges";
import { getPreviousDayId } from "@/lib/ist";
import type { Group, Member } from "@/lib/types";

function member(
  id: string,
  name: string,
  avatar: string,
  points: number,
  streak: number,
  lastCompletedDayId: string | null,
  badges: string[],
): Member {
  return {
    id,
    name,
    avatar,
    points,
    streak,
    lastCompletedDayId,
    badges,
    cheersSent: name === "Priya" ? 4 : 1,
    challengesSet: name === "Priya" ? 3 : 1,
  };
}

export function createDemoGroup(currentDayId: string): Group {
  const yesterday = getPreviousDayId(currentDayId);
  const twoDaysAgo = getPreviousDayId(yesterday);
  const walk = getChallengeById("mov-10")!;
  const water = getChallengeById("hyd-09")!;

  return {
    code: DEMO_GROUP_CODE,
    name: DEMO_GROUP_NAME,
    createdAt: new Date().toISOString(),
    members: [
      member("demo-priya", "Priya", "🌸", 210, 4, yesterday, [
        "first-win",
        "early-bird",
        "spark-3",
      ]),
      member("demo-rohan", "Rohan", "🏃", 185, 3, yesterday, [
        "first-win",
        "early-bird",
        "spark-3",
      ]),
      member("demo-asha", "Asha", "🌿", 160, 2, yesterday, ["first-win", "early-bird"]),
      member("demo-kabir", "Kabir", "☀️", 95, 1, twoDaysAgo, ["first-win", "early-bird"]),
    ],
    recentChallengeIds: ["mov-10", "hyd-09", "eat-01"],
    daily: {},
    completions: [
      {
        memberId: "demo-priya",
        dayId: yesterday,
        completedAt: new Date().toISOString(),
        points: walk.points,
      },
      {
        memberId: "demo-rohan",
        dayId: yesterday,
        completedAt: new Date().toISOString(),
        points: walk.points,
      },
      {
        memberId: "demo-asha",
        dayId: yesterday,
        completedAt: new Date().toISOString(),
        points: walk.points,
      },
    ],
    cheers: [],
    history: [
      {
        dayId: yesterday,
        challenge: walk,
        setByName: "Priya",
        completedMemberIds: ["demo-priya", "demo-rohan", "demo-asha"],
      },
      {
        dayId: twoDaysAgo,
        challenge: water,
        setByName: "Rohan",
        completedMemberIds: ["demo-priya", "demo-rohan"],
      },
    ],
  };
}

export const DEMO_MEMBER_IDS = [
  "demo-priya",
  "demo-rohan",
  "demo-asha",
  "demo-kabir",
] as const;
