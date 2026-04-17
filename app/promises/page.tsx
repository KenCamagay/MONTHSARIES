"use client";

import { useEffect, useMemo, useState } from "react";
import SiteShell from "../components/SiteShell";
import ScrollReveal from "../components/ScrollReveal";

type PromiseCategory =
  | "Love"
  | "Loyalty"
  | "Comfort"
  | "Growth"
  | "Future"
  | "Faith";

type PromiseItem = {
  text: string;
  category: PromiseCategory;
};

const promises: PromiseItem[] = [
  { text: "I promise to keep choosing you every single day.", category: "Love" },
  { text: "I promise to love you even on the days when love feels quiet.", category: "Love" },
  { text: "I promise to stay gentle with your heart.", category: "Comfort" },
  { text: "I promise to listen when you need to be heard.", category: "Comfort" },
  { text: "I promise to never stop trying for us.", category: "Loyalty" },
  { text: "I promise to protect our peace.", category: "Comfort" },
  { text: "I promise to be honest with you always.", category: "Loyalty" },
  { text: "I promise to stay when life gets hard.", category: "Loyalty" },
  { text: "I promise to remind you how loved you are.", category: "Love" },
  { text: "I promise to be patient with your healing and your growth.", category: "Growth" },

  { text: "I promise to celebrate even your smallest wins.", category: "Love" },
  { text: "I promise to comfort you on your hardest days.", category: "Comfort" },
  { text: "I promise to never make you feel alone in this relationship.", category: "Loyalty" },
  { text: "I promise to keep learning how to love you better.", category: "Growth" },
  { text: "I promise to pray for you and for us.", category: "Faith" },
  { text: "I promise to respect your feelings, even when I do not fully understand them yet.", category: "Comfort" },
  { text: "I promise to keep your trust safe.", category: "Loyalty" },
  { text: "I promise to speak to you with love, especially when we disagree.", category: "Comfort" },
  { text: "I promise to never stop being grateful for you.", category: "Love" },
  { text: "I promise to keep building our future little by little.", category: "Future" },

  { text: "I promise to remember the details that matter to you.", category: "Love" },
  { text: "I promise to keep making time for you.", category: "Love" },
  { text: "I promise to make our relationship feel like home.", category: "Comfort" },
  { text: "I promise to reassure you when your heart feels heavy.", category: "Comfort" },
  { text: "I promise to make space for your dreams.", category: "Future" },
  { text: "I promise to support the woman you are becoming.", category: "Growth" },
  { text: "I promise to be proud of you loudly and softly.", category: "Love" },
  { text: "I promise to stay loyal to you in thought, word, and action.", category: "Loyalty" },
  { text: "I promise to never treat your love as something ordinary.", category: "Love" },
  { text: "I promise to choose understanding before pride.", category: "Growth" },

  { text: "I promise to keep our memories alive.", category: "Love" },
  { text: "I promise to hold your hand through every season of life.", category: "Loyalty" },
  { text: "I promise to be your safe place.", category: "Comfort" },
  { text: "I promise to keep laughing with you.", category: "Love" },
  { text: "I promise to help carry your burdens when I can.", category: "Comfort" },
  { text: "I promise to be soft with you after hard days.", category: "Comfort" },
  { text: "I promise to never stop flirting with you.", category: "Love" },
  { text: "I promise to keep dating you even when we have been together for years.", category: "Love" },
  { text: "I promise to make you feel beautiful.", category: "Love" },
  { text: "I promise to remind you that you are enough.", category: "Comfort" },

  { text: "I promise to stay sincere with my love.", category: "Love" },
  { text: "I promise to make room for both your strength and your softness.", category: "Comfort" },
  { text: "I promise to never weaponize your vulnerabilities.", category: "Loyalty" },
  { text: "I promise to remember that it is us versus the problem.", category: "Growth" },
  { text: "I promise to never let anger speak louder than love.", category: "Growth" },
  { text: "I promise to be someone you can depend on.", category: "Loyalty" },
  { text: "I promise to be careful with the words I use when your heart is open.", category: "Comfort" },
  { text: "I promise to notice when you are tired, even when you say you are fine.", category: "Love" },
  { text: "I promise to keep finding ways to make you smile.", category: "Love" },
  { text: "I promise to love the version of you that is still growing.", category: "Growth" },

  { text: "I promise to stay even in the uncomfortable conversations.", category: "Growth" },
  { text: "I promise to apologize when I am wrong.", category: "Growth" },
  { text: "I promise to forgive with maturity and sincerity.", category: "Growth" },
  { text: "I promise to value your presence more than any distraction.", category: "Love" },
  { text: "I promise to create a life with you that feels warm and peaceful.", category: "Future" },
  { text: "I promise to keep your secrets safe.", category: "Loyalty" },
  { text: "I promise to never make fun of the things you are sensitive about.", category: "Comfort" },
  { text: "I promise to cheer for you in rooms you have not entered yet.", category: "Growth" },
  { text: "I promise to be your calm when life becomes too loud.", category: "Comfort" },
  { text: "I promise to let you rest in my love.", category: "Comfort" },

  { text: "I promise to keep our relationship private in the ways that protect it and beautiful in the ways that honor it.", category: "Loyalty" },
  { text: "I promise to look at you like I am still falling in love.", category: "Love" },
  { text: "I promise to treat your heart like something precious.", category: "Love" },
  { text: "I promise to learn your silences, not just your words.", category: "Comfort" },
  { text: "I promise to keep making memories worth remembering.", category: "Future" },
  { text: "I promise to keep working on myself for the life we want together.", category: "Growth" },
  { text: "I promise to hold onto tenderness.", category: "Love" },
  { text: "I promise to never stop being affectionate with you.", category: "Love" },
  { text: "I promise to understand that some days you need comfort more than solutions.", category: "Comfort" },
  { text: "I promise to speak life into your insecurities.", category: "Comfort" },

  { text: "I promise to love you in ways you can actually feel.", category: "Love" },
  { text: "I promise to notice the little things that make you, you.", category: "Love" },
  { text: "I promise to keep our inside jokes alive.", category: "Love" },
  { text: "I promise to be the kind of partner who adds peace, not pressure.", category: "Comfort" },
  { text: "I promise to grow with you, not away from you.", category: "Growth" },
  { text: "I promise to stand by you when things are uncertain.", category: "Loyalty" },
  { text: "I promise to make our future feel possible.", category: "Future" },
  { text: "I promise to never stop admiring your heart.", category: "Love" },
  { text: "I promise to help turn your fears into something lighter.", category: "Comfort" },
  { text: "I promise to choose softness over ego.", category: "Growth" },

  { text: "I promise to make ordinary days feel special with you.", category: "Love" },
  { text: "I promise to stay curious about your heart.", category: "Love" },
  { text: "I promise to never stop becoming better for us.", category: "Growth" },
  { text: "I promise to hold your sadness without making you feel like a burden.", category: "Comfort" },
  { text: "I promise to remember that love is also in consistency.", category: "Loyalty" },
  { text: "I promise to keep romance alive in simple ways.", category: "Love" },
  { text: "I promise to never forget where we started.", category: "Love" },
  { text: "I promise to thank God for you often.", category: "Faith" },
  { text: "I promise to make you feel pursued, not taken for granted.", category: "Love" },
  { text: "I promise to believe in our love when things feel heavy.", category: "Faith" },

  { text: "I promise to make our love feel safe enough to grow.", category: "Growth" },
  { text: "I promise to be your peace after chaos.", category: "Comfort" },
  { text: "I promise to be careful with what matters to you.", category: "Love" },
  { text: "I promise to stay faithful to the future we keep dreaming about.", category: "Future" },
  { text: "I promise to be the man who keeps his word.", category: "Loyalty" },
  { text: "I promise to still choose you in the quiet years, not just the exciting ones.", category: "Love" },
  { text: "I promise to keep your name in my prayers and your happiness in my plans.", category: "Faith" },
  { text: "I promise to build a home in my heart that only you can live in.", category: "Love" },
  { text: "I promise to make loving you feel intentional, not accidental.", category: "Love" },
  { text: "I promise to meet your softness with softness.", category: "Comfort" },

  { text: "I promise to keep proving that my love is not temporary.", category: "Loyalty" },
  { text: "I promise to love you like you are my answered prayer.", category: "Faith" },
  { text: "I promise to keep coming home to you, in every way that matters.", category: "Love" },
  { text: "I promise to remember your favorite little things, even the ones you mention only once.", category: "Love" },
  { text: "I promise to save good memories for the days when your heart needs reminding.", category: "Comfort" },
  { text: "I promise to be the kind of love that feels steady, not confusing.", category: "Loyalty" },
  { text: "I promise to dream seriously about the life we want, not just talk about it.", category: "Future" },
  { text: "I promise to keep making you feel like my wife in the way I love, honor, and choose you.", category: "Love" },

  { text: "I promise to remember your cravings and your comfort food when you have a hard day.", category: "Love" },
  { text: "I promise to stay patient when your heart is tired and your mind is full.", category: "Comfort" },
  { text: "I promise to keep saving for the places we dream of going together.", category: "Future" },
  { text: "I promise to never get tired of calling you my wife.", category: "Love" },
  { text: "I promise to keep the little things you love in mind, because little things are never little when it comes to you.", category: "Love" },
  { text: "I promise to love you in private, in public, and in every ordinary moment in between.", category: "Loyalty" },
  { text: "I promise to stay soft with you, even when the world makes life feel hard.", category: "Comfort" },
  { text: "I promise to build the kind of future with you that feels peaceful, stable, and full of love.", category: "Future" },
];

const categories = ["All", "Love", "Loyalty", "Comfort", "Growth", "Future", "Faith"] as const;
type FilterCategory = (typeof categories)[number];

function getPromiseOfTheDayIndex(length: number) {
  const start = new Date("2023-04-18T00:00:00");
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.abs(diffDays) % length;
}

function categoryClass(category: PromiseCategory) {
  switch (category) {
    case "Love":
      return "bg-rose-300/15 text-rose-100 ring-1 ring-rose-200/20";
    case "Loyalty":
      return "bg-white/10 text-white ring-1 ring-white/15";
    case "Comfort":
      return "bg-fuchsia-300/10 text-rose-50 ring-1 ring-fuchsia-200/15";
    case "Growth":
      return "bg-amber-200/10 text-amber-50 ring-1 ring-amber-200/15";
    case "Future":
      return "bg-pink-300/10 text-pink-50 ring-1 ring-pink-200/15";
    case "Faith":
      return "bg-slate-200/10 text-slate-50 ring-1 ring-slate-200/15";
  }
}

export default function PromisesPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("All");
  const [featuredIndex, setFeaturedIndex] = useState(0);

  useEffect(() => {
    setFeaturedIndex(Math.floor(Math.random() * promises.length));
  }, []);

  const promiseOfTheDay = promises[getPromiseOfTheDayIndex(promises.length)];
  const featuredPromise = promises[featuredIndex];

  const favoritePromises: PromiseItem[] = [
    { text: "I promise to keep choosing you every single day.", category: "Love" },
    { text: "I promise to stay when life gets hard.", category: "Loyalty" },
    { text: "I promise to build the kind of future with you that feels peaceful, stable, and full of love.", category: "Future" },
  ];

  const filteredPromises = useMemo(() => {
    const q = query.trim().toLowerCase();

    return promises.filter((promise) => {
      const categoryMatch =
        selectedCategory === "All" || promise.category === selectedCategory;

      const queryMatch =
        !q ||
        promise.text.toLowerCase().includes(q) ||
        promise.category.toLowerCase().includes(q);

      return categoryMatch && queryMatch;
    });
  }, [query, selectedCategory]);

  const categoryCounts = useMemo(
    () => ({
      Love: promises.filter((p) => p.category === "Love").length,
      Loyalty: promises.filter((p) => p.category === "Loyalty").length,
      Comfort: promises.filter((p) => p.category === "Comfort").length,
      Growth: promises.filter((p) => p.category === "Growth").length,
      Future: promises.filter((p) => p.category === "Future").length,
      Faith: promises.filter((p) => p.category === "Faith").length,
    }),
    []
  );

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 pt-10 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="glass rounded-[2rem] p-8 sm:p-10 lg:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
              118 Promises
            </p>

            <h1 className="mt-4 font-serif text-5xl text-white sm:text-6xl">
              A hundred promises for you
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-rose-50/78 sm:text-lg">
              This page holds the promises I want to keep for you, for us, and for
              the life we are building together. Some are soft, some are deep,
              some are simple, and some are the kind only your heart would understand.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Total promises", value: "118" },
                { label: "Written for", value: "Riza" },
                { label: "Written by", value: "Ken" },
              ].map((item, index) => (
                <ScrollReveal key={item.label} delay={index * 0.07} y={24}>
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                    <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                      {item.label}
                    </p>
                    <h2 className="mt-2 font-serif text-4xl text-white">
                      {item.value}
                    </h2>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
              Favorite promises
            </p>
            <h2 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
              The ones closest to my heart
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {favoritePromises.map((promise, index) => (
            <ScrollReveal key={promise.text} delay={index * 0.08} y={24}>
              <div className="glass h-full min-h-[260px] rounded-[1.8rem] p-6">
  
                <span
                  className={`inline-flex rounded-full px-4 py-2 text-sm font-medium ${categoryClass(
                    promise.category
                  )}`}
                >
                  {promise.category}
                </span>
                <p className="mt-5 font-serif text-3xl leading-snug text-white">
                  {promise.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <ScrollReveal>
            <div className="glass rounded-[2rem] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                Featured promise
              </p>

              <blockquote className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl">
                “{featuredPromise.text}”
              </blockquote>

              <div className="mt-5">
                <span
                  className={`inline-flex rounded-full px-4 py-2 text-sm font-medium ${categoryClass(
                    featuredPromise.category
                  )}`}
                >
                  {featuredPromise.category}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-rose-50/72 sm:text-base">
                A different promise is highlighted each time the page opens, but
                every single one is meant for the same person: you.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="glass rounded-[2rem] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                Promise of the day
              </p>

              <blockquote className="mt-4 font-serif text-2xl leading-snug text-white sm:text-3xl">
                “{promiseOfTheDay.text}”
              </blockquote>

              <div className="mt-5">
                <span
                  className={`inline-flex rounded-full px-4 py-2 text-sm font-medium ${categoryClass(
                    promiseOfTheDay.category
                  )}`}
                >
                  {promiseOfTheDay.category}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-rose-50/72">
                This one changes automatically each day, like a little reminder of
                the love I want to keep living out.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-6 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
              Categories
            </p>
            <h2 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
              Different ways I want to love you
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[
            { name: "Love", count: categoryCounts.Love },
            { name: "Loyalty", count: categoryCounts.Loyalty },
            { name: "Comfort", count: categoryCounts.Comfort },
            { name: "Growth", count: categoryCounts.Growth },
            { name: "Future", count: categoryCounts.Future },
            { name: "Faith", count: categoryCounts.Faith },
          ].map((item, index) => (
            <ScrollReveal key={item.name} delay={index * 0.06} y={22}>
              <div className="glass rounded-[1.6rem] p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                  {item.name}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-white">
                  {item.count}
                </h3>
                <p className="mt-2 text-sm text-rose-50/65">
                  promises in this category
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                Promise list
              </p>
              <h2 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
                Every promise I want to keep
              </h2>
            </div>

            <div className="flex w-full flex-col gap-4 lg:max-w-2xl lg:flex-row lg:items-end">
              <div className="w-full">
                <label className="mb-2 block text-sm text-rose-100/70">
                  Search promises
                </label>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a word like peace, future, prayer..."
                  className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-3 text-white outline-none placeholder:text-rose-100/35 focus:border-rose-200/30"
                />
              </div>

              <div className="w-full lg:max-w-[220px]">
                <label className="mb-2 block text-sm text-rose-100/70">
                  Filter category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as FilterCategory)}
                  className="w-full rounded-full border border-white/10 bg-[#1a1318] px-5 py-3 text-white outline-none focus:border-rose-200/30"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="mb-6 text-sm text-rose-100/60">
            Showing {filteredPromises.length} of {promises.length} promises
          </div>
        </ScrollReveal>

        <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredPromises.map((promise, index) => (
            <ScrollReveal
              key={`${promise.category}-${promise.text}`}
              delay={(index % 9) * 0.04}
              y={26}
            >
              <div className="glass flex h-full min-h-[280px] flex-col rounded-[1.8rem] p-6 transition duration-500 hover:-translate-y-1">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-sm font-medium text-rose-200">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <span
                    className={`inline-flex rounded-full px-4 py-2 text-sm font-medium ${categoryClass(
                      promise.category
                    )}`}
                  >
                    {promise.category}
                  </span>
                </div>

                <p className="font-serif text-2xl leading-snug text-white">
                  {promise.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}