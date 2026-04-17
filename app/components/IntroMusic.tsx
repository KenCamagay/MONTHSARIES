"use client";

import { useEffect, useRef } from "react";

export default function IntroMusic({ active }: { active: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const frameRef = useRef<number | null>(null);

  const clearFade = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  };

  const fadeIn = (target = 0.45, duration = 3000) => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFade();

    const start = performance.now();
    audio.volume = 0.01;

    const animate = (t: number) => {
      const progress = Math.min((t - start) / duration, 1);

      // smooth cinematic easing
      const eased = progress * progress * (3 - 2 * progress);

      audio.volume = Math.min(target * eased, target);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  };

  const fadeOut = (duration = 800) => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFade();

    const startVol = audio.volume;
    const start = performance.now();

    const animate = (t: number) => {
      const progress = Math.min((t - start) / duration, 1);
      const eased = 1 - progress;

      audio.volume = Math.max(startVol * eased, 0);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        audio.pause();
        audio.currentTime = 0;
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (active) {
      audio.volume = 0;
      audio
        .play()
        .then(() => fadeIn(0.45, 3200))
        .catch(() => {});
    } else {
      fadeOut(700);
    }

    return () => clearFade();
  }, [active]);

  return (
    <audio
      ref={audioRef}
      src="/music/intro-music.mp3"
      loop
      preload="auto"
    />
  );
}