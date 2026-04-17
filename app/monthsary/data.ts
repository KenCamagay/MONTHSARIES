export type MonthsaryEntry = {
  id: number;
  slug: string;
  monthLabel: string;
  title: string;
  subtitle: string;
  intro: string;
  dateLabel: string;
  paragraphs: string[];
  promises: {
    title: string;
    desc: string;
  }[];
};

const defaultPromises = [
  {
    title: "To keep choosing you, every day.",
    desc: "Not only when life feels soft and easy, but also in the hard days, the quiet days, and the uncertain ones. My love will keep returning to you.",
  },
  {
    title: "To grow into the man you deserve.",
    desc: "I want to keep becoming better for us—more patient, more understanding, more steady, and more capable of building the life we always talk about.",
  },
  {
    title: "To protect our peace and our future.",
    desc: "I want our love to feel safe. A place where we can heal, dream, rest, and face everything together without losing the tenderness between us.",
  },
  {
    title: "To turn our dreams into real places, real days, real memories.",
    desc: "The trips we imagine, the plans we whisper, the future we keep picturing—I want to make them real with you, little by little, step by step.",
  },
];

function getOrdinalSuffix(n: number) {
  if (n >= 11 && n <= 13) return "th";
  const last = n % 10;
  if (last === 1) return "st";
  if (last === 2) return "nd";
  if (last === 3) return "rd";
  return "th";
}

function makeParagraphs(month: number) {
  const ordinal = `${month}${getOrdinalSuffix(month)}`;

  return [
    `My love, happy ${ordinal} monthsary. Another month has passed, and somehow my heart still finds new ways to love you more. Even in the most ordinary days, you make life feel softer, warmer, and worth looking forward to.`,
    `Thank you for staying with me through every version of this journey—the sweet days, the heavy days, the quiet days, and the days when we are still learning each other. No matter what kind of month it has been, one truth never changes: I still choose you.`,
    `I hope this little letter reminds you that you are deeply loved. You are my comfort, my safe place, my favorite person, and the one I still imagine beside me in every dream I have for the future.`,
    `I may not always know how to say everything perfectly, but please believe this with all your heart: I am grateful for you, proud of us, and still certain that loving you is one of the best things my life has ever known.`,
  ];
}

function makePlaceholderMonth(month: number): MonthsaryEntry {
  const ordinal = `${month}${getOrdinalSuffix(month)}`;

  return {
    id: month,
    slug: ordinal,
    monthLabel: `${ordinal} Monthsary`,
    title: `Another month, and still it is you.`,
    subtitle:
      "Another page in our love story, another reminder that my heart still belongs with you.",
    intro: `A small love letter for our ${ordinal} monthsary.`,
    dateLabel: "Since April 18, 2023",
    paragraphs: makeParagraphs(month),
    promises: defaultPromises,
  };
}

export const monthsaryEntries: MonthsaryEntry[] = Array.from(
  { length: 35 },
  (_, index) => makePlaceholderMonth(index + 1)
);

monthsaryEntries[34] = {
  id: 35,
  slug: "35th",
  monthLabel: "35th Monthsary",
  title: "A love that keeps choosing the same person.",
  subtitle:
    "For Riza, from Ken — for the woman I call my wife, my safe place, my future, and the home my heart keeps returning to.",
  intro:
    "This page was made to hold a love that words can barely contain—soft, steady, and certain.",
  dateLabel: "Since April 18, 2023",
  paragraphs: [
    "I'm trying to be someone worth keeping, someone you will never regret loving. I'm trying to be better, trying to grow, trying to be free so we can go to all the places you dream of. I'm saving every bit of money I can, just so I can give you the things you deserve.",
    "I've learned to stay strong even when we're angry and hurt each other with words. I've tried to understand everything, even when things are difficult. Kahit murahin mo pa ako minsan, kahit ano pang sabihin mo kapag galit ka, ikaw pa rin ang taong gusto kong makasama habang buhay.",
    "I didn't do all of this because I owe you something, or because I had no one else. I did it because I love you. I saw how worth it you are. I saw a future with you—our future. A future filled with the dreams we talked about, the places we want to go, and the life we want to build together.",
    "Baby, I love you so much. This isn't puppy love, and it's not childish love. It's not the kind of love you only see in movies. This is the kind of love that chooses the same person every day, no matter what happens.",
    "Every friend who knows you knows you as my wife—not just my girlfriend, not just my jowa, not just my bebe. To them, you're the woman I want to spend my life with. Even in my family, I talk about you all the time. I tell my mom about you almost every day.",
    "Loving you changed me in ways I never expected. You made me want to grow, to become a better man, not just for you but for the life we want to build together. Because of you, I learned patience, strength, and the courage to keep trying even when things are hard.",
    "It's not just the big dreams I love about us. It's the small moments too—the conversations, the laughs, the simple times when it's just you and me. Those moments make me realize that happiness for me isn't a place or a thing. It's being with you.",
    "This may not be the perfect love letter you were hoping for, but the truth is, I can't fully express how much I love you. Words, letters, poems, stories—none of them are enough to contain what I feel for you.",
    "I love you so much, mi amor.",
    "May this love last—a love that never wavers. A love that has seen many fights yet still stands strong. The kind of love you only find once in a lifetime.",
    "Everything is better with you, everything has been better since you, my love.",
  ],
  promises: defaultPromises,
};

export function getMonthsaryBySlug(slug: string) {
  return monthsaryEntries.find((entry) => entry.slug === slug);
}