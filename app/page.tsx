"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import SiteShell from "./components/SiteShell";
import ScrollReveal from "./components/ScrollReveal";
import PuzzleGate from "./components/PuzzleGate";
import IntroSequence from "./components/IntroSequence";

function getRelationshipTime(startDate: string) {
  const start = new Date(startDate);
  const now = new Date();

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const diffMs = now.getTime() - start.getTime();
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return { years, months, days, totalDays };
}

export default function HomePage() {
  const anniversary = "2023-04-18T00:00:00";

  const [timeTogether, setTimeTogether] = useState(() =>
    getRelationshipTime(anniversary)
  );

  useEffect(() => {
    const updateTime = () => {
      setTimeTogether(getRelationshipTime(anniversary));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000 * 60);

    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(
    () => [
      {
        label: "Started loving each other",
        value: "April 18, 2023",
      },
      {
        label: "Monthsaries celebrated",
        value: "35+",
      },
      {
        label: "Days together",
        value: `${timeTogether.totalDays}+`,
      },
      {
        label: "Forever choice",
        value: "One true love",
      },
    ],
    [timeTogether.totalDays]
  );

  const previewCards = [
    {
      title: "Monthsary",
      desc: "A special page for your love letters, sweet words, and every monthsary we have celebrated together.",
      href: "/monthsary",
      button: "Open Monthsary",
    },
    {
      title: "Gallery",
      desc: "A drifting collection of our memories, favorite pictures, and moments I never want to forget.",
      href: "/gallery",
      button: "Open Gallery",
    },
    {
      title: "Promises",
      desc: "A page where I keep the promises I want to live out for you, softly, sincerely, and forever.",
      href: "/promises",
      button: "Read Promises",
    },
    {
      title: "Anniversary",
      desc: "A page for our anniversary moments, heartfelt words, and the love story we keep choosing.",
      href: "/anniversary",
      button: "Open Anniversary",
    },
  ];

  return (
    <IntroSequence>
      <PuzzleGate>
        <SiteShell>
          <section className="mx-auto flex min-h-[88vh] max-w-7xl items-center px-6 py-16 sm:px-8 lg:px-12">
            <div className="grid w-full items-center gap-10 lg:grid-cols-2">
              <ScrollReveal delay={0}>
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-rose-200/80">
                    Our Love Story
                  </p>

                  <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-8xl">
                    Ken <span className="text-rose-300">&</span> Riza
                  </h1>

                  <p className="mt-6 max-w-2xl text-base leading-8 text-rose-50/80 sm:text-lg">
                    A little home on the internet for our memories, our love, our promises,
                    and the future we keep dreaming of together.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      href="/monthsary"
                      className="rounded-full border border-rose-200/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/15"
                    >
                      Open Monthsary Page
                    </Link>

                    <Link
                      href="/promises"
                      className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-rose-100/85 transition hover:border-rose-200/30 hover:text-white"
                    >
                      View Promises
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        window.localStorage.removeItem("ken-riza-photo-intro-done");
                        window.localStorage.removeItem("ken-riza-puzzle-solved");
                        window.location.reload();
                      }}
                      className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-rose-100/80 transition hover:bg-white/10 hover:text-white"
                    >
                      Play intro again
                    </button>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.12}>
                <div>
                  <div className="glass rounded-[2rem] p-6 sm:p-8 lg:p-10">
                    <p className="text-sm uppercase tracking-[0.28em] text-rose-200/60">
                      Since
                    </p>
                    <h2 className="mt-2 font-serif text-4xl text-white sm:text-5xl">
                      April 18, 2023
                    </h2>

                    <p className="mt-6 text-sm leading-7 text-rose-50/78 sm:text-[15px]">
                      From that day on, life became softer, sweeter, and more meaningful.
                      This site is a small reminder of how far we’ve come and how much
                      more love we still have ahead of us.
                    </p>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                      {["Our story", "Our memories", "100 promises", "Our future"].map(
                        (item, index) => (
                          <ScrollReveal key={item} delay={0.18 + index * 0.06} y={24}>
                            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-rose-100/80">
                              {item}
                            </div>
                          </ScrollReveal>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-12">
            <ScrollReveal>
              <div className="mb-8 text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                  Our Story in Numbers
                </p>
                <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
                  The love we have built
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((item, index) => (
                <ScrollReveal key={item.label} delay={index * 0.08}>
                  <div className="glass rounded-[1.8rem] p-6 text-center transition duration-500 hover:-translate-y-1">
                    <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                      {item.label}
                    </p>
                    <h3 className="mt-4 font-serif text-3xl text-white sm:text-4xl">
                      {item.value}
                    </h3>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
            <ScrollReveal>
              <div className="mb-8 text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                  Live Relationship Counter
                </p>
                <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
                  Every moment with you matters
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-rose-50/78">
                  Counting the beautiful time since April 18, 2023.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="glass rounded-[2rem] p-8 sm:p-10">
                <div className="grid gap-5 text-center sm:grid-cols-4">
                  <ScrollReveal delay={0}>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                      <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                        Years
                      </p>
                      <h3 className="mt-3 font-serif text-5xl text-white">
                        {timeTogether.years}
                      </h3>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.08}>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                      <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                        Months
                      </p>
                      <h3 className="mt-3 font-serif text-5xl text-white">
                        {timeTogether.months}
                      </h3>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.16}>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                      <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                        Days
                      </p>
                      <h3 className="mt-3 font-serif text-5xl text-white">
                        {timeTogether.days}
                      </h3>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.24}>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                      <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                        Total Days
                      </p>
                      <h3 className="mt-3 font-serif text-5xl text-white">
                        {timeTogether.totalDays}
                      </h3>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </ScrollReveal>
          </section>

          <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
            <ScrollReveal>
              <div className="mb-8 text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                  Explore Our Pages
                </p>
                <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
                  Little pieces of our love
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {previewCards.map((card, index) => (
                <ScrollReveal key={card.title} delay={index * 0.08}>
                  <div className="glass rounded-[1.8rem] p-6 transition duration-500 hover:-translate-y-1">
                    <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                      Page
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-white">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-rose-50/74 sm:text-[15px]">
                      {card.desc}
                    </p>

                    <Link
                      href={card.href}
                      className="mt-6 inline-flex rounded-full border border-rose-200/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/15"
                    >
                      {card.button}
                    </Link>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          <ScrollReveal>
            <footer className="mx-auto max-w-7xl px-6 pb-12 text-center sm:px-8 lg:px-12">
              <p className="text-sm uppercase tracking-[0.3em] text-rose-200/55">
                Made with love by Ken for Riza
              </p>
              <p className="mt-3 text-rose-50/65">
                Since April 18, 2023 — and still choosing you.
              </p>
            </footer>
          </ScrollReveal>
        </SiteShell>
      </PuzzleGate>
    </IntroSequence>
  );
}