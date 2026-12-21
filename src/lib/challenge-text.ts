import type { Challenge, Effort, Locale, Pillar } from "@/lib/types";

const LIGHTER_BY_PILLAR: Record<
  Pillar,
  Record<Effort, { en: string; hi: string }>
> = {
  movement: {
    easy: {
      en: "A 5-minute easy walk or a few gentle stretches.",
      hi: "5 मिनट आराम से टहलें या हल्की स्ट्रेचिंग करें।",
    },
    medium: {
      en: "15-minute easy walk or gentle stretching.",
      hi: "15 मिनट आराम से टहलें या हल्की स्ट्रेचिंग करें।",
    },
    stretch: {
      en: "20-minute easy walk, or stretch and march in place.",
      hi: "20 मिनट आराम से टहलें, या जगह पर चलते हुए स्ट्रेच करें।",
    },
  },
  hydration: {
    easy: {
      en: "One extra glass of water, sipped slowly.",
      hi: "धीरे-धीरे एक अतिरिक्त गिलास पानी पिएँ।",
    },
    medium: {
      en: "Keep a bottle nearby and drink 4 comfortable glasses.",
      hi: "बोतल पास रखें और आराम से 4 गिलास पानी पिएँ।",
    },
    stretch: {
      en: "Sip water through the day and skip one sweet drink.",
      hi: "दिन भर पानी के घूँट लें और एक मीठा पेय छोड़ दें।",
    },
  },
  "mindful-eating": {
    easy: {
      en: "Add one fruit or vegetable to a single meal.",
      hi: "किसी एक भोजन में एक फल या सब्ज़ी जोड़ें।",
    },
    medium: {
      en: "Make one meal a little lighter, with fruit or sabzi on the side.",
      hi: "एक भोजन थोड़ा हल्का रखें और साथ में फल या सब्ज़ी लें।",
    },
    stretch: {
      en: "Choose one homemade meal and pause before seconds.",
      hi: "एक घर का भोजन चुनें और दूसरी बार लेने से पहले रुकें।",
    },
  },
  rest: {
    easy: {
      en: "Take 3 slow breaths or sit quietly for one minute.",
      hi: "3 धीमी साँसें लें या एक मिनट शांत बैठें।",
    },
    medium: {
      en: "10 quiet minutes without a screen, or an earlier bedtime.",
      hi: "बिना स्क्रीन के 10 शांत मिनट, या थोड़ा जल्दी सो जाएँ।",
    },
    stretch: {
      en: "Put the phone away for 20 minutes and rest or read.",
      hi: "20 मिनट फोन दूर रखें और आराम करें या पढ़ें।",
    },
  },
};

const LIGHTER_BY_ID: Record<string, { en: string; hi: string }> = {
  "mov-10": {
    en: "15-minute easy walk or gentle stretching.",
    hi: "15 मिनट आराम से टहलें या हल्की स्ट्रेचिंग करें।",
  },
  "mov-18": {
    en: "Walk as far as feels kind today, even 3,000–4,000 steps.",
    hi: "आज जितना सहज लगे उतना चलें, भले ही 3,000–4,000 कदम हों।",
  },
  "mov-19": {
    en: "20 minutes of easy movement you enjoy.",
    hi: "20 मिनट अपनी पसंद की आसान गतिविधि करें।",
  },
  "hyd-18": {
    en: "Aim for 6 comfortable glasses of water.",
    hi: "आराम से 6 गिलास पानी पीने की कोशिश करें।",
  },
  "eat-18": {
    en: "Eat regular meals and skip one extra sweet or fried bite.",
    hi: "नियमित भोजन करें और एक अतिरिक्त मीठी या तली चीज़ छोड़ दें।",
  },
  "rest-19": {
    en: "Protect 7 hours of rest, or go to bed 30 minutes earlier.",
    hi: "7 घंटे आराम बचाएँ, या 30 मिनट पहले सो जाएँ।",
  },
};

export function lighterVersionFor(challenge: {
  id?: string;
  pillar: Pillar;
  effort: Effort;
  lighterVersion?: string;
  lighterVersionHi?: string;
}): { en: string; hi: string } {
  if (challenge.lighterVersion) {
    return {
      en: challenge.lighterVersion,
      hi: challenge.lighterVersionHi || challenge.lighterVersion,
    };
  }
  if (challenge.id && LIGHTER_BY_ID[challenge.id]) {
    return LIGHTER_BY_ID[challenge.id];
  }
  return LIGHTER_BY_PILLAR[challenge.pillar][challenge.effort];
}

export function localizedChallenge(challenge: Challenge, locale: Locale) {
  const lighter = lighterVersionFor(challenge);
  if (locale === "hi") {
    return {
      title: challenge.titleHi || challenge.title,
      description: challenge.detailHi || challenge.description,
      lighterVersion: lighter.hi,
    };
  }
  return {
    title: challenge.title,
    description: challenge.description,
    lighterVersion: lighter.en,
  };
}
