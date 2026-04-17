"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import TransitionLink from "./TransitionLink";

const navItems = [
  { label: "Home", href: "/", text: "Going home..." },
  { label: "Monthsary", href: "/monthsary", text: "Opening our monthsary..." },
  { label: "Gallery", href: "/gallery", text: "Opening our gallery..." },
  { label: "Promises", href: "/promises", text: "Opening my promises..." },
  { label: "Anniversary", href: "/anniversary", text: "Opening our anniversaries..." },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[200] flex justify-center px-4 pt-4 sm:px-6">
      <motion.nav
        initial={false}
        animate={{
          width: scrolled ? "min(920px, 92vw)" : "min(1200px, 96vw)",
          borderRadius: scrolled ? 9999 : 28,
          paddingLeft: scrolled ? 18 : 24,
          paddingRight: scrolled ? 18 : 24,
          paddingTop: scrolled ? 12 : 16,
          paddingBottom: scrolled ? 12 : 16,
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="flex items-center justify-between gap-4 border border-white/10 bg-[#120d11]/65 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
      >
        <TransitionLink
          href="/"
          text="Going home..."
          className="shrink-0 font-serif text-xl text-white sm:text-2xl"
        >
          Ken <span className="text-rose-300">&</span> Riza
        </TransitionLink>

        <div className="flex flex-wrap items-center justify-end gap-2">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <div key={item.href} className="relative">
                {active && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-full bg-rose-300/20 ring-1 ring-rose-200/40 shadow-[0_0_22px_rgba(251,113,133,0.58),0_0_48px_rgba(244,114,182,0.3)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                <TransitionLink
                  href={item.href}
                  text={item.text}
                  className={`relative z-10 block rounded-full px-4 py-2 text-sm transition ${
                    active
                      ? "text-white"
                      : "text-rose-100/80 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  {item.label}
                </TransitionLink>
              </div>
            );
          })}
        </div>
      </motion.nav>
    </div>
  );
}