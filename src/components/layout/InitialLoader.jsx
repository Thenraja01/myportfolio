"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

const STATUS_STEPS = [
  { at: 0, text: "INITIALIZING PORTFOLIO" },
  { at: 40, text: "WAKING SAKURA AI" },
  { at: 85, text: "READY" },
];

export default function InitialLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [status, setStatus] = useState(STATUS_STEPS[0].text);

  useEffect(() => {
    if (prefersReducedMotion) {
      const t = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 150);
      return () => clearTimeout(t);
    }

    const duration = 920;
    const start = performance.now();
    let rafId = 0;
    let doneTimer = null;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out-cubic progress curve
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      for (let i = STATUS_STEPS.length - 1; i >= 0; i--) {
        if (pct >= STATUS_STEPS[i].at) {
          setStatus(STATUS_STEPS[i].text);
          break;
        }
      }

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="initial-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 0px)",
          }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  clipPath: "inset(0% 0% 100% 0% round 0px 0px 48px 48px)",
                  opacity: 0.96,
                  transition: {
                    duration: 0.68,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 pointer-events-none select-none"
        >
          {/* Ambient glow orbs matching Sakura & Portfolio palette */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.85, opacity: 0.45 }}
            animate={{ scale: [0.85, 1.08, 0.95], opacity: [0.45, 0.7, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -left-24 h-[380px] w-[380px] rounded-full bg-indigo-400/25 dark:bg-indigo-600/25 blur-[110px]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scale: 1, opacity: 0.4 }}
            animate={{ scale: [1, 0.88, 1.06], opacity: [0.4, 0.65, 0.5] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-28 -right-20 h-[400px] w-[400px] rounded-full bg-cyan-400/25 dark:bg-cyan-500/20 blur-[115px]"
          />

          {/* Center Emblem */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { y: -28, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-5 px-6"
          >
            {/* Glowing Icon Ring */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-200/80 dark:border-indigo-500/30 bg-white/90 dark:bg-slate-900/80 shadow-xl shadow-indigo-500/15 dark:shadow-indigo-950/60 backdrop-blur-xl">
              <motion.span
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 rounded-[18px] bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 opacity-35 blur-md"
              />
              <Sparkles className="relative z-10 h-7 w-7 text-indigo-600 dark:text-cyan-300" />
            </div>

            {/* Wordmark */}
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                THEN
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                  RAJA
                </span>
                .
              </div>
              <p className="mt-1 text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400">
                Sakura AI · Portfolio
              </p>
            </div>

            {/* Hairline Progress Bar */}
            <div className="w-56 sm:w-64 space-y-2.5 pt-1">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-800/90">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {status}
                </span>
                <span className="tabular-nums text-indigo-600 dark:text-cyan-300">
                  {progress}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
