"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SiteShell from "../components/SiteShell";
import ScrollReveal from "../components/ScrollReveal";

const galleryItems = [
  {
    id: 1,
    image: "/gallery/1.jpg",
    date: "April 18, 2023",
    title: "Where it all began",
    tone: "grayscale-[10%]",
  },
  {
    id: 2,
    image: "/gallery/2.jpg",
    date: "February 14, 2023",
    title: "A soft little memory",
    tone: "grayscale-0",
  },
  {
    id: 3,
    image: "/gallery/3.jpg",
    date: "March 1, 2023",
    title: "You, always",
    tone: "grayscale-[18%]",
  },
  {
    id: 4,
    image: "/gallery/4.jpg",
    date: "March 24, 2023",
    title: "One of my favorites",
    tone: "grayscale-0",
  },
  {
    id: 5,
    image: "/gallery/5.jpg",
    date: "April 16, 2024",
    title: "Still choosing you",
    tone: "grayscale-[10%]",
  },
  {
    id: 6,
    image: "/gallery/6.jpg",
    date: "July 15, 2023",
    title: "Another year of us",
    tone: "grayscale-0",
  },
  {
    id: 7,
    image: "/gallery/7.jpg",
    date: "April 18, 2024",
    title: "A frame worth keeping",
    tone: "grayscale-[18%]",
  },
  {
    id: 8,
    image: "/gallery/8.jpg",
    date: "2025",
    title: "My home is you",
    tone: "grayscale-0",
  },
  {
    id: 9,
    image: "/gallery/9.jpg",
    date: "A day worth keeping",
    title: "Another soft frame",
    tone: "grayscale-[10%]",
  },
  {
    id: 10,
    image: "/gallery/10.jpg",
    date: "One more memory",
    title: "Us, in another little moment",
    tone: "grayscale-0",
  },
   {
    id: 11,
    image: "/gallery/11.jpg",
    date: "One more memory",
    title: "Us, in another little moment",
    tone: "grayscale-0",
  },
   {
    id: 12,
    image: "/gallery/12.jpg",
    date: "One more memory",
    title: "Us, in another little moment",
    tone: "grayscale-0",
  },
   {
    id: 13,
    image: "/gallery/13.jpg",
    date: "One more memory",
    title: "Us, in another little moment",
    tone: "grayscale-0",
  },
   {
    id: 14,
    image: "/gallery/14.jpg",
    date: "One more memory",
    title: "Us, in another little moment",
    tone: "grayscale-0",
  },
   {
    id: 15,
    image: "/gallery/15.jpg",
    date: "One more memory",
    title: "Us, in another little moment",
    tone: "grayscale-0",
  },
   {
    id: 16,
    image: "/gallery/16.jpg",
    date: "One more memory",
    title: "Us, in another little moment",
    tone: "grayscale-0",
  },
] as const;

const floatingHearts = [
  { id: 1, left: "6%", top: "8%", size: 22, delay: 0, duration: 8.4, x: 18 },
  { id: 2, left: "17%", top: "22%", size: 18, delay: 0.8, duration: 9.2, x: -14 },
  { id: 3, left: "30%", top: "12%", size: 20, delay: 1.1, duration: 8.8, x: 16 },
  { id: 4, left: "82%", top: "14%", size: 20, delay: 0.4, duration: 7.9, x: 14 },
  { id: 5, left: "72%", top: "28%", size: 24, delay: 1.5, duration: 8.7, x: -18 },
  { id: 6, left: "9%", top: "42%", size: 19, delay: 0.7, duration: 9.4, x: 20 },
  { id: 7, left: "90%", top: "48%", size: 26, delay: 1.8, duration: 8.1, x: -16 },
  { id: 8, left: "24%", top: "60%", size: 17, delay: 2.1, duration: 10.1, x: 14 },
  { id: 9, left: "58%", top: "62%", size: 22, delay: 0.9, duration: 8.5, x: -10 },
  { id: 10, left: "76%", top: "76%", size: 21, delay: 0.3, duration: 9.1, x: -20 },
  { id: 11, left: "14%", top: "78%", size: 18, delay: 1.2, duration: 9.7, x: 12 },
  { id: 12, left: "46%", top: "18%", size: 16, delay: 1.7, duration: 8.2, x: 10 },
  { id: 13, left: "64%", top: "40%", size: 19, delay: 0.5, duration: 9.3, x: -12 },
  { id: 14, left: "36%", top: "82%", size: 20, delay: 1.4, duration: 10.2, x: 18 },
];

const butterflies = [
  { id: 1, left: "12%", top: "16%", size: 22, delay: 0.2, duration: 10.5, x: 26, y: -16 },
  { id: 2, left: "28%", top: "36%", size: 18, delay: 1.4, duration: 11.2, x: -20, y: -12 },
  { id: 3, left: "82%", top: "24%", size: 20, delay: 0.8, duration: 9.8, x: -24, y: -14 },
  { id: 4, left: "68%", top: "58%", size: 18, delay: 2.1, duration: 10.8, x: 18, y: -10 },
  { id: 5, left: "18%", top: "74%", size: 20, delay: 1.1, duration: 11.5, x: 20, y: -14 },
  { id: 6, left: "88%", top: "82%", size: 16, delay: 0.6, duration: 10.1, x: -18, y: -12 },
  { id: 7, left: "40%", top: "26%", size: 19, delay: 1.6, duration: 10.7, x: 22, y: -16 },
  { id: 8, left: "54%", top: "72%", size: 17, delay: 0.9, duration: 9.9, x: -16, y: -10 },
  { id: 9, left: "8%", top: "56%", size: 18, delay: 1.9, duration: 10.9, x: 18, y: -13 },
];

const mainButterfly = {
  left: "78%",
  top: "46%",
  size: 54,
  delay: 0.3,
  duration: 12.5,
  x: -38,
  y: -22,
};

function FloatingHeart({
  left,
  top,
  size,
  delay,
  duration,
  x,
}: {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  x: number;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute z-0 text-rose-200/55 drop-shadow-[0_0_18px_rgba(251,113,133,0.75)]"
      style={{ left, top, fontSize: `${size}px` }}
      animate={{
        y: [0, -20, 0],
        x: [0, x, 0],
        opacity: [0.35, 0.9, 0.35],
        scale: [1, 1.18, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      ♥
    </motion.div>
  );
}

function ButterflySvg({ glow = false }: { glow?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`h-full w-full ${
        glow
          ? "drop-shadow-[0_0_18px_rgba(255,220,235,0.9)]"
          : "drop-shadow-[0_0_12px_rgba(255,220,235,0.7)]"
      }`}
      fill="none"
    >
      <path
        d="M31.7 30.8C25.9 20.1 15.7 13.9 9.6 15.7C5.2 17 4 23.2 7 28.7C10.4 34.8 18.6 38.8 28.8 34.2"
        fill={glow ? "rgba(255,235,242,0.42)" : "rgba(255,225,235,0.32)"}
        stroke="rgba(255,240,245,0.75)"
        strokeWidth="1.3"
      />
      <path
        d="M32.3 30.8C38.1 20.1 48.3 13.9 54.4 15.7C58.8 17 60 23.2 57 28.7C53.6 34.8 45.4 38.8 35.2 34.2"
        fill={glow ? "rgba(255,235,242,0.42)" : "rgba(255,225,235,0.32)"}
        stroke="rgba(255,240,245,0.75)"
        strokeWidth="1.3"
      />
      <path
        d="M31.7 33.2C25.6 38.3 21.8 45.3 23.3 50.1C24.3 53.4 28.1 54.8 31.3 52.8C34.7 50.8 35.9 43.9 33.2 35.2"
        fill={glow ? "rgba(251,113,133,0.32)" : "rgba(251,113,133,0.2)"}
        stroke="rgba(255,215,228,0.65)"
        strokeWidth="1.2"
      />
      <path
        d="M32.3 33.2C38.4 38.3 42.2 45.3 40.7 50.1C39.7 53.4 35.9 54.8 32.7 52.8C29.3 50.8 28.1 43.9 30.8 35.2"
        fill={glow ? "rgba(251,113,133,0.32)" : "rgba(251,113,133,0.2)"}
        stroke="rgba(255,215,228,0.65)"
        strokeWidth="1.2"
      />
      <path
        d="M32 27C31.5 31.3 31.1 35.7 31.5 40.6"
        stroke="rgba(255,245,247,0.95)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M31.6 26.5C29.8 24.4 28.6 21.9 28.5 19.4"
        stroke="rgba(255,238,243,0.72)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M32.4 26.5C34.2 24.4 35.4 21.9 35.5 19.4"
        stroke="rgba(255,238,243,0.72)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FloatingButterfly({
  left,
  top,
  size,
  delay,
  duration,
  x,
  y,
  main = false,
}: {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  x: number;
  y: number;
  main?: boolean;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute z-0"
      style={{ left, top, width: size, height: size }}
      animate={{
        x: [0, x, x * 0.35, 0],
        y: [0, y, y * 0.45, 0],
        opacity: main ? [0.55, 1, 0.7, 0.55] : [0.28, 0.7, 0.45, 0.28],
        scale: main ? [1, 1.16, 1.05, 1] : [0.95, 1.08, 1, 0.95],
        rotate: main ? [-10, 12, -6, -10] : [-8, 10, -4, -8],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <ButterflySvg glow={main} />
    </motion.div>
  );
}

function OrbitAccent({
  className,
  delay = 0,
}: {
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full border border-rose-200/12 ${className}`}
      animate={{
        scale: [1, 1.08, 1],
        opacity: [0.16, 0.38, 0.16],
      }}
      transition={{
        duration: 7,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function ScatteredGallery({
  items,
}: {
  items: typeof galleryItems;
}) {
  const layoutClasses = [
    "sm:ml-0 lg:ml-0",
    "sm:ml-auto lg:mr-6",
    "sm:ml-6 lg:ml-16",
    "sm:ml-auto lg:mr-16",
    "sm:ml-4 lg:ml-24",
    "sm:ml-auto lg:mr-10",
    "sm:ml-8 lg:ml-12",
    "sm:ml-auto lg:mr-22",
  ];

  const rotateClasses = [
    "rotate-[-2deg]",
    "rotate-[1.5deg]",
    "rotate-[-2.5deg]",
    "rotate-[2deg]",
    "rotate-[-1.5deg]",
    "rotate-[2.2deg]",
    "rotate-[-2deg]",
    "rotate-[1deg]",
  ];

  const offsetClasses = [
    "mt-0",
    "mt-6",
    "mt-2",
    "mt-10",
    "mt-4",
    "mt-8",
    "mt-3",
    "mt-12",
  ];

  const sizeClasses = [
    "max-w-[320px] sm:max-w-[380px] lg:max-w-[440px]",
    "max-w-[340px] sm:max-w-[410px] lg:max-w-[480px]",
    "max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]",
    "max-w-[350px] sm:max-w-[430px] lg:max-w-[510px]",
    "max-w-[330px] sm:max-w-[395px] lg:max-w-[460px]",
    "max-w-[345px] sm:max-w-[420px] lg:max-w-[490px]",
  ];

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12">
      <div className="grid gap-14 sm:gap-16 lg:gap-20">
        {items.map((item, index) => {
          const isFeatured = index % 5 === 0 || index % 6 === 2;
          const alignRight = index % 2 === 1;

          return (
            <ScrollReveal
              key={item.id}
              y={36}
              delay={0.04 * (index % 4)}
            >
              <div
                className={[
                  "relative w-full",
                  sizeClasses[index % sizeClasses.length],
                  layoutClasses[index % layoutClasses.length],
                  offsetClasses[index % offsetClasses.length],
                ].join(" ")}
              >
                <div
                  className={[
                    "group transition duration-500 hover:rotate-0",
                    rotateClasses[index % rotateClasses.length],
                  ].join(" ")}
                >
                  <div
                    className={[
                      "relative rounded-[1.8rem] border border-white/10 bg-white/10 p-4 backdrop-blur-md",
                      isFeatured
                        ? "shadow-[0_34px_90px_rgba(0,0,0,0.38)]"
                        : "shadow-[0_28px_70px_rgba(0,0,0,0.28)]",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "pointer-events-none absolute -inset-6 rounded-[2.2rem] blur-3xl",
                        isFeatured ? "bg-rose-300/12" : "bg-rose-300/8",
                      ].join(" ")}
                    />

                    <div className="relative overflow-hidden rounded-[1.25rem]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.03] ${item.tone}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#120d11]/50 via-transparent to-white/5" />
                    </div>
                  </div>

                  <div
                    className={[
                      "mt-5",
                      alignRight ? "text-right" : "text-left",
                    ].join(" ")}
                  >
                    <p className="text-[11px] uppercase tracking-[0.24em] text-rose-100/55">
                      {item.date}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl leading-tight text-white sm:text-4xl">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

export default function GalleryPage() {
  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[82vh] max-w-7xl items-center px-6 pt-10 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <ScrollReveal>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-rose-200/70">
                Our Gallery
              </p>

              <h1 className="mt-5 max-w-5xl font-serif text-5xl text-white sm:text-6xl lg:text-8xl">
                Scattered little <span className="text-rose-300">memories</span> of us
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-rose-50/78 sm:text-lg">
                A quiet stream of memories, spinning upward like they are finding us again.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#memory-stream"
                  className="rounded-full border border-rose-200/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/15"
                >
                  Enter the gallery
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="glass rounded-[2rem] p-6 sm:p-8 lg:p-10">
              <p className="text-sm uppercase tracking-[0.28em] text-rose-200/60">
                Memory note
              </p>

              <h2 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
                A spinning wall of memories
              </h2>

              <p className="mt-6 text-sm leading-8 text-rose-50/75 sm:text-base">
                Now the gallery behaves more like a romantic 3D carousel, with photos
                wrapped around a soft vertical spiral that rises as you scroll.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["3D tornado", "Scroll spin", "Vertical lift", "Soft floating"].map(
                  (item, index) => (
                    <ScrollReveal key={item} delay={0.12 + index * 0.06} y={22}>
                      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-rose-100/80">
                        {item}
                      </div>
                    </ScrollReveal>
                  )
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

     <section
        id="memory-stream"
        className="relative mx-auto max-w-[140rem] overflow-visible px-6 pb-24 pt-8 sm:px-8 lg:px-12"
      >
        <div className="pointer-events-none absolute left-[8%] top-[10%] h-72 w-72 rounded-full bg-rose-300/10 blur-3xl" />
        <div className="pointer-events-none absolute right-[6%] top-[36%] h-80 w-80 rounded-full bg-fuchsia-300/10 blur-3xl" />
        <div className="pointer-events-none absolute left-[18%] bottom-[10%] h-64 w-64 rounded-full bg-white/5 blur-3xl" />

        {floatingHearts.map((heart) => (
          <FloatingHeart
            key={heart.id}
            left={heart.left}
            top={heart.top}
            size={heart.size}
            delay={heart.delay}
            duration={heart.duration}
            x={heart.x}
          />
        ))}

        {butterflies.map((butterfly) => (
          <FloatingButterfly
            key={butterfly.id}
            left={butterfly.left}
            top={butterfly.top}
            size={butterfly.size}
            delay={butterfly.delay}
            duration={butterfly.duration}
            x={butterfly.x}
            y={butterfly.y}
          />
        ))}

        <FloatingButterfly
          left={mainButterfly.left}
          top={mainButterfly.top}
          size={mainButterfly.size}
          delay={mainButterfly.delay}
          duration={mainButterfly.duration}
          x={mainButterfly.x}
          y={mainButterfly.y}
          main
        />

        <OrbitAccent className="left-[10%] top-[24%] h-20 w-20" delay={0.2} />
        <OrbitAccent className="right-[12%] top-[58%] h-28 w-28" delay={1.1} />
        <OrbitAccent className="left-[32%] bottom-[18%] h-16 w-16" delay={0.7} />
        <OrbitAccent className="right-[26%] bottom-[8%] h-24 w-24" delay={1.6} />

        <ScrollReveal>
          <div className="mb-14 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
              Memory stream
            </p>
            <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl lg:text-6xl">
              Memories spinning through our story
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-rose-50/74">
              A gallery that rises in a soft spiral, like the photos are floating upward through time.
            </p>
          </div>
        </ScrollReveal>

       <div className="relative z-10 overflow-visible">
          <ScatteredGallery items={galleryItems} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="glass rounded-[2rem] p-8 text-center sm:p-10">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
              Love kept in frames
            </p>
            <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
              And there is still more to come
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-rose-50/74">
              Every photo here is only a small part of the life and love we are still building together.
            </p>
          </div>
        </ScrollReveal>
      </section>
    </SiteShell>
  );
}