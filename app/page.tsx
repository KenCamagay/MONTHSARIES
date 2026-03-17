"use client";
import { useEffect, useState, useRef } from "react";

export default function MonthsaryLoveLetterPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [showEnding, setShowEnding] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const revealRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 2600);

    const handleMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);



  
  const openEnding = () => {
    document.body.style.overflow = "hidden";
    setShowEnding(true);
  };

  const closeEnding = () => {
    document.body.style.overflow = "";
    setShowEnding(false);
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
    {
      threshold: 0.18,
    }
  );

  elements.forEach((el) => revealRef.current?.observe(el));

  return () => {
    revealRef.current?.disconnect();
  };
}, []);
  const letterParagraphs = [
    "I'm trying to be someone worth keeping, someone you will never regret loving. I'm trying to be better, trying to grow, trying to be free so we can go to all the places you dream of. I'm saving every bit of money I can, just so I can give you the things you deserve.",
    "I've learned to stay strong even when we're angry and hurt each other with words. I've tried to understand everything, even when things are difficult. Kahit murahin mo pa ako minsan, kahit ano pang sabihin mo kapag galit ka, ikaw pa rin ang taong gusto kong makasama habang buhay.",
    "I didn't do all of this because I owe you something, or because I had no one else. I did it because I love you. I saw how worth it you are. I saw a future with you—our future. A future filled with the dreams we talked about, the places we want to go, and the life we want to build together.",
    "Baby, I love you so much. This isn't puppy love, and it's not childish love. It's not the kind of love you only see in movies. This is the kind of love that chooses the same person every day, no matter what happens.",
    "Every friend who knows you knows you as my wife—not just my girlfriend, not just my jowa, not just my bebe. To them, you're the woman I want to spend my life with. Even in my family, I talk about you all the time. I tell my mom about you almost every day.",
    "Loving you changed me in ways I never expected. You made me want to grow, to become a better man, not just for you but for the life we want to build together. Because of you, I learned patience, strength, and the courage to keep trying even when things are hard.",
    "It's not just the big dreams I love about us. It's the small moments too—the conversations, the laughs, the simple times when it's just you and me. Those moments make me realize that happiness for me isn't a place or a thing. It's being with you.",
    "This may not be the perfect love letter you were hoping for, but the truth is, I can't fully express how much I love you. Words, letters, poems, stories—none of them are enough to contain what I feel for you.",
    "I love you so much, mi amor.",
    "May this love last—a love that never wavers. A love that has seen many fights yet still stands strong. The kind of love you only find once in a lifetime.",
    "Everything is better with you, everything has been better since you, my love.",
  ];

 const promises = [
  {
    title: "To keep choosing you, every day.",
    desc: "Not only when life feels soft and easy, but also in the hard days, the quiet days, and the uncertain ones. My love will keep returning to you."
  },
  {
    title: "To grow into the man you deserve.",
    desc: "I want to keep becoming better for us—more patient, more understanding, more steady, and more capable of building the life we always talk about."
  },
  {
    title: "To protect our peace and our future.",
    desc: "I want our love to feel safe. A place where we can heal, dream, rest, and face everything together without losing the tenderness between us."
  },
  {
    title: "To turn our dreams into real places, real days, real memories.",
    desc: "The trips we imagine, the plans we whisper, the future we keep picturing—I want to make them real with you, little by little, step by step."
  },
];

  return (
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
              Loading love
            </p>
            <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">
              A little surprise for my wife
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
              I love you
            </h2>
            <p className="ending-copy mx-auto mt-6 max-w-2xl text-base leading-8 text-rose-50/78 sm:text-lg">
              Not just in the easy days. Not just in the sweet moments. But in
              every version of life, in every season, in every future I can dream
              of — I love you.
            </p>
            <p className="ending-signoff mt-10 font-serif text-3xl text-rose-100 sm:text-4xl">
              Forever, my wife.
            </p>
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

          .loading-screen {
            animation: loadingFadeOut 0.9s ease 1.7s forwards;
          }

          .loading-shell {
            animation: loadingLift 1.2s ease forwards;
          }

          .loader-heart {
            animation: heartBeat 1.8s ease-in-out infinite;
            box-shadow: 0 0 50px rgba(251, 113, 133, 0.2);
          }

          .loading-bar {
            animation: loadingBar 2.2s ease-in-out infinite;
          }

          .ending-scene {
            animation: endingBackdropIn 1s ease forwards;
          }

          .ending-content {
            animation: endingContentFloat 7s ease-in-out infinite;
          }

          .ending-title {
            animation: endingTitleIn 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards, endingGlow 4s ease-in-out 1.4s infinite;
            opacity: 0;
            transform: translateY(18px) scale(0.96);
            text-shadow: 0 0 30px rgba(255, 220, 230, 0.18);
          }

          .ending-copy {
            opacity: 0;
            transform: translateY(16px);
            animation: endingTextIn 1s ease 0.55s forwards;
          }

          .ending-signoff {
            opacity: 0;
            transform: translateY(16px);
            animation: endingTextIn 1s ease 0.9s forwards;
          }

          .ending-orb {
            position: absolute;
            border-radius: 9999px;
            filter: blur(90px);
            opacity: 0.3;
            animation: floatEnding 10s ease-in-out infinite;
          }

          .ending-orb-1 {
            width: 24rem;
            height: 24rem;
            background: rgba(251, 113, 133, 0.22);
            left: 8%;
            top: 16%;
          }

          .ending-orb-2 {
            width: 28rem;
            height: 28rem;
            background: rgba(244, 114, 182, 0.18);
            right: 8%;
            top: 10%;
            animation-delay: 1.5s;
          }

          .ending-orb-3 {
            width: 22rem;
            height: 22rem;
            background: rgba(255, 228, 230, 0.12);
            left: 50%;
            bottom: 4%;
            transform: translateX(-50%);
            animation-delay: .5s;
          }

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

          .hero-reveal {
            animation: heroReveal 1.4s cubic-bezier(0.22, 1, 0.36, 1);
            transform-origin: center top;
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

          .glass {
            background: linear-gradient(180deg, rgba(255,255,255,0.11), rgba(255,255,255,0.05));
            border: 1px solid rgba(255,255,255,0.12);
            box-shadow: 0 20px 60px rgba(0,0,0,0.35);
            backdrop-filter: blur(18px);
          }

          .letter-card {
            position: relative;
            overflow: hidden;
          }

          .letter-card::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, rgba(255,255,255,0.08), transparent 40%, rgba(251,113,133,0.08));
            pointer-events: none;
          }

          .fade-up {
            opacity: 0;
            transform: translateY(28px);
            animation: fadeUp 1s ease forwards;
          }

          .fade-up-delay-1 { animation-delay: .15s; }
          .fade-up-delay-2 { animation-delay: .3s; }
          .fade-up-delay-3 { animation-delay: .45s; }
          .fade-up-delay-4 { animation-delay: .6s; }

          .line {
            position: relative;
          }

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

          .heart {
            animation: heartBeat 2.6s ease-in-out infinite;
            transform-origin: center;
          }

          .shimmer {
            background: linear-gradient(120deg, rgba(255,255,255,0.75), rgba(255,255,255,0.18), rgba(255,255,255,0.75));
            background-size: 200% auto;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: shimmer 5s linear infinite;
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
            0% {
              opacity: 0;
              transform: scale(1.03) translateY(18px);
              filter: blur(14px);
            }
            100% {
              opacity: 1;
              transform: scale(1) translateY(0);
              filter: blur(0);
            }
          }

          @keyframes fadeUp {
            to { opacity: 1; transform: translateY(0); }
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
              transition:
                opacity 0.9s ease,
                transform 0.9s ease,
                filter 0.9s ease;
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
            <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative z-10 reveal">
                <p className="fade-up text-sm uppercase tracking-[0.35em] text-rose-200/80">
                  35th Monthsary
                </p>

                <h1 className="fade-up fade-up-delay-1 mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-8xl">
                  A love that <span className="shimmer">keeps choosing</span> the same person.
                </h1>

                <p className="fade-up fade-up-delay-2 mt-6 max-w-2xl text-base leading-8 text-rose-50/80 sm:text-lg">
                  For the woman I call my wife, my safe place, my future, and the home my heart keeps returning to.
                </p>

                <div className="fade-up fade-up-delay-3 mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href="#letter"
                    className="rounded-full border border-rose-200/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                  >
                    Read the letter
                  </a>
                  <a
                    href="#promise"
                    className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-rose-100/85 transition duration-300 hover:border-rose-200/30 hover:text-white"
                  >
                    What my heart promises
                  </a>
                </div>
              </div>

              <div className="fade-up fade-up-delay-4 relative z-10 reveal">
                <div className="glass relative rounded-[2rem] p-6 sm:p-8 lg:p-10">
                  <div className="mb-8 flex items-center justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-rose-200/60">
                        For my wife
                      </p>
                      <h2 className="mt-2 text-3xl text-white sm:text-4xl">
                        From the love of your life
                      </h2>
                    </div>
                    <div className="heart text-3xl text-rose-300">♥</div>
                  </div>

                  <div className="space-y-4 text-sm leading-7 text-rose-50/78 sm:text-[15px]">
                    <p>
                      This page was made to hold a love that words can barely contain—soft, steady, and certain.
                    </p>
                    <p>
                      Not loud. Not showy. Just true. The kind of love that stays, grows, forgives, and dreams.
                    </p>
                  </div>

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {["Steady love", "Quiet devotion", "Endless choosing", "Our future"].map((item) => (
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

          <section id="letter" className="relative mx-auto max-w-5xl px-6 pb-10 sm:px-8 lg:px-12">
            <div className="letter-card glass reveal rounded-[2.2rem] p-7 sm:p-10 lg:p-14">
              <div className="mx-auto max-w-3xl">
                <p className="text-center text-sm uppercase tracking-[0.35em] text-rose-200/65">
                  To my wife
                </p>
                <h2 className="mt-4 text-center text-4xl text-white sm:text-5xl lg:text-6xl">
                  A letter for our 35th monthsary
                </h2>

                <div className="mt-10 space-y-7 text-[15px] leading-8 text-rose-50/84 sm:text-[17px] sm:leading-9">
                  {letterParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-12 border-t border-white/10 pt-8 text-right">
                  <p className="text-base text-rose-100/75">Always and only yours,</p>
                  <p className="mt-2 font-serif text-3xl text-white">
                    From the love of your life
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="promise" className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
            <div className="mb-12 text-center reveal">
              <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
                My promise
              </p>
              <h2 className="mt-4 text-4xl text-white sm:text-5xl">
                What stays in my heart
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {promises.map((promise, index) => (
                <div
                  key={promise.title}
                  className="glass reveal rounded-[1.8rem] p-6 transition duration-500 hover:-translate-y-1"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-lg text-rose-200">
                      0{index + 1}
                    </div>
                    <div className="line text-xl text-white sm:text-2xl">{promise.title}</div>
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
                35 months later
              </p>
              <h2 className="mt-4 text-4xl text-white sm:text-5xl">
                And I still choose you.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-rose-50/78 sm:text-base">
                Through every beautiful day, every misunderstanding, every dream, and every prayer for the future—my love remains certain: life is better with you.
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
  );
}