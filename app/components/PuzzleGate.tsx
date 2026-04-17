//PuzzleGate.tsx

"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GRID_SIZE = 3;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;
const STORAGE_KEY = "ken-riza-puzzle-solved";

type Tile = number;

function shuffleArray(array: Tile[]) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isSolved(arr: Tile[]) {
  return arr.every((value, index) => value === index);
}

export default function PuzzleGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const solvedOrder = useMemo(
    () => Array.from({ length: TOTAL_TILES }, (_, i) => i),
    []
  );

  const [mounted, setMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    setMounted(true);

    const alreadySolved =
      typeof window !== "undefined" &&
      window.localStorage.getItem(STORAGE_KEY) === "true";

    if (alreadySolved) {
      setUnlocked(true);
      return;
    }

    let shuffled = shuffleArray(solvedOrder);
    while (isSolved(shuffled)) {
      shuffled = shuffleArray(solvedOrder);
    }

    setTiles(shuffled);
    setMoves(0);
  }, [solvedOrder]);

  useEffect(() => {
    if (!mounted || unlocked || tiles.length !== TOTAL_TILES) return;

    if (isSolved(tiles)) {
      window.localStorage.setItem(STORAGE_KEY, "true");
      setShowSuccess(true);

      window.setTimeout(() => {
        setUnlocked(true);
      }, 1800);
    }
  }, [tiles, mounted, unlocked]);

  const swapTiles = (from: number, to: number) => {
    if (from === to) return;

    setTiles((prev) => {
      const next = [...prev];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });

    setMoves((prev) => prev + 1);
  };

  const reshuffle = () => {
    let shuffled = shuffleArray(solvedOrder);
    while (isSolved(shuffled)) {
      shuffled = shuffleArray(solvedOrder);
    }
    setTiles(shuffled);
    setDraggedIndex(null);
    setMoves(0);
  };

  if (!mounted) return null;

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <div className="fixed inset-0 z-[1000] overflow-auto bg-[#120d11] text-rose-50">
      <style>{`
        .puzzle-bg {
          background:
            radial-gradient(circle at 20% 20%, rgba(255, 183, 197, 0.18), transparent 28%),
            radial-gradient(circle at 80% 18%, rgba(244, 114, 182, 0.16), transparent 25%),
            radial-gradient(circle at 50% 75%, rgba(251, 113, 133, 0.12), transparent 35%),
            linear-gradient(180deg, #120d11 0%, #191118 45%, #0f0a0e 100%);
        }

        .glow-orb, .glow-orb-2, .glow-orb-3 {
          position: absolute;
          border-radius: 9999px;
          filter: blur(80px);
          opacity: 0.45;
          pointer-events: none;
        }

        .glow-orb {
          width: 20rem;
          height: 20rem;
          background: rgba(251, 113, 133, 0.2);
          top: 4rem;
          left: -3rem;
          animation: driftOne 10s ease-in-out infinite;
        }

        .glow-orb-2 {
          width: 24rem;
          height: 24rem;
          background: rgba(244, 114, 182, 0.15);
          top: 16rem;
          right: -4rem;
          animation: driftTwo 13s ease-in-out infinite;
        }

        .glow-orb-3 {
          width: 18rem;
          height: 18rem;
          background: rgba(255, 228, 230, 0.08);
          bottom: 6rem;
          left: 40%;
          animation: pulseSlow 8s ease-in-out infinite;
        }

        .floating-heart {
          position: absolute;
          color: rgba(255, 228, 230, 0.35);
          pointer-events: none;
          animation: floatHeart linear infinite;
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
          0%, 100% { opacity: .24; transform: scale(1); }
          50% { opacity: .48; transform: scale(1.12); }
        }

        @keyframes floatHeart {
          0% {
            transform: translateY(20px) scale(0.8);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          100% {
            transform: translateY(-120vh) scale(1.2);
            opacity: 0;
          }
        }
      `}</style>

      <div className="puzzle-bg relative min-h-screen px-6 py-10 sm:px-8 lg:px-12">
        <div className="glow-orb" />
        <div className="glow-orb-2" />
        <div className="glow-orb-3" />

        <div
          className="floating-heart left-[8%] top-[85%] text-xl"
          style={{ animationDuration: "12s", animationDelay: "0s" }}
        >
          ♥
        </div>
        <div
          className="floating-heart left-[18%] top-[95%] text-sm"
          style={{ animationDuration: "15s", animationDelay: "2s" }}
        >
          ♥
        </div>
        <div
          className="floating-heart left-[32%] top-[88%] text-lg"
          style={{ animationDuration: "11s", animationDelay: "1s" }}
        >
          ♥
        </div>
        <div
          className="floating-heart left-[52%] top-[92%] text-sm"
          style={{ animationDuration: "16s", animationDelay: "4s" }}
        >
          ♥
        </div>
        <div
          className="floating-heart left-[68%] top-[90%] text-xl"
          style={{ animationDuration: "13s", animationDelay: "1.5s" }}
        >
          ♥
        </div>
        <div
          className="floating-heart left-[82%] top-[96%] text-base"
          style={{ animationDuration: "14s", animationDelay: "3s" }}
        >
          ♥
        </div>

        <div className="mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7 }}
            className="mb-8 text-center"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
              Before you enter...
            </p>
            <h1 className="mt-4 font-serif text-5xl text-white sm:text-6xl">
              Put us back together first
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-rose-50/78">
              Arrange the pieces to unlock our little world.
            </p>
          </motion.div>

          <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            >
              <div className="mb-4 flex items-center justify-between rounded-[1.3rem] border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-rose-200/55">
                    Move counter
                  </p>
                  <p className="mt-1 font-serif text-3xl text-white">{moves}</p>
                </div>

                <button
                  type="button"
                  onClick={reshuffle}
                  className="rounded-full border border-white/10 bg-white/10 px-5 py-2.5 text-sm text-white transition hover:bg-white/15"
                >
                  Shuffle again
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {tiles.map((tile, index) => {
                  const row = Math.floor(tile / GRID_SIZE);
                  const col = tile % GRID_SIZE;

                  return (
                    <button
                      key={`${tile}-${index}`}
                      type="button"
                      draggable
                      onDragStart={() => setDraggedIndex(index)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (draggedIndex !== null) {
                          swapTiles(draggedIndex, index);
                        }
                        setDraggedIndex(null);
                      }}
                      onClick={() => {
                        if (draggedIndex === null) {
                          setDraggedIndex(index);
                        } else {
                          swapTiles(draggedIndex, index);
                          setDraggedIndex(null);
                        }
                      }}
                      className={`relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition ${
                        draggedIndex === index
                          ? "scale-[0.97] ring-2 ring-rose-200/40"
                          : "hover:scale-[1.02]"
                      }`}
                      aria-label={`Puzzle piece ${index + 1}`}
                    >
                      <div
                        className="absolute inset-0 bg-cover bg-no-repeat"
                        style={{
                          backgroundImage: "url('/puzzle-love.jpg')",
                          backgroundSize: `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`,
                          backgroundPosition: `${(col / (GRID_SIZE - 1)) * 100}% ${
                            (row / (GRID_SIZE - 1)) * 100
                          }%`,
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-rose-200/60">
                How to play
              </p>

              <div className="mt-5 space-y-4 text-rose-50/78">
                <p>Drag and drop the puzzle pieces into the correct places.</p>
                <p>
                  On mobile or if dragging feels awkward, tap one piece, then tap
                  another to swap them.
                </p>
                <p>Once the picture is complete, the site will open automatically.</p>
              </div>

              <div className="mt-8">
                <p className="mb-3 text-sm uppercase tracking-[0.25em] text-rose-200/60">
                  Preview
                </p>
                <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
                  <img
                    src="/puzzle-love.jpg"
                    alt="Puzzle preview"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-6 rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                <p className="text-sm uppercase tracking-[0.2em] text-rose-200/60">
                  Little hint
                </p>
                <p className="mt-2 text-sm leading-7 text-rose-50/72">
                  Start with the corners and edges first, then bring the middle
                  pieces home.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#120d11]/82 px-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [0.9, 1.06, 1], opacity: 1 }}
                transition={{ duration: 0.9 }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-rose-200/20 bg-white/5 text-3xl text-rose-200 shadow-[0_0_30px_rgba(251,113,133,0.25)]"
              >
                ♥
              </motion.div>

              <p className="text-sm uppercase tracking-[0.4em] text-rose-200/65">
                You did it
              </p>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.55 }}
                className="mt-4 font-serif text-4xl text-white sm:text-5xl"
              >
                You unlocked our little world, love.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.55 }}
                className="mx-auto mt-4 max-w-xl text-base leading-8 text-rose-50/78"
              >
                Thank you for putting us back together.
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}