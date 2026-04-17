"use client";

import Link from "next/link";
import SiteShell from "../components/SiteShell";
import ScrollReveal from "../components/ScrollReveal";

const details = [
  {
    title: "Three years",
    desc: "Three years of officially being together, loving each other, and growing through every season.",
  },
  {
    title: "One strong love",
    desc: "A love that stayed through fights, tampuhan, laughter, sadness, and everything in between.",
  },
  {
    title: "Still choosing",
    desc: "A love that never disappeared, never lessened, and only kept growing stronger.",
  },
];

const letterMoments = [
  "Love that grew like a tree",
  "Honest fears and sincere reassurance",
  "The desire to be better for each other",
  "Dreams for the future you both want",
];

export default function AnniversaryPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 pt-10 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <ScrollReveal>
            <div className="glass rounded-[2rem] p-8 sm:p-10 lg:p-12">
              <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                Anniversary Letter
              </p>

              <h1 className="mt-4 font-serif text-5xl text-white sm:text-6xl">
                Our 3rd Anniversary
              </h1>

              <p className="mt-6 max-w-3xl text-base leading-8 text-rose-50/78 sm:text-lg">
                A page for another beautiful year of loving each other, growing
                together, and still choosing the same heart through every version
                of life.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/anniversary/third"
                  className="rounded-full border border-rose-200/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/15"
                >
                  Read Our 3rd Anniversary Letter
                </Link>

                <div className="rounded-full border border-white/10 px-6 py-3 text-sm text-rose-100/80">
                  April 18, 2023 — Forever ongoing
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="glass rounded-[2rem] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.28em] text-rose-200/60">
                A love like this
              </p>

              <blockquote className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl">
                “My love for you never lessened, never disappeared. It only grew stronger.”
              </blockquote>

              <p className="mt-6 text-sm leading-7 text-rose-50/72 sm:text-[15px]">
                This anniversary letter carries honesty, laughter, reassurance,
                growth, and a love that stayed rooted through everything.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
              What this chapter means
            </p>
            <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
              Another year, deeper roots
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-3">
          {details.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.08} y={24}>
              <div className="glass h-full min-h-[240px] rounded-[1.8rem] p-6 transition duration-500 hover:-translate-y-1">
                <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                  Detail
                </p>
                <h3 className="mt-3 font-serif text-3xl text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-rose-50/74 sm:text-[15px]">
                  {item.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <ScrollReveal>
            <div className="glass rounded-[2rem] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                The heart of the letter
              </p>
              <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
                What waits inside
              </h2>

              <p className="mt-5 text-base leading-8 text-rose-50/78">
                This letter is not just about celebrating another year. It is
                about seeing how love survived, softened, deepened, and kept
                becoming something worth protecting.
              </p>

              <p className="mt-4 text-base leading-8 text-rose-50/78">
                It is about fears, hope, devotion, effort, and the future you
                still want to build together.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {letterMoments.map((item, index) => (
              <ScrollReveal key={item} delay={index * 0.08} y={24}>
                <div className="glass flex min-h-[150px] items-end rounded-[1.6rem] p-6 transition duration-500 hover:-translate-y-1">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-rose-200/60">
                      Inside the letter
                    </p>
                    <h3 className="mt-2 font-serif text-3xl text-white">
                      {item}
                    </h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-6 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="glass rounded-[2rem] px-8 py-10 text-center sm:px-10">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-200/60">
              Ready to read
            </p>

            <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
              Open our 3rd anniversary letter
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-rose-50/78 sm:text-base">
              A letter written with honesty, softness, longing, laughter, and
              love for the woman still chosen after everything.
            </p>

            <Link
              href="/anniversary/third"
              className="mt-8 inline-flex rounded-full border border-rose-200/20 bg-white/10 px-7 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/15"
            >
              Read the Letter
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </SiteShell>
  );
}