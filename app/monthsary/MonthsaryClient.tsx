//monthsary/MonthsaryClient.tsx


"use client";


import { useEffect, useRef, useState } from "react";
import SiteShell from "../components/SiteShell";
import type { MonthsaryEntry } from "./data";
import { monthsaryEntries } from "./data";

type Props = {
  initialSlug?: string;
};

export default function MonthsaryClient({ initialSlug = "35th" }: Props) {
  const [isLoading, setIsLoading] = useState(true);
  const [showEnding, setShowEnding] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [openedLetter, setOpenedLetter] = useState<MonthsaryEntry | null>(null);
  const revealRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    setSelectedSlug(initialSlug);
  }, [initialSlug]);

  const selectedMonthsary =
    monthsaryEntries.find((entry) => entry.slug === selectedSlug) ??
    monthsaryEntries[34];

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 2200);

    const handleMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);
  const activeLetter = openedLetter ?? selectedMonthsary;
  const openEnding = () => {
    document.body.style.overflow = "hidden";
    setShowEnding(true);
  };

  const closeEnding = () => {
    document.body.style.overflow = "";
    setShowEnding(false);
  };

  const openLetterModal = (entry: MonthsaryEntry) => {
    setSelectedSlug(entry.slug);
    setOpenedLetter(entry);
    document.body.style.overflow = "hidden";
  };

  const closeLetterModal = () => {
    document.body.style.overflow = "";
    setOpenedLetter(null);
  };

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    revealRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            entry.target.classList.remove("hidden-away");
          } else {
            entry.target.classList.remove("revealed");
            entry.target.classList.add("hidden-away");
          }
        });
      },
      { threshold: 0.16 }
    );

    elements.forEach((el) => revealRef.current?.observe(el));

    return () => {
      revealRef.current?.disconnect();
    };
  }, [selectedSlug]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openedLetter) closeLetterModal();
        if (showEnding) closeEnding();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openedLetter, showEnding]);

  const handleCardClick = (slug: string) => {
    setSelectedSlug(slug);
  };

  return (
    <SiteShell>
      <>
        <div
          className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-300/12 blur-3xl md:block"
          style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
        />

        {isLoading && (
          <div className="loading-screen fixed inset-0 z-[100] flex items-center justify-center bg-[#120d11] px-6">
            <div className="loading-shell text-center">
              <div className="loader-heart mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-rose-200/20 bg-white/5 text-3xl text-rose-200">
                ♥
              </div>
              <p className="text-sm uppercase tracking-[0.45em] text-rose-200/70">
                Loading our letters
              </p>
              <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
                A drawer full of monthsary love
              </h2>
              <div className="mx-auto mt-8 h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
                <div className="loading-bar h-full w-1/2 rounded-full bg-gradient-to-r from-rose-200 via-rose-300 to-rose-200" />
              </div>
            </div>
          </div>
        )}

        {showEnding && (
          <div className="ending-scene fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#0d0910]/95 px-6 backdrop-blur-xl">
            <div className="absolute inset-0">
              <div className="ending-orb ending-orb-1" />
              <div className="ending-orb ending-orb-2" />
              <div className="ending-orb ending-orb-3" />
              <div className="ending-stars ending-stars-1" />
              <div className="ending-stars ending-stars-2" />
            </div>

            <button
              onClick={closeEnding}
              className="absolute right-6 top-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-rose-100/80 transition hover:bg-white/10 hover:text-white"
            >
              Close
            </button>

            <div className="ending-content relative z-10 max-w-4xl text-center">
              <p className="text-sm uppercase tracking-[0.45em] text-rose-200/60">
                Final scene
              </p>
              <h2 className="ending-title mt-6 font-serif text-6xl text-white sm:text-7xl lg:text-8xl">
                I still choose you
              </h2>
              <p className="ending-copy mx-auto mt-6 max-w-2xl text-base leading-8 text-rose-50/78 sm:text-lg">
                Month after month, letter after letter, promise after promise —
                my heart still finds the same home in you.
              </p>
              <p className="ending-signoff mt-10 font-serif text-3xl text-rose-100 sm:text-4xl">
                Forever, my wife.
              </p>
            </div>
          </div>
        )}
         {openedLetter && (
            <div
              className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0d0910]/88 px-4 py-8 backdrop-blur-xl"
              onClick={closeLetterModal}
            >
              <div
                className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#181018] shadow-[0_30px_100px_rgba(0,0,0,0.55)]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={closeLetterModal}
                  className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-[#1a1218]/95 px-4 py-2 text-sm text-rose-100/80 transition hover:bg-white/10 hover:text-white"
                >
                  Close
                </button>

                <div className="max-h-[90vh] overflow-y-auto px-6 pb-8 pt-16 sm:px-8 sm:pb-10 sm:pt-18 lg:px-10">
                  <div className="mx-auto max-w-3xl">
                    <p className="text-center text-sm uppercase tracking-[0.35em] text-rose-200/65">
                      To my wife
                    </p>

                    <h2 className="mt-4 text-center font-serif text-4xl text-white sm:text-5xl lg:text-6xl">
                      {activeLetter.monthLabel}
                    </h2>

                    <p className="mt-4 text-center text-base leading-8 text-rose-50/78 sm:text-lg">
                      {activeLetter.title}
                    </p>

                    <p className="mt-3 text-center text-sm uppercase tracking-[0.28em] text-rose-200/55">
                      {activeLetter.dateLabel}
                    </p>

                    <div className="mt-10 space-y-7 text-[15px] leading-8 text-rose-50/84 sm:text-[17px] sm:leading-9">
                      {(activeLetter.paragraphs?.length
                        ? activeLetter.paragraphs
                        : [
                            "My love, this letter is still being written, but my heart is already full of you.",
                            "Even in the quietest days, I still choose you and the life we are building together.",
                            "Thank you for being my comfort, my peace, and my favorite person.",
                          ]
                      ).map((paragraph, index) => (
                        <p key={`${activeLetter.slug}-${index}`}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-12 border-t border-white/10 pt-8 text-right">
                      <p className="text-base text-rose-100/75">Always and only yours,</p>
                      <p className="mt-2 font-serif text-3xl text-white">Ken</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        <div className="min-h-screen overflow-hidden bg-[#120d11] text-rose-50 selection:bg-rose-300/30 selection:text-white">
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

            * { box-sizing: border-box; }
            html { scroll-behavior: smooth; }
            body { font-family: 'Inter', sans-serif; background: #120d11; }
            h1, h2, h3, .font-serif { font-family: 'Cormorant Garamond', serif; }

            .loading-screen { animation: loadingFadeOut 0.9s ease 1.45s forwards; }
            .loading-shell { animation: loadingLift 1.2s ease forwards; }
            .loader-heart { animation: heartBeat 1.8s ease-in-out infinite; box-shadow: 0 0 50px rgba(251, 113, 133, 0.2); }
            .loading-bar { animation: loadingBar 2.2s ease-in-out infinite; }
            .ending-scene { animation: endingBackdropIn 1s ease forwards; }
            .ending-content { animation: endingContentFloat 7s ease-in-out infinite; }
            .ending-title {
              animation: endingTitleIn 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards, endingGlow 4s ease-in-out 1.4s infinite;
              opacity: 0;
              transform: translateY(18px) scale(0.96);
              text-shadow: 0 0 30px rgba(255, 220, 230, 0.18);
            }
            .ending-copy { opacity: 0; transform: translateY(16px); animation: endingTextIn 1s ease 0.55s forwards; }
            .ending-signoff { opacity: 0; transform: translateY(16px); animation: endingTextIn 1s ease 0.9s forwards; }

            .ending-orb {
              position: absolute;
              border-radius: 9999px;
              filter: blur(90px);
              opacity: 0.3;
              animation: floatEnding 10s ease-in-out infinite;
            }
            .ending-orb-1 { width: 24rem; height: 24rem; background: rgba(251, 113, 133, 0.22); left: 8%; top: 16%; }
            .ending-orb-2 { width: 28rem; height: 28rem; background: rgba(244, 114, 182, 0.18); right: 8%; top: 10%; animation-delay: 1.5s; }
            .ending-orb-3 { width: 22rem; height: 22rem; background: rgba(255, 228, 230, 0.12); left: 50%; bottom: 4%; transform: translateX(-50%); animation-delay: .5s; }

            .ending-stars {
              position: absolute;
              inset: 0;
              background-repeat: repeat;
              opacity: 0.2;
              animation: starsDrift 18s linear infinite;
            }
            .ending-stars-1 {
              background-image: radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1.5px);
              background-size: 140px 140px;
            }
            .ending-stars-2 {
              background-image: radial-gradient(circle, rgba(255,228,230,0.65) 1px, transparent 1.5px);
              background-size: 220px 220px;
              animation-duration: 28s;
              animation-direction: reverse;
            }

            .bg-romance {
              background:
                radial-gradient(circle at 20% 20%, rgba(255, 183, 197, 0.16), transparent 28%),
                radial-gradient(circle at 80% 18%, rgba(244, 114, 182, 0.14), transparent 25%),
                radial-gradient(circle at 50% 75%, rgba(251, 113, 133, 0.12), transparent 35%),
                linear-gradient(180deg, #120d11 0%, #191118 45%, #0f0a0e 100%);
            }

            .hero-reveal { animation: heroReveal 1.4s cubic-bezier(0.22, 1, 0.36, 1); transform-origin: center top; }

            .glow-orb, .glow-orb-2, .glow-orb-3 {
              position: absolute;
              border-radius: 9999px;
              filter: blur(70px);
              opacity: 0.45;
              pointer-events: none;
            }
            .glow-orb { width: 18rem; height: 18rem; background: rgba(251, 113, 133, 0.22); top: 5rem; left: -3rem; animation: driftOne 10s ease-in-out infinite; }
            .glow-orb-2 { width: 22rem; height: 22rem; background: rgba(244, 114, 182, 0.18); top: 16rem; right: -5rem; animation: driftTwo 13s ease-in-out infinite; }
            .glow-orb-3 { width: 16rem; height: 16rem; background: rgba(255, 228, 230, 0.09); bottom: 8rem; left: 40%; animation: pulseSlow 8s ease-in-out infinite; }

            .spark {
              position: absolute;
              width: 6px;
              height: 6px;
              border-radius: 9999px;
              background: rgba(255,255,255,.8);
              box-shadow: 0 0 20px rgba(255,255,255,.45);
              animation: twinkle 4s ease-in-out infinite;
            }

            .glass {
              background: linear-gradient(180deg, rgba(255,255,255,0.11), rgba(255,255,255,0.05));
              border: 1px solid rgba(255,255,255,0.12);
              box-shadow: 0 20px 60px rgba(0,0,0,0.35);
              backdrop-filter: blur(18px);
            }

            .letter-card { position: relative; overflow: hidden; }
            .letter-card::before {
              content: '';
              position: absolute;
              inset: 0;
              background: linear-gradient(135deg, rgba(255,255,255,0.08), transparent 40%, rgba(251,113,133,0.08));
              pointer-events: none;
            }

            .line { position: relative; }
            .line::after {
              content: '';
              position: absolute;
              left: 0;
              bottom: -0.35rem;
              width: 100%;
              height: 1px;
              background: linear-gradient(90deg, rgba(251,113,133,0), rgba(251,113,133,.9), rgba(251,113,133,0));
              opacity: .7;
            }

            .heart { animation: heartBeat 2.6s ease-in-out infinite; transform-origin: center; }

            .shimmer {
              background: linear-gradient(120deg, rgba(255,255,255,0.75), rgba(255,255,255,0.18), rgba(255,255,255,0.75));
              background-size: 200% auto;
              -webkit-background-clip: text;
              background-clip: text;
              color: transparent;
              animation: shimmer 5s linear infinite;
            }

            .month-card-active {
              border-color: rgba(251, 113, 133, 0.45);
              background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08));
              box-shadow: 0 0 0 1px rgba(251,113,133,.15), 0 18px 45px rgba(0,0,0,.3), 0 0 45px rgba(251,113,133,.12);
              transform: translateY(-4px);
            }

            @keyframes loadingFadeOut {
              0% { opacity: 1; visibility: visible; }
              100% { opacity: 0; visibility: hidden; }
            }
            @keyframes loadingLift {
              0% { opacity: 0; transform: translateY(24px) scale(0.97); }
              100% { opacity: 1; transform: translateY(0) scale(1); }
            }
            @keyframes heroReveal {
              0% { opacity: 0; transform: scale(1.03) translateY(18px); filter: blur(14px); }
              100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
            }
            @keyframes driftOne {
              0%, 100% { transform: translate3d(0,0,0) scale(1); }
              50% { transform: translate3d(40px, 25px, 0) scale(1.08); }
            }
            @keyframes driftTwo {
              0%, 100% { transform: translate3d(0,0,0) scale(1); }
              50% { transform: translate3d(-35px, -20px, 0) scale(1.06); }
            }
            @keyframes pulseSlow {
              0%, 100% { opacity: .28; transform: scale(1); }
              50% { opacity: .5; transform: scale(1.12); }
            }
            @keyframes twinkle {
              0%,100% { opacity: .15; transform: scale(.7); }
              50% { opacity: .95; transform: scale(1.4); }
            }
            @keyframes heartBeat {
              0%, 100% { transform: scale(1); }
              10% { transform: scale(1.1); }
              20% { transform: scale(1); }
              30% { transform: scale(1.12); }
              40% { transform: scale(1); }
            }
            @keyframes shimmer {
              0% { background-position: 200% center; }
              100% { background-position: -200% center; }
            }
            @keyframes loadingBar {
              0% { transform: translateX(-120%); }
              100% { transform: translateX(240%); }
            }
            @keyframes floatEnding {
              0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
              50% { transform: translate3d(0, -25px, 0) scale(1.08); }
            }
            @keyframes endingGlow {
              0%, 100% { opacity: .96; transform: translateY(0); }
              50% { opacity: 1; transform: translateY(-4px); }
            }
            @keyframes endingBackdropIn {
              0% { opacity: 0; }
              100% { opacity: 1; }
            }
            @keyframes endingTitleIn {
              0% { opacity: 0; transform: translateY(18px) scale(0.96); letter-spacing: 0.08em; }
              100% { opacity: 1; transform: translateY(0) scale(1); letter-spacing: 0; }
            }
            @keyframes endingTextIn {
              0% { opacity: 0; transform: translateY(16px); }
              100% { opacity: 1; transform: translateY(0); }
            }
            @keyframes endingContentFloat {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-6px); }
            }
            @keyframes starsDrift {
              0% { transform: translateY(0); }
              100% { transform: translateY(-60px); }
            }

            .reveal {
              opacity: 0;
              transform: translateY(40px) scale(0.98);
              filter: blur(8px);
              transition: opacity 0.9s ease, transform 0.9s ease, filter 0.9s ease;
              will-change: opacity, transform, filter;
            }

            .reveal.revealed {
              opacity: 1;
              transform: translateY(0) scale(1);
              filter: blur(0);
            }

            .reveal.hidden-away {
              opacity: 0;
              transform: translateY(32px) scale(0.985);
              filter: blur(6px);
            }
          `}</style>

          <main className="relative bg-romance hero-reveal">
            <div className="glow-orb" />
            <div className="glow-orb-2" />
            <div className="glow-orb-3" />

            <div className="spark" style={{ top: "12%", left: "18%", animationDelay: "0s" }} />
            <div className="spark" style={{ top: "22%", left: "76%", animationDelay: "1s" }} />
            <div className="spark" style={{ top: "48%", left: "12%", animationDelay: "1.8s" }} />
            <div className="spark" style={{ top: "62%", left: "83%", animationDelay: ".8s" }} />
            <div className="spark" style={{ top: "78%", left: "31%", animationDelay: "2.2s" }} />
            <div className="spark" style={{ top: "86%", left: "68%", animationDelay: "1.4s" }} />

            <section className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-16 sm:px-8 lg:px-12">
              <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative z-10 reveal">
                  <p className="text-sm uppercase tracking-[0.35em] text-rose-200/80">
                    Monthsary Letters
                  </p>

                  <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-8xl">
                    A collection of <span className="shimmer">love notes</span> for you.
                  </h1>

                  <p className="mt-6 max-w-2xl text-base leading-8 text-rose-50/80 sm:text-lg">
                    Every monthsary deserves its own little space. Tap one of the
                    letters below, and it will open the message written for that
                    moment in our love story.
                  </p>

                  <div className="mt-10 flex flex-wrap items-center gap-4">
                    <a
                      href="#monthsary-options"
                      className="rounded-full border border-rose-200/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                    >
                      Choose a monthsary
                    </a>
                    <a
                      href="#letter"
                      className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-rose-100/85 transition duration-300 hover:border-rose-200/30 hover:text-white"
                    >
                      Open current letter
                    </a>
                  </div>
                </div>

                <div className="relative z-10 reveal">
                  <div className="glass rounded-[2rem] p-6 sm:p-8 lg:p-10">
                    <div className="mb-8 flex items-center justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.28em] text-rose-200/60">
                          Currently open
                        </p>
                        <h2 className="mt-2 text-3xl text-white sm:text-4xl">
                          {selectedMonthsary.monthLabel}
                        </h2>
                      </div>
                      <div className="heart text-3xl text-rose-300">♥</div>
                    </div>

                    <div className="space-y-4 text-sm leading-7 text-rose-50/78 sm:text-[15px]">
                      <p>{selectedMonthsary.intro}</p>
                      <p>{selectedMonthsary.subtitle}</p>
                    </div>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                      {["Saved memories", "Soft devotion", "Growing love", "Future with you"].map((item) => (
                        <div
                          key={item}
                          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-rose-100/80"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section
              id="monthsary-options"
              className="mx-auto max-w-6xl px-6 pb-8 sm:px-8 lg:px-12"
            >
              <div className="mb-10 text-center reveal">
                <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                  Choose a letter
                </p>
                <h2 className="mt-4 text-4xl text-white sm:text-5xl">
                  Our monthsary collection
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-rose-50/75 sm:text-base">
                  Click a card to open its own page while still keeping this hub.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {monthsaryEntries.map((entry) => {
                  const active = selectedSlug === entry.slug;

                  return (
                    <button
                        key={entry.slug}
                        type="button"
                        onMouseEnter={() => setSelectedSlug(entry.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          openLetterModal(entry);
                        }}
                        className={`glass reveal rounded-[1.8rem] p-6 text-left transition duration-300 hover:-translate-y-1 ${
                          active ? "month-card-active" : ""
                        }`}
                      >
                      <div className="mb-5 flex items-center justify-between gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-lg text-rose-200">
                          {String(entry.id).padStart(2, "0")}
                        </div>

                        {active && (
                          <span className="rounded-full border border-rose-200/20 bg-rose-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-rose-100">
                            Open
                          </span>
                        )} 
                      </div>

                      <p className="text-sm uppercase tracking-[0.25em] text-rose-200/60">
                        {entry.monthLabel}
                      </p>

                      <h3 className="mt-3 text-2xl text-white">
                        {entry.title}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-rose-50/72">
                        {entry.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            <section
              id="letter"
              className="relative mx-auto max-w-5xl px-6 pb-10 pt-12 sm:px-8 lg:px-12"
            >
              <div className="letter-card glass reveal rounded-[2.2rem] p-7 sm:p-10 lg:p-14">
                <div className="mx-auto max-w-3xl">
                  <p className="text-center text-sm uppercase tracking-[0.35em] text-rose-200/65">
                    To my wife
                  </p>
                  <h2 className="mt-4 text-center text-4xl text-white sm:text-5xl lg:text-6xl">
                    {selectedMonthsary.monthLabel}
                  </h2>
                  <p className="mt-4 text-center text-base leading-8 text-rose-50/78 sm:text-lg">
                    {selectedMonthsary.title}
                  </p>

                  <div className="mt-10 space-y-7 text-[15px] leading-8 text-rose-50/84 sm:text-[17px] sm:leading-9">
                    {selectedMonthsary.paragraphs.map((paragraph, index) => (
                      <p key={`${selectedMonthsary.slug}-${index}`}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-12 border-t border-white/10 pt-8 text-right">
                    <p className="text-base text-rose-100/75">Always and only yours,</p>
                    <p className="mt-2 font-serif text-3xl text-white">Ken</p>
                  </div>
                </div>
              </div>
            </section>

            <section
              id="promise"
              className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12"
            >
              <div className="mb-12 text-center reveal">
                <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                  Promises for this letter
                </p>
                <h2 className="mt-4 text-4xl text-white sm:text-5xl">
                  What stays in my heart
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {selectedMonthsary.promises.map((promise, index) => (
                  <div
                    key={`${selectedMonthsary.slug}-${promise.title}`}
                    className="glass reveal rounded-[1.8rem] p-6 transition duration-500 hover:-translate-y-1"
                  >
                    <div className="mb-5 flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-lg text-rose-200">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="line text-xl text-white sm:text-2xl">
                        {promise.title}
                      </div>
                    </div>
                    <p className="text-sm leading-7 text-rose-50/74 sm:text-[15px]">
                      {promise.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mx-auto max-w-4xl px-6 pb-24 pt-4 text-center sm:px-8 lg:px-12">
              <div className="glass reveal rounded-[2rem] px-6 py-10 sm:px-10">
                <p className="text-sm uppercase tracking-[0.35em] text-rose-200/60">
                  {selectedMonthsary.dateLabel}
                </p>
                <h2 className="mt-4 text-4xl text-white sm:text-5xl">
                  And I still choose you.
                </h2>
                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-rose-50/78 sm:text-base">
                  No matter which monthsary I open, one truth remains the same:
                  my love for you is still here, still growing, still certain.
                </p>
                <button
                  onClick={openEnding}
                  className="mt-8 rounded-full border border-rose-200/20 bg-white/10 px-7 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                >
                  One last thing
                </button>
              </div>
            </section>
          </main>
        </div>
      </>
    </SiteShell>
  );
}