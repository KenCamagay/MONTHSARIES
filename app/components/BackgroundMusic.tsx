"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

let sharedAudio: HTMLAudioElement | null = null;

function getSharedAudio() {
  if (typeof window === "undefined") return null;

  if (!sharedAudio) {
    sharedAudio = new Audio("/music/our-song.mp3");
    sharedAudio.loop = true;
    sharedAudio.preload = "auto";
  }

  return sharedAudio;
}

function MusicPlayerWidget({
  title,
  subtitle,
  isPlaying,
  volume,
  setVolume,
  onToggle,
}: {
  title: string;
  subtitle: string;
  isPlaying: boolean;
  volume: number;
  setVolume: (value: number) => void;
  onToggle: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-[300] flex items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 14, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="mb-2 w-[210px] rounded-[1.45rem] border border-white/10 bg-[#140d12]/74 p-3 text-rose-50 shadow-[0_18px_55px_rgba(0,0,0,0.36)] backdrop-blur-xl"
          >
            <p className="text-[10px] uppercase tracking-[0.28em] text-rose-200/55">
              {title}
            </p>

            <p className="mt-1 font-serif text-lg text-white">{subtitle}</p>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={onToggle}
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
          className="group relative flex h-[88px] w-[88px] items-center justify-center rounded-[2rem] border border-white/10 bg-[#1a1218]/82 shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur-xl"
        >
          <motion.div
            animate={{
              opacity: isPlaying ? [0.18, 0.34, 0.18] : 0.14,
              scale: isPlaying ? [1, 1.08, 1] : 1,
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-2 rounded-[1.6rem] bg-rose-300/10 blur-md"
          />

          <div className="relative flex h-[66px] w-[66px] items-center justify-center">
            <motion.div
              animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={
                isPlaying
                  ? { duration: 4.8, repeat: Infinity, ease: "linear" }
                  : { duration: 0.4 }
              }
              className="relative h-[54px] w-[54px] rounded-full"
            >
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.22),rgba(255,255,255,0.04)_24%,rgba(12,12,12,0.96)_60%,rgba(0,0,0,1)_100%)]" />
              <div className="absolute inset-[7px] rounded-full border border-white/10" />
              <div className="absolute inset-[14px] rounded-full border border-white/10" />
              <div className="absolute inset-[21px] rounded-full bg-gradient-to-br from-rose-300/80 via-rose-200/55 to-fuchsia-200/60 shadow-[0_0_18px_rgba(255,190,210,0.35)]" />
              <div className="absolute left-1/2 top-1/2 h-[8px] w-[8px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            </motion.div>

            <motion.div
              animate={
                isPlaying
                  ? { rotate: 18, x: -2, y: 1 }
                  : { rotate: 2, x: 0, y: 0 }
              }
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute right-[4px] top-[3px] origin-bottom"
            >
              <div className="relative h-[38px] w-[22px]">
                <div className="absolute right-[8px] top-0 h-[30px] w-[4px] rounded-full bg-gradient-to-b from-rose-100/80 to-rose-200/25 shadow-[0_0_10px_rgba(255,230,235,0.2)]" />
                <div className="absolute bottom-[6px] right-[1px] h-[14px] w-[16px] rounded-full border border-white/10 bg-white/10 backdrop-blur-sm" />
                <div className="absolute bottom-[2px] right-0 h-[7px] w-[7px] rounded-full bg-rose-100/80 shadow-[0_0_8px_rgba(255,230,235,0.28)]" />
              </div>
            </motion.div>
          </div>

          <div className="pointer-events-none absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-white/10 text-[10px] text-white/80">
            ♪
          </div>
        </motion.button>

        <div className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.22em] text-rose-100/45">
          music
        </div>
      </div>
    </div>
  );
}

export default function BackgroundMusic() {
  const pathname = usePathname();
  const audio = useMemo(() => getSharedAudio(), []);
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [introVisible, setIntroVisible] = useState(false);

  const wasPlayingBeforeLetterRef = useRef(false);
  const isLetterPage = pathname === "/anniversary/third";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleIntroVisibility = (event: Event) => {
      const customEvent = event as CustomEvent<{ visible: boolean }>;
      setIntroVisible(Boolean(customEvent.detail?.visible));
    };

    window.addEventListener(
      "ken-riza-intro-visibility",
      handleIntroVisibility as EventListener
    );

    return () => {
      window.removeEventListener(
        "ken-riza-intro-visibility",
        handleIntroVisibility as EventListener
      );
    };
  }, []);

  useEffect(() => {
    if (!audio) return;

    const savedPlaying = window.localStorage.getItem("ken-riza-music-playing");
    const savedVolume = window.localStorage.getItem("ken-riza-music-volume");
    const savedTime = window.localStorage.getItem("ken-riza-music-time");

    if (savedVolume) {
      const parsed = Number(savedVolume);
      if (!Number.isNaN(parsed)) {
        setVolume(parsed);
        audio.volume = parsed;
      }
    } else {
      audio.volume = 0.35;
    }

    if (savedTime) {
      const parsedTime = Number(savedTime);
      if (!Number.isNaN(parsedTime)) {
        audio.currentTime = parsedTime;
      }
    }

    if (!audio.paused) {
      setIsPlaying(true);
      setHasStarted(true);
      return;
    }

    if (savedPlaying === "true" && !isLetterPage) {
      setHasStarted(true);
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [audio, isLetterPage]);

  useEffect(() => {
    if (!audio) return;

    audio.volume = volume;
    window.localStorage.setItem("ken-riza-music-volume", String(volume));
  }, [audio, volume]);

  useEffect(() => {
    if (!audio || !mounted) return;

    const handlePlay = () => {
      setIsPlaying(true);
      setHasStarted(true);
      window.localStorage.setItem("ken-riza-music-playing", "true");
    };

    const handlePause = () => {
      setIsPlaying(false);
      window.localStorage.setItem("ken-riza-music-playing", "false");
    };

    const handleTimeUpdate = () => {
      window.localStorage.setItem(
        "ken-riza-music-time",
        String(audio.currentTime)
      );
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [audio, mounted]);

  useEffect(() => {
    if (!audio || !mounted) return;

    if (isLetterPage) {
      wasPlayingBeforeLetterRef.current = !audio.paused;
      if (!audio.paused) {
        audio.pause();
      }
      return;
    }

    if (!isLetterPage && wasPlayingBeforeLetterRef.current) {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });

      wasPlayingBeforeLetterRef.current = false;
    }
  }, [audio, mounted, isLetterPage]);

  const toggleMusic = async () => {
    if (!audio || isLetterPage) return;

    if (!hasStarted) {
      setHasStarted(true);
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setHasStarted(true);
        window.localStorage.setItem("ken-riza-music-playing", "true");
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
      window.localStorage.setItem("ken-riza-music-playing", "false");
    }
  };

  if (!mounted || isLetterPage || introVisible) return null;

  return (
    <MusicPlayerWidget
      title="Background Music"
      subtitle="Our song ♡"
      isPlaying={isPlaying}
      volume={volume}
      setVolume={setVolume}
      onToggle={toggleMusic}
    />
  );
}