//SiteShell.tsx

"use client";

import { motion } from "framer-motion";
import Navbar from "./Navbar";

const floatingHearts = [
  { id: 1, left: "6%", top: "9%", size: 20, delay: 0, duration: 8.4, x: 18 },
  { id: 2, left: "18%", top: "20%", size: 16, delay: 0.8, duration: 9.1, x: -14 },
  { id: 3, left: "31%", top: "12%", size: 18, delay: 1.2, duration: 8.7, x: 16 },
  { id: 4, left: "82%", top: "14%", size: 18, delay: 0.4, duration: 7.8, x: 14 },
  { id: 5, left: "72%", top: "28%", size: 22, delay: 1.5, duration: 8.8, x: -18 },
  { id: 6, left: "9%", top: "44%", size: 17, delay: 0.7, duration: 9.5, x: 20 },
  { id: 7, left: "90%", top: "48%", size: 24, delay: 1.9, duration: 8.1, x: -16 },
  { id: 8, left: "24%", top: "63%", size: 15, delay: 2.2, duration: 10.2, x: 14 },
  { id: 9, left: "58%", top: "64%", size: 20, delay: 0.9, duration: 8.6, x: -10 },
  { id: 10, left: "76%", top: "79%", size: 19, delay: 0.3, duration: 9.1, x: -20 },
  { id: 11, left: "14%", top: "82%", size: 16, delay: 1.2, duration: 9.8, x: 12 },
  { id: 12, left: "46%", top: "18%", size: 14, delay: 1.7, duration: 8.3, x: 10 },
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
      className="pointer-events-none absolute z-[1] text-rose-200/55 drop-shadow-[0_0_18px_rgba(251,113,133,0.75)]"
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
      className="pointer-events-none absolute z-[1]"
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

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#120d11] text-rose-50">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Inter', sans-serif; background: #120d11; }
        h1, h2, h3, .font-serif { font-family: 'Cormorant Garamond', serif; }

        .bg-romance {
          background:
            radial-gradient(circle at 20% 20%, rgba(255, 183, 197, 0.16), transparent 28%),
            radial-gradient(circle at 80% 18%, rgba(244, 114, 182, 0.14), transparent 25%),
            radial-gradient(circle at 50% 75%, rgba(251, 113, 133, 0.12), transparent 35%),
            linear-gradient(180deg, #120d11 0%, #191118 45%, #0f0a0e 100%);
        }

        .glass {
          background: linear-gradient(180deg, rgba(255,255,255,0.11), rgba(255,255,255,0.05));
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 20px 60px rgba(0,0,0,0.35);
          backdrop-filter: blur(18px);
        }

        .glow-orb, .glow-orb-2, .glow-orb-3 {
          position: absolute;
          border-radius: 9999px;
          filter: blur(70px);
          opacity: 0.45;
          pointer-events: none;
        }

        .glow-orb {
          width: 18rem;
          height: 18rem;
          background: rgba(251, 113, 133, 0.22);
          top: 5rem;
          left: -3rem;
          animation: driftOne 10s ease-in-out infinite;
        }

        .glow-orb-2 {
          width: 22rem;
          height: 22rem;
          background: rgba(244, 114, 182, 0.18);
          top: 16rem;
          right: -5rem;
          animation: driftTwo 13s ease-in-out infinite;
        }

        .glow-orb-3 {
          width: 16rem;
          height: 16rem;
          background: rgba(255, 228, 230, 0.09);
          bottom: 8rem;
          left: 40%;
          animation: pulseSlow 8s ease-in-out infinite;
        }

        .spark {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: rgba(255,255,255,.8);
          box-shadow: 0 0 20px rgba(255,255,255,.45);
          animation: twinkle 4s ease-in-out infinite;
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
      `}</style>

      <div className="relative bg-romance">
        <div className="glow-orb" />
        <div className="glow-orb-2" />
        <div className="glow-orb-3" />

        <div className="spark" style={{ top: "12%", left: "18%", animationDelay: "0s" }} />
        <div className="spark" style={{ top: "22%", left: "76%", animationDelay: "1s" }} />
        <div className="spark" style={{ top: "48%", left: "12%", animationDelay: "1.8s" }} />
        <div className="spark" style={{ top: "62%", left: "83%", animationDelay: ".8s" }} />
        <div className="spark" style={{ top: "78%", left: "31%", animationDelay: "2.2s" }} />
        <div className="spark" style={{ top: "86%", left: "68%", animationDelay: "1.4s" }} />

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

        <Navbar />

        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 pt-28"
        >
          {children}
        </motion.div>
      </div>
    </main>
  );
}