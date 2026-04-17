//anniversary/third/page.tsx

"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import ScrollReveal from "../../components/ScrollReveal";
import LetterMusic from "../../components/LetterMusic";

function ParagraphReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const floatingHearts = [
  { id: 1, left: "7%", top: "10%", size: 18, delay: 0, duration: 8.2, x: 18 },
  { id: 2, left: "18%", top: "28%", size: 14, delay: 1.2, duration: 9.3, x: -12 },
  { id: 3, left: "86%", top: "14%", size: 16, delay: 0.5, duration: 8.1, x: 16 },
  { id: 4, left: "78%", top: "36%", size: 20, delay: 1.8, duration: 8.8, x: -14 },
  { id: 5, left: "10%", top: "56%", size: 15, delay: 0.9, duration: 9.6, x: 20 },
  { id: 6, left: "90%", top: "68%", size: 17, delay: 1.5, duration: 8.7, x: -18 },
  { id: 7, left: "24%", top: "82%", size: 13, delay: 2.2, duration: 10.2, x: 12 },
  { id: 8, left: "72%", top: "84%", size: 15, delay: 0.7, duration: 9.1, x: -16 },
];

const butterflies = [
  { id: 1, left: "14%", top: "18%", size: 22, delay: 0.2, duration: 10.5, x: 24, y: -16 },
  { id: 2, left: "82%", top: "24%", size: 20, delay: 0.8, duration: 9.8, x: -20, y: -14 },
  { id: 3, left: "20%", top: "72%", size: 18, delay: 1.1, duration: 11.2, x: 18, y: -12 },
  { id: 4, left: "86%", top: "78%", size: 16, delay: 1.7, duration: 10.4, x: -16, y: -10 },
];

const mainButterfly = {
  left: "79%",
  top: "46%",
  size: 56,
  delay: 0.4,
  duration: 12.5,
  x: -34,
  y: -20,
};

const outroHearts = Array.from({ length: 16 }).map((_, i) => ({
  id: i + 1,
  left: `${6 + (i % 8) * 11}%`,
  top: `${10 + Math.floor(i / 4) * 18}%`,
  size: 14 + (i % 3) * 6,
  delay: i * 0.18,
  duration: 7 + (i % 4),
  x: i % 2 === 0 ? 14 : -14,
}));

const outroPetals = Array.from({ length: 18 }).map((_, i) => ({
  id: i + 1,
  left: `${4 + i * 5.2}%`,
  delay: i * 0.22,
  duration: 10 + (i % 5),
  size: 10 + (i % 4) * 4,
  drift: i % 2 === 0 ? 30 : -24,
}));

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
      className="pointer-events-none absolute z-[1] text-rose-200/45 drop-shadow-[0_0_18px_rgba(251,113,133,0.75)]"
      style={{ left, top, fontSize: `${size}px` }}
      animate={{
        y: [0, -18, 0],
        x: [0, x, 0],
        opacity: [0.25, 0.8, 0.25],
        scale: [1, 1.15, 1],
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
          ? "drop-shadow-[0_0_22px_rgba(255,220,235,0.95)]"
          : "drop-shadow-[0_0_14px_rgba(255,220,235,0.75)]"
      }`}
      fill="none"
    >
      <path
        d="M31.7 30.8C25.9 20.1 15.7 13.9 9.6 15.7C5.2 17 4 23.2 7 28.7C10.4 34.8 18.6 38.8 28.8 34.2"
        fill={glow ? "rgba(255,235,242,0.42)" : "rgba(255,225,235,0.32)"}
        stroke="rgba(255,240,245,0.78)"
        strokeWidth="1.3"
      />
      <path
        d="M32.3 30.8C38.1 20.1 48.3 13.9 54.4 15.7C58.8 17 60 23.2 57 28.7C53.6 34.8 45.4 38.8 35.2 34.2"
        fill={glow ? "rgba(255,235,242,0.42)" : "rgba(255,225,235,0.32)"}
        stroke="rgba(255,240,245,0.78)"
        strokeWidth="1.3"
      />
      <path
        d="M31.7 33.2C25.6 38.3 21.8 45.3 23.3 50.1C24.3 53.4 28.1 54.8 31.3 52.8C34.7 50.8 35.9 43.9 33.2 35.2"
        fill={glow ? "rgba(251,113,133,0.32)" : "rgba(251,113,133,0.2)"}
        stroke="rgba(255,215,228,0.68)"
        strokeWidth="1.2"
      />
      <path
        d="M32.3 33.2C38.4 38.3 42.2 45.3 40.7 50.1C39.7 53.4 35.9 54.8 32.7 52.8C29.3 50.8 28.1 43.9 30.8 35.2"
        fill={glow ? "rgba(251,113,133,0.32)" : "rgba(251,113,133,0.2)"}
        stroke="rgba(255,215,228,0.68)"
        strokeWidth="1.2"
      />
      <path
        d="M32 27C31.5 31.3 31.1 35.7 31.5 40.6"
        stroke="rgba(255,245,247,0.96)"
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
      className="pointer-events-none absolute z-[1]"
      style={{ left, top, width: size, height: size }}
      animate={{
        x: [0, x, x * 0.35, 0],
        y: [0, y, y * 0.45, 0],
        opacity: main ? [0.55, 1, 0.7, 0.55] : [0.24, 0.65, 0.4, 0.24],
        scale: main ? [1, 1.18, 1.06, 1] : [0.95, 1.08, 1, 0.95],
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

function FallingPetal({
  left,
  size,
  delay,
  duration,
  drift,
}: {
  left: string;
  size: number;
  delay: number;
  duration: number;
  drift: number;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute top-[-10%] z-[1]"
      style={{ left, width: size, height: size * 1.4 }}
      animate={{
        y: ["0vh", "120vh"],
        x: [0, drift, drift * 0.3],
        rotate: [-12, 28, -8, 18],
        opacity: [0, 0.85, 0.6, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg viewBox="0 0 40 56" className="h-full w-full drop-shadow-[0_0_10px_rgba(255,210,225,0.5)]">
        <path
          d="M20 2C27 12 35 20 35 31C35 43 28 54 20 54C12 54 5 43 5 31C5 20 13 12 20 2Z"
          fill="rgba(255,215,228,0.68)"
          stroke="rgba(255,235,242,0.8)"
          strokeWidth="1.2"
        />
      </svg>
    </motion.div>
  );
}

export default function ThirdAnniversaryPage() {
  const [showOutro, setShowOutro] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showOutro ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showOutro]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#120d11] text-rose-50">
      <LetterMusic />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Inter', sans-serif; background: #120d11; }
        h1, h2, h3, blockquote, .font-serif { font-family: 'Cormorant Garamond', serif; }

        .bg-letter {
          background:
            radial-gradient(circle at 20% 20%, rgba(255, 183, 197, 0.16), transparent 28%),
            radial-gradient(circle at 80% 18%, rgba(244, 114, 182, 0.14), transparent 25%),
            radial-gradient(circle at 50% 75%, rgba(251, 113, 133, 0.10), transparent 35%),
            linear-gradient(180deg, #120d11 0%, #191118 45%, #0f0a0e 100%);
        }

        .paper-glow {
          background:
            linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.06)),
            radial-gradient(circle at top, rgba(255,240,244,0.08), transparent 30%);
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow:
            0 24px 80px rgba(0,0,0,0.38),
            0 0 80px rgba(255,220,230,0.06);
          backdrop-filter: blur(18px);
        }

        .letter-vignette::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 48%, rgba(8, 6, 8, 0.34) 100%);
          pointer-events: none;
        }

        .letter-shine::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            120deg,
            rgba(255,255,255,0.08),
            rgba(255,255,255,0.02) 22%,
            transparent 45%,
            rgba(255,255,255,0.03) 70%,
            rgba(255,255,255,0.08)
          );
          pointer-events: none;
          opacity: 0.7;
        }

        .soft-orb, .soft-orb-2, .soft-orb-3 {
          position: absolute;
          border-radius: 9999px;
          filter: blur(80px);
          pointer-events: none;
          opacity: 0.4;
        }

        .soft-orb {
          width: 20rem;
          height: 20rem;
          background: rgba(251, 113, 133, 0.18);
          top: 5rem;
          left: -4rem;
          animation: driftOne 11s ease-in-out infinite;
        }

        .soft-orb-2 {
          width: 24rem;
          height: 24rem;
          background: rgba(244, 114, 182, 0.14);
          top: 14rem;
          right: -5rem;
          animation: driftTwo 13s ease-in-out infinite;
        }

        .soft-orb-3 {
          width: 18rem;
          height: 18rem;
          background: rgba(255, 228, 230, 0.08);
          bottom: 8rem;
          left: 40%;
          animation: pulseSlow 8s ease-in-out infinite;
        }

        .quote-glow {
          text-shadow: 0 0 26px rgba(255, 220, 230, 0.16);
        }

        .outro-title {
          text-shadow:
            0 0 24px rgba(255, 220, 230, 0.22),
            0 0 60px rgba(251, 113, 133, 0.14);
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
      `}</style>

      <div className="relative bg-letter letter-vignette">
        <div className="soft-orb" />
        <div className="soft-orb-2" />
        <div className="soft-orb-3" />

        {floatingHearts.map((heart) => (
          <FloatingHeart key={heart.id} {...heart} />
        ))}

        {butterflies.map((butterfly) => (
          <FloatingButterfly key={butterfly.id} {...butterfly} />
        ))}

        <FloatingButterfly {...mainButterfly} main />

        <AnimatePresence>
          {showOutro && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#0d0910]/95 px-6 backdrop-blur-xl"
            >
              <div className="absolute inset-0">
                <motion.div
                  className="absolute left-[8%] top-[12%] h-72 w-72 rounded-full bg-rose-300/14 blur-3xl"
                  animate={{ x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute right-[8%] top-[20%] h-80 w-80 rounded-full bg-fuchsia-300/12 blur-3xl"
                  animate={{ x: [0, -26, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute left-[50%] bottom-[10%] h-64 w-64 -translate-x-1/2 rounded-full bg-white/8 blur-3xl"
                  animate={{ y: [0, -18, 0], scale: [1, 1.12, 1] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                />

                {outroHearts.map((heart) => (
                  <motion.div
                    key={heart.id}
                    className="absolute text-rose-200/48 drop-shadow-[0_0_18px_rgba(251,113,133,0.7)]"
                    style={{
                      left: heart.left,
                      top: heart.top,
                      fontSize: `${heart.size}px`,
                    }}
                    animate={{
                      y: [0, -18, 0],
                      x: [0, heart.x, 0],
                      opacity: [0.2, 0.8, 0.2],
                      scale: [1, 1.15, 1],
                    }}
                    transition={{
                      duration: heart.duration,
                      delay: heart.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    ♥
                  </motion.div>
                ))}

                {outroPetals.map((petal) => (
                  <FallingPetal
                    key={petal.id}
                    left={petal.left}
                    size={petal.size}
                    delay={petal.delay}
                    duration={petal.duration}
                    drift={petal.drift}
                  />
                ))}

                <FloatingButterfly
                  left="14%"
                  top="18%"
                  size={26}
                  delay={0.3}
                  duration={10.6}
                  x={24}
                  y={-14}
                />
                <FloatingButterfly
                  left="84%"
                  top="28%"
                  size={24}
                  delay={1.1}
                  duration={11.2}
                  x={-24}
                  y={-15}
                />
                <FloatingButterfly
                  left="22%"
                  top="72%"
                  size={22}
                  delay={0.8}
                  duration={10.8}
                  x={18}
                  y={-12}
                />
                <FloatingButterfly
                  left="80%"
                  top="72%"
                  size={24}
                  delay={1.6}
                  duration={11.4}
                  x={-20}
                  y={-14}
                />
                <FloatingButterfly
                  left="72%"
                  top="44%"
                  size={70}
                  delay={0.4}
                  duration={12.8}
                  x={-40}
                  y={-20}
                  main
                />
              </div>

              <button
                onClick={() => setShowOutro(false)}
                className="absolute right-6 top-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-rose-100/80 transition hover:bg-white/10 hover:text-white"
              >
                Close
              </button>

              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.98 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 max-w-4xl text-center"
              >
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.7 }}
                  className="text-sm uppercase tracking-[0.45em] text-rose-200/60"
                >
                  Final scene
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24, duration: 0.85 }}
                  className="outro-title mt-6 font-serif text-5xl text-white sm:text-6xl lg:text-8xl"
                >
                  And after every chapter,
                  <br />
                  I still choose you.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.46, duration: 0.8 }}
                  className="mx-auto mt-6 max-w-2xl text-base leading-8 text-rose-50/78 sm:text-lg"
                >
                  Happy 3rd anniversary, my love.
                  <br />
                  My heart still finds its home in you.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.72, duration: 0.8 }}
                  className="mt-12"
                >
                  <p className="font-serif text-4xl text-rose-100 sm:text-5xl">
                    Ken <span className="text-rose-300">♡</span> Riza
                  </p>
                  <p className="mt-4 text-rose-100/70">
                    Forever, always, and still.
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 mx-auto max-w-5xl px-6 py-10 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="mb-8 flex justify-center sm:justify-start">
              <Link
                href="/anniversary"
                className="inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-rose-100/80 transition hover:bg-white/10 hover:text-white"
              >
                ← Back to Anniversary
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <section className="paper-glow letter-shine relative rounded-[2.5rem] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
              <div className="mx-auto max-w-3xl">
                <p className="text-center text-sm uppercase tracking-[0.38em] text-rose-200/65">
                  3rd Anniversary
                </p>

                <h1 className="mt-4 text-center font-serif text-5xl text-white sm:text-6xl lg:text-7xl">
                  Happy Anniversary, love!!!
                </h1>

                <p className="mt-4 text-center text-rose-100/75">
                  For Riza, with all my love.
                </p>

                <div className="mx-auto mt-8 h-px w-32 bg-gradient-to-r from-transparent via-rose-200/50 to-transparent" />

                <div className="mt-12 space-y-7 text-[15px] leading-8 text-rose-50/84 sm:text-[17px] sm:leading-9">
                  <ParagraphReveal>
                    <p>
                      Three years. Three years of officially being together. Three
                      years of love, of fights, of tampuhan, of sayahan, of lungkotan,
                      and of everything in between. And through all of that, one thing
                      never changed—my love for you never lessened, never disappeared.
                      It only grew stronger.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      You know, the start of our love reminds me of a small tree
                      sprout. For a sprout to grow, it needs sunlight, water, care,
                      and love. Just like us, for our relationship to grow, we need
                      patience, understanding, trust, and of course, love. There may
                      be storms, and there may be days that feel too hot or too heavy,
                      but despite all that, we kept growing together. Lumalago talaga
                      tayo HAHAHAHA. Okay, back to being serious.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      And now, here we are today. Our love feels like a fully grown
                      tree—strong, steady, and deeply rooted. A kind of love that can
                      give shade, comfort, and strength. A love that can someday carry
                      beautiful fruits too… pero Lord, wag muna po, maaga pa HAHAHA.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal className="quote-glow border-l border-rose-200/20 pl-6 font-serif text-2xl leading-relaxed text-white sm:text-3xl">
                    <blockquote>
                      Our love feels like a fully grown tree—strong, steady, and
                      deeply rooted.
                    </blockquote>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      Maybe other people won’t always see us as a perfect couple, and
                      honestly, I know we’re not perfect all the time. We’re still
                      young, and we still have so much to learn. We still have time to
                      grow, to be better, and to understand each other more. But even
                      then, I’d still say we are perfect for each other. And that’s
                      something I’ll always be proud of.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      There are times when I get scared. Sometimes I worry that you
                      might find someone better than me—someone more handsome, more
                      mature, richer, or just better in ways I think I’m lacking. But
                      even with those thoughts, I still hold on to hope, because deep
                      down, I believe that if I’m really the one you love, then no
                      matter who comes into your life, you’ll still choose me.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      I want you to know that I’m always willing to be better—for you,
                      and for us. That’s why I always try my best to be where you are,
                      to go where you’re going, to accompany you, help you with what
                      you need, treat you when I can, go with you on errands, and just
                      spend as much time with you as possible. Not because I have to,
                      but because I genuinely love doing life with you.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      I’m sorry if sometimes I get too scared, too emotional, or too
                      sensitive. I trust you with all my heart. I know you’re loyal,
                      and I know your love is real. It’s just that sometimes I can’t
                      shake the feeling that I’m not doing enough or that I’m not good
                      enough. Sometimes I get scared when you’re upset with me,
                      because I worry that maybe one day you’ll think I’m not worth
                      fighting for. I really hope that never happens.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      So whenever there’s something wrong, please tell me. If there’s
                      something you want me to improve, please tell me. If I did
                      something that hurt you or made you mad, please tell me, because
                      I want to fix it. I want to grow. I want to love you better. I
                      never want to keep hurting you in the same ways if I can help
                      it.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      I also hope I’m giving you the love you want and deserve. I hope
                      I’m making you feel loved in the ways that matter to you.
                      Sometimes I wonder if I’m too much, if I’m too clingy, or if I
                      make you feel like you don’t have enough space. I still remember
                      when we fought before and you said that you also wanted time for
                      yourself. I’m sorry if sometimes I always want to be beside you
                      or go wherever you go. It’s just because I love being near you.
                      But I never want my love to feel heavy for you. I never want you
                      to feel trapped. I just hope you know that all of it comes from
                      how deeply I love you.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      If you asked me to read all of Shakespeare’s sonnets, I’d do it
                      for you. If you asked me to climb the highest tree, I’d do it
                      for you. If you asked me to buy you napkins, I’d do it for you
                      too—ilang beses na nga eh HAHAHA. I’m not doing those things to
                      prove a point. In fact, I didn’t even realize how willing I was
                      to do everything for you until I noticed that I genuinely love
                      doing things for you, especially when it means helping you or
                      making your life a little easier.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      At the beginning of our relationship, we were just writing pages
                      in our story. Then those pages became chapters. And in those
                      chapters, we felt so many emotions. We learned so many
                      things—what’s right and wrong, how to handle each other, how to
                      understand each other, and how to love each other the right way.
                      And I hope we continue writing this story together.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      I hope that one day, our story grows even bigger. That we fill
                      it with more love, more memories, more laughter, and maybe
                      someday the little dreams we always talk about—a mini you and a
                      mini me. And more than anything, I hope that when this beautiful
                      book of ours reaches its final chapter, it ends the happiest way
                      possible: with you and me still together.
                    </p>
                  </ParagraphReveal>

                  <ParagraphReveal className="quote-glow border-l border-rose-200/20 pl-6 font-serif text-2xl leading-relaxed text-white sm:text-3xl">
                    <blockquote>
                      I hope that when this beautiful book of ours reaches its final
                      chapter, it ends the happiest way possible: with you and me still together.
                    </blockquote>
                  </ParagraphReveal>

                  <ParagraphReveal>
                    <p>
                      I love you so much. Happy 3rd anniversary, love.
                    </p>
                  </ParagraphReveal>
                </div>

                <ScrollReveal delay={0.12}>
                  <div className="mt-14 border-t border-white/10 pt-8 text-right">
                    <p className="text-base text-rose-100/75">Always and only yours,</p>
                    <p className="mt-2 font-serif text-3xl text-white">Ken</p>

                    <div className="mt-8 flex justify-end">
                      <button
                        onClick={() => setShowOutro(true)}
                        className="rounded-full border border-rose-200/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/15"
                      >
                        One last thing
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}