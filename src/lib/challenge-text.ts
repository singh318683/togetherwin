import type { Challenge, Locale } from "@/lib/types";

export function localizedChallenge(challenge: Challenge, locale: Locale) {
  if (locale === "hi") {
    return {
      title: challenge.titleHi || challenge.title,
      description: challenge.detailHi || challenge.description,
    };
  }
  return {
    title: challenge.title,
    description: challenge.description,
  };
}
