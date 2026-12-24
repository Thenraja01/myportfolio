"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Sparkles, LayoutGrid } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ModeSwitchBar({ mode = "portfolio", toast = null, onBackToSakura }) {
  const { isDark } = useTheme();

  return (
    <>
      {/* Mode Switch / Double-Scroll Hint Toast Pill */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={`${toast.type}-${toast.text || ""}`}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            role="status"
            aria-live="polite"
            className={`fixed ${
              mode === "portfolio" ? "bottom-20 md:bottom-6" : "bottom-5 sm:bottom-6"
            } inset-x-4 mx-auto w-fit max-w-[calc(100vw-2rem)] z-50 inline-flex items-center justify-center gap-2 rounded-2xl sm:rounded-full border px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-mono font-semibold tracking-normal sm:tracking-wide text-center leading-snug backdrop-blur-xl shadow-2xl pointer-events-none sm:whitespace-nowrap ${
              isDark
                ? "bg-slate-900/95 border-slate-700/80 text-slate-100 shadow-black/50"
                : "bg-white/95 border-slate-200 text-slate-900 shadow-slate-900/15"
            }`}
          >
            {toast.type === "portfolio" ? (
              <>
                <LayoutGrid className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span>Switched to Portfolio Mode</span>
              </>
            ) : toast.type === "hint" ? (
              <>
                <ArrowUp className="h-3.5 w-3.5 text-blue-500 dark:text-cyan-400 shrink-0 animate-bounce" />
                <span>{toast.text}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-blue-500 dark:text-cyan-400 shrink-0" />
                <span>Sakura AI Opened · Scroll ↓ to exit</span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Morphing "Ask Sakura ↑" Pill (shares layoutId with Sakura prompt bar) */}
      {mode === "portfolio" && (
        <motion.button
          type="button"
          layoutId="sakura-prompt-morph"
          onClick={onBackToSakura}
          transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.85 }}
          aria-label="Open Sakura AI chat"
          title="Or scroll up / press ↑ twice at top"
          className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2 sm:gap-2.5 rounded-full border pl-3.5 pr-1.5 py-1.5 sm:pl-4 sm:pr-2 sm:py-2 text-xs font-semibold backdrop-blur-xl shadow-2xl transition-colors cursor-pointer ${
            isDark
              ? "bg-slate-900/90 border-slate-700/80 text-slate-100 shadow-cyan-950/60 hover:border-cyan-400/70"
              : "bg-white/95 border-white text-slate-800 shadow-blue-900/15 hover:border-blue-300"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 text-blue-500 dark:text-cyan-400 shrink-0" />
          <span className="whitespace-nowrap">Ask Sakura</span>
          <span className="h-7 w-7 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-sm shadow-blue-500/30">
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
        </motion.button>
      )}
    </>
  );
}
