"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import IntroMusic from "./IntroMusic";

const STORAGE_KEY = "ken-riza-photo-intro-done";

const slides = [
  {
    src: "/gallery/1.jpg",
    eyebrow: "April 18, 2023",
    title: "Where our story began",
    subtitle: "Some memories never stop glowing.",
  },
  {
    src: "/gallery/2.jpg",
    eyebrow: "Little moments",
    title: "Soft, ordinary, unforgettable",
    subtitle: "The kind of days that quietly become everything.",
  },
  {
    src: "/gallery/3.jpg",
    eyebrow: "Us",
    title: "A love that kept choosing",
    subtitle: "Again. Again. And still again.",
  },
  {
    src: "/gallery/4.jpg",
    eyebrow: "Our memories",
    title: "Caught like scenes from a film",
    subtitle: "Still warm. Still alive. Still ours.",
  },
  {
    src: "/gallery/5.jpg",
    eyebrow: "Before you enter",
    title: "A little rewind of our hearts",
    subtitle: "Just a few frames before our world opens.",
  },
];

export default function IntroSequence({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  const [index, setIndex] = useState(0);
  const [showFinalCaption, setShowFinalCaption] = useState(false);
  const [showBlackFade, setShowBlackFade] = useState(false);

  const isLast = index === slides.length - 1;

  const progress = useMemo(() => {
    return ((index + 1) / slides.length) * 100;
  }, [index]);

  useEffect(() => {
    setMounted(true);

    const alreadyDone =
      typeof window !== "undefined" &&
      window.localStorage.getItem(STORAGE_KEY) === "true";

    if (alreadyDone) {
      setDone(true);
    }
  }, []);

  useEffect(() => {
    if (!mounted || done) return;

    window.dispatchEvent(
      new CustomEvent("ken-riza-intro-visibility", {
        detail: { visible: true },
      })
    );

    return () => {
      window.dispatchEvent(
        new CustomEvent("ken-riza-intro-visibility", {
          detail: { visible: false },
        })
      );
    };
  }, [mounted, done]);

  useEffect(() => {
    if (!mounted || done || showFinalCaption || showBlackFade) return;

    const timer = window.setTimeout(() => {
      if (isLast) {
        setShowFinalCaption(true);
        return;
      }

      setIndex((prev) => prev + 1);
    }, 3200);

    return () => window.clearTimeout(timer);
  }, [mounted, done, index, isLast, showFinalCaption, showBlackFade]);

  useEffect(() => {
    if (!showFinalCaption) return;

    const fadeTimer = window.setTimeout(() => {
      setShowBlackFade(true);
    }, 1800);

    return () => window.clearTimeout(fadeTimer);
  }, [showFinalCaption]);

  useEffect(() => {
    if (!showBlackFade) return;

    const endTimer = window.setTimeout(() => {
      window.localStorage.setItem(STORAGE_KEY, "true");
      window.dispatchEvent(
        new CustomEvent("ken-riza-intro-visibility", {
          detail: { visible: false },
        })
      );
      setDone(true);
    }, 1200);

    return () => window.clearTimeout(endTimer);
  }, [showBlackFade]);

  const skipIntro = () => {
    window.localStorage.setItem(STORAGE_KEY, "true");
    window.dispatchEvent(
      new CustomEvent("ken-riza-intro-visibility", {
        detail: { visible: false },
      })
    );
    setDone(true);
  };

  if (!mounted) return null;

  if (done) {
    return <>{children}</>;
  }

  return (
    <div className="fixed inset-0 z-[1200] overflow-hidden bg-black text-white">
        <IntroMusic active={!done} />
      <style>{`
        .intro-shell {
          background:
            radial-gradient(circle at 20% 20%, rgba(255, 183, 197, 0.14), transparent 28%),
            radial-gradient(circle at 80% 18%, rgba(244, 114, 182, 0.12), transparent 25%),
            radial-gradient(circle at 50% 75%, rgba(251, 113, 133, 0.10), transparent 35%),
            linear-gradient(180deg, #120d11 0%, #191118 45%, #0f0a0e 100%);
        }

        .cinema-bar {
          position: absolute;
          left: 0;
          width: 100%;
          height: 9vh;
          background: rgba(3, 2, 4, 0.95);
          z-index: 30;
          pointer-events: none;
        }

        .cinema-bar.top {
          top: 0;
          box-shadow: 0 12px 40px rgba(0,0,0,0.45);
        }

        .cinema-bar.bottom {
          bottom: 0;
          box-shadow: 0 -12px 40px rgba(0,0,0,0.45);
        }

        .intro-vignette::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at center, transparent 36%, rgba(0,0,0,0.46) 100%),
            linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.5));
          z-index: 4;
          pointer-events: none;
        }

        .film-grain::after {
          content: "";
          position: absolute;
          inset: -20%;
          opacity: 0.08;
          background-image:
            radial-gradient(circle, rgba(255,255,255,0.85) 0.7px, transparent 0.8px);
          background-size: 14px 14px;
          mix-blend-mode: soft-light;
          animation: grainMove 8s linear infinite;
          z-index: 5;
          pointer-events: none;
        }

        .lens-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 18% 24%, rgba(255,255,255,0.10), transparent 18%),
            radial-gradient(circle at 75% 30%, rgba(255,220,230,0.10), transparent 20%),
            radial-gradient(circle at 50% 80%, rgba(251,113,133,0.08), transparent 24%);
          z-index: 4;
          pointer-events: none;
        }

        .float-heart {
          position: absolute;
          color: rgba(255, 228, 230, 0.24);
          z-index: 3;
          pointer-events: none;
          animation: floatHeart linear infinite;
        }

        @keyframes grainMove {
          0% { transform: translate(0, 0); }
          25% { transform: translate(-2%, 1%); }
          50% { transform: translate(2%, -1.5%); }
          75% { transform: translate(-1.5%, 2%); }
          100% { transform: translate(0, 0); }
        }

        @keyframes floatHeart {
          0% {
            transform: translateY(16px) scale(0.9);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          100% {
            transform: translateY(-115vh) scale(1.16);
            opacity: 0;
          }
        }
      `}</style>

      <div className="intro-shell intro-vignette film-grain relative h-full w-full">
        <div className="cinema-bar top" />
        <div className="cinema-bar bottom" />

        <div className="lens-glow" />

        <div
          className="float-heart left-[10%] top-[94%] text-lg"
          style={{ animationDuration: "13s", animationDelay: "0s" }}
        >
          ♥
        </div>
        <div
          className="float-heart left-[28%] top-[92%] text-sm"
          style={{ animationDuration: "15s", animationDelay: "1.1s" }}
        >
          ♥
        </div>
        <div
          className="float-heart left-[52%] top-[97%] text-base"
          style={{ animationDuration: "14s", animationDelay: "0.8s" }}
        >
          ♥
        </div>
        <div
          className="float-heart left-[73%] top-[93%] text-xl"
          style={{ animationDuration: "12s", animationDelay: "1.8s" }}
        >
          ♥
        </div>
        <div
          className="float-heart left-[88%] top-[95%] text-sm"
          style={{ animationDuration: "16s", animationDelay: "2.3s" }}
        >
          ♥
        </div>

        {!showFinalCaption && !showBlackFade && (
          <button
            type="button"
            onClick={skipIntro}
            className="absolute right-5 top-5 z-40 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-rose-100/85 backdrop-blur-md transition hover:bg-white/15 hover:text-white"
          >
            Skip intro
          </button>
        )}

        {!showFinalCaption && !showBlackFade && (
          <div className="absolute left-0 top-0 z-40 h-1 w-full bg-white/10">
            <motion.div
              key={progress}
              initial={{ width: `${(index / slides.length) * 100}%` }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 2.8, ease: "linear" }}
              className="h-full bg-gradient-to-r from-rose-300/80 via-rose-200/90 to-fuchsia-200/80"
            />
          </div>
        )}

        <div className="relative h-full w-full">
          <AnimatePresence mode="wait">
            {!showBlackFade && (
              <motion.div
                key={slides[index].src}
                initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <motion.div
                  animate={{ scale: [1, 1.05], x: [0, -8, 0], y: [0, -6, 0] }}
                  transition={{ duration: 3.2, ease: "easeInOut" }}
                  className="h-full w-full"
                >
                  <img
                    src={slides[index].src}
                    alt={slides[index].title}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {!showFinalCaption && !showBlackFade && (
            <div className="absolute inset-x-0 bottom-[13vh] z-20 px-6 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-5xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${slides[index].src}-copy`}
                    initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
                    transition={{ duration: 0.75 }}
                    className="max-w-3xl"
                  >
                    <p className="text-[11px] uppercase tracking-[0.42em] text-rose-200/78 sm:text-xs">
                      {slides[index].eyebrow}
                    </p>

                    <h2 className="mt-4 font-serif text-4xl leading-[0.95] text-white sm:text-6xl lg:text-7xl">
                      {slides[index].title}
                    </h2>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-rose-50/78 sm:text-base sm:leading-8">
                      {slides[index].subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center gap-2">
                  {slides.map((_, slideIndex) => (
                    <div
                      key={slideIndex}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        slideIndex === index
                          ? "w-9 bg-rose-200/90"
                          : "w-1.5 bg-white/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="absolute left-6 top-[12vh] z-20 sm:left-8 lg:left-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="rounded-full border border-white/10 bg-black/20 px-4 py-2 backdrop-blur-md"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/70">
                Ken & Riza
              </p>
            </motion.div>
          </div>

          <AnimatePresence>
            {showFinalCaption && !showBlackFade && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 flex items-center justify-center px-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.8 }}
                  className="text-center"
                >
                  <p className="text-[11px] uppercase tracking-[0.42em] text-rose-200/70 sm:text-xs">
                    One last thing
                  </p>
                  <h2 className="mt-5 font-serif text-4xl text-white sm:text-6xl lg:text-7xl">
                    Ready to enter
                    <br />
                    our little world?
                  </h2>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showBlackFade && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 1 }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
                className="absolute inset-0 z-50 bg-black"
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}