"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LetterMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);

  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.42);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const clearFade = () => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  };

  const fadeInAudio = (targetVolume: number, duration = 3000) => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFade();

    const startTime = performance.now();
    audio.volume = 0.01;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const eased = progress * progress * (3 - 2 * progress);
      audio.volume = Math.min(targetVolume * eased, targetVolume);

      if (progress < 1) {
        fadeFrameRef.current = requestAnimationFrame(animate);
      } else {
        audio.volume = targetVolume;
        fadeFrameRef.current = null;
      }
    };

    fadeFrameRef.current = requestAnimationFrame(animate);
  };

  const fadeOutPause = (duration = 700) => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFade();

    const startVolume = audio.volume;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - progress;

      audio.volume = Math.max(startVolume * eased, 0);

      if (progress < 1) {
        fadeFrameRef.current = requestAnimationFrame(animate);
      } else {
        audio.volume = 0;
        audio.pause();
        setIsPlaying(false);
        fadeFrameRef.current = null;
      }
    };

    fadeFrameRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !mounted) return;

    audio.volume = 0;

    const tryPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        fadeInAudio(volume, 3000);
      } catch {
        setIsPlaying(false);
      }
    };

    tryPlay();

    return () => {
      clearFade();
      audio.pause();
      audio.currentTime = 0;
    };
  }, [mounted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isPlaying) return;
    audio.volume = volume;
  }, [volume, isPlaying]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        audio.volume = 0.01;
        await audio.play();
        setIsPlaying(true);
        fadeInAudio(volume, 2200);
      } catch {
        setIsPlaying(false);
      }
    } else {
      fadeOutPause(500);
    }
  };

  if (!mounted) return null;

  return (
    <>
      <audio ref={audioRef} src="/music/letter-song.mp3" loop preload="auto" />

      <div className="fixed bottom-4 right-4 z-[300] flex items-end gap-3">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, x: 16, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="mb-2 w-[190px] rounded-[1.4rem] border border-white/10 bg-[#140d12]/72 p-3 text-rose-50 shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-rose-200/55">
                Letter Music
              </p>

              <p className="mt-1 font-serif text-lg text-white">
                Our moment ♡
              </p>

              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMusic}
                  className="rounded-full border border-rose-200/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/15"
                >
                  {isPlaying ? "Pause" : "Play"}
                </button>

                <span className="text-xs text-rose-100/65">
                  {isPlaying ? "Playing" : "Paused"}
                </span>
              </div>

              <div className="mt-3">
                <label className="mb-1.5 block text-[11px] text-rose-100/55">
                  Volume
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full accent-rose-300"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative">
          <motion.button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            whileTap={{ scale: 0.96 }}
            className="group relative flex h-[74px] w-[74px] items-center justify-center rounded-full border border-white/10 bg-[#1b1218]/80 shadow-[0_18px_45px_rgba(0,0,0,0.42)] backdrop-blur-xl"
          >
            <motion.div
              animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={
                isPlaying
                  ? { duration: 4.8, repeat: Infinity, ease: "linear" }
                  : { duration: 0.4 }
              }
              className="relative h-[58px] w-[58px] rounded-full"
            >
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.22),rgba(255,255,255,0.04)_22%,rgba(10,10,10,0.96)_60%,rgba(0,0,0,1)_100%)]" />
              <div className="absolute inset-[8px] rounded-full border border-white/10" />
              <div className="absolute inset-[15px] rounded-full border border-white/10" />
              <div className="absolute inset-[22px] rounded-full bg-gradient-to-br from-rose-300/80 via-rose-200/55 to-fuchsia-200/60 shadow-[0_0_18px_rgba(255,190,210,0.35)]" />
              <div className="absolute left-1/2 top-1/2 h-[8px] w-[8px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            </motion.div>

            <motion.div
              animate={
                isPlaying
                  ? {
                      opacity: [0.18, 0.36, 0.18],
                      scale: [1, 1.08, 1],
                    }
                  : {
                      opacity: 0.15,
                      scale: 1,
                    }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full bg-rose-300/10 blur-md"
            />

            <div className="pointer-events-none absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-white/10 text-[10px] text-white/80">
              ♪
            </div>
          </motion.button>

          <div className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.22em] text-rose-100/45">
            vinyl
          </div>
        </div>
      </div>
    </>
  );
}