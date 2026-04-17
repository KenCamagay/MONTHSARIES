"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";

type TransitionContextType = {
  startTransition: (href: string, text?: string) => void;
};

const TransitionContext = createContext<TransitionContextType | null>(null);

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error("usePageTransition must be used inside TransitionProvider");
  }
  return ctx;
}

export default function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [overlay, setOverlay] = useState<{
    visible: boolean;
    text: string;
  }>({
    visible: false,
    text: "Loading love...",
  });

  const startTransition = useCallback((href: string, text = "Loading love...") => {
    setOverlay({
      visible: true,
      text,
    });

    window.setTimeout(() => {
      window.location.href = href;
    }, 1100);
  }, []);

  const value = useMemo(
    () => ({
      startTransition,
    }),
    [startTransition]
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {overlay.visible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#120d11]"
          >
            <div className="text-center px-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-rose-200/20 bg-white/5 text-3xl text-rose-200"
              >
                ♥
              </motion.div>

              <motion.p
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.45 }}
                className="text-sm uppercase tracking-[0.45em] text-rose-200/70"
              >
                Please wait
              </motion.p>

              <motion.h2
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.45 }}
                className="mt-4 font-serif text-4xl text-white sm:text-5xl"
              >
                {overlay.text}
              </motion.h2>

              <div className="mx-auto mt-8 h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ x: "-120%" }}
                  animate={{ x: "240%" }}
                  transition={{
                    duration: 1.1,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                  className="h-full w-1/2 rounded-full bg-gradient-to-r from-rose-200 via-rose-300 to-rose-200"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}