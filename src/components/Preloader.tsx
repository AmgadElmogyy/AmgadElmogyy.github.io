"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Caveat } from "next/font/google";

const caveat = Caveat({ subsets: ["latin"], weight: "700" });

// Shared text style for both "Amgad Elmogy" and "Æ"
const textStyle = {
  background: "linear-gradient(120deg, var(--foreground) 0%, var(--primary) 100%)",
  WebkitBackgroundClip: "text" as const,
  WebkitTextFillColor: "transparent" as const,
  backgroundClip: "text" as const,
};

export default function Preloader() {
  const [phase, setPhase] = useState<"writing" | "hold" | "erasing" | "ae" | "done">("writing");

  useEffect(() => {
    // 1. Writing forward: 0 → 1200ms
    // 2. Hold: 1200 → 1700ms
    // 3. Pen goes backward (erase): 1700 → 2700ms
    // 4. Æ stays: 2700 → 3400ms
    // 5. Exit: 3400ms+
    const t1 = setTimeout(() => setPhase("hold"),    1200);
    const t2 = setTimeout(() => setPhase("erasing"), 1700);
    const t3 = setTimeout(() => setPhase("ae"),      2700);
    const t4 = setTimeout(() => setPhase("done"),    3400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[9999] overflow-hidden flex flex-col items-center justify-center select-none"
          style={{ background: "var(--background)" }}
          exit={{ opacity: 0, scale: 1.08, filter: "blur(16px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* Subtle grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(var(--grid-color) 1px,transparent 1px)," +
                "linear-gradient(90deg,var(--grid-color) 1px,transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
          {/* Radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 60% 50% at 50% 50%, var(--card-border) 0%, transparent 100%)",
            }}
          />

          {/* === MAIN CONTENT === */}
          <div className="relative z-10 flex flex-col items-center">
            <AnimatePresence mode="wait">

              {/* PHASE: writing + hold + erasing — show "Amgad Elmogy" */}
              {(phase === "writing" || phase === "hold" || phase === "erasing") && (
                <motion.div
                  key="signature-block"
                  className="relative"
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                >
                  {/* Forward wipe — reveals text left to right */}
                  <motion.div
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={
                      phase === "writing" || phase === "hold"
                        ? { clipPath: "inset(0 0% 0 0)" }
                        : /* erasing: clip from LEFT — hides right-to-left */
                          { clipPath: "inset(0 100% 0 0)" }
                    }
                    transition={
                      phase === "writing"
                        ? { duration: 1.2, ease: "easeInOut" }
                        : phase === "erasing"
                        ? { duration: 0.9, ease: "easeInOut" }
                        : { duration: 0 }
                    }
                    style={{ willChange: "clip-path" }}
                  >
                    <div
                      className={caveat.className}
                      style={{
                        fontSize: "clamp(60px, 15vw, 160px)",
                        lineHeight: 1.1,
                        paddingRight: "20px",
                        ...textStyle,
                      }}
                    >
                      Amgad Elmogy
                    </div>
                  </motion.div>

                  {/* FORWARD pen dot — writing phase */}
                  {phase === "writing" && (
                    <motion.div
                      initial={{ left: "0%", opacity: 0 }}
                      animate={{ left: "100%", opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                      className="absolute top-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full"
                      style={{ background: "var(--primary)", boxShadow: "0 0 12px var(--primary)" }}
                    />
                  )}

                  {/* REVERSE pen dot — erasing phase (goes right to left) */}
                  {phase === "erasing" && (
                    <motion.div
                      initial={{ left: "100%", opacity: 0 }}
                      animate={{ left: "0%", opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 0.9, ease: "easeInOut" }}
                      className="absolute top-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full"
                      style={{ background: "var(--primary)", boxShadow: "0 0 12px var(--primary)" }}
                    />
                  )}
                </motion.div>
              )}

              {/* PHASE: Æ — after erase, just the logo remains */}
              {phase === "ae" && (
                <motion.div
                  key="ae-block"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    className={caveat.className}
                    style={{
                      fontSize: "clamp(80px, 18vw, 180px)",
                      lineHeight: 1,
                      display: "block",
                      ...textStyle,
                    }}
                  >
                    Æ
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Role subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: phase === "writing" ? 0 : 1, y: phase === "writing" ? 8 : 0 }}
              transition={{ duration: 0.5 }}
              className="mt-2 font-mono tracking-[0.38em] uppercase"
              style={{ fontSize: "11px", color: "var(--muted)" }}
            >
              Data Analyst · AI Enthusiast
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
