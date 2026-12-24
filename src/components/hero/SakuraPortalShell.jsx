"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import SakuraHero from "@/components/hero/SakuraHero";
import ModeSwitchBar from "@/components/chat/ModeSwitchBar";
import InitialLoader from "@/components/layout/InitialLoader";

const DOUBLE_GESTURE_WINDOW_MS = 1800;
const GESTURE_COOLDOWN_MS = 320; // prevents one trackpad flick from counting twice
const PORTAL_EASE = [0.22, 1, 0.36, 1];

export default function SakuraPortalShell({ children }) {
  const prefersReducedMotion = useReducedMotion();

  // Starting page IS the Sakura AI Chat screen
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [openOrigin, setOpenOrigin] = useState("initial"); // "initial" | "pill" | "top"
  const [loaderDone, setLoaderDone] = useState(false);
  const [messages, setMessages] = useState([]);
  const [toast, setToast] = useState(null); // { type: "ai" | "portfolio" | "hint", text?: string }
  const [returnPulse, setReturnPulse] = useState(false);

  const isChatOpenRef = useRef(true);
  const toastTimerRef = useRef(null);
  const pulseTimerRef = useRef(null);
  const upCountRef = useRef(0);
  const lastUpGestureAtRef = useRef(0);
  const upResetTimerRef = useRef(null);
  const downWheelAccumRef = useRef(0);
  const touchStartYRef = useRef(null);

  const showToast = useCallback((nextToast, duration = 2200) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(nextToast);
    toastTimerRef.current = setTimeout(() => setToast(null), duration);
  }, []);

  const triggerPulse = useCallback(() => {
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    setReturnPulse(true);
    pulseTimerRef.current = setTimeout(() => setReturnPulse(false), 1100);
  }, []);

  const resetUpCounter = useCallback(() => {
    upCountRef.current = 0;
    if (upResetTimerRef.current) clearTimeout(upResetTimerRef.current);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
    window.dispatchEvent(new Event("sakura:focus"));
  }, []);

  const openSakura = useCallback(
    (origin = "top") => {
      resetUpCounter();
      downWheelAccumRef.current = 0;
      setOpenOrigin(origin);
      isChatOpenRef.current = true;
      setIsChatOpen(true);
      document.body.style.overflow = "hidden";
      window.dispatchEvent(
        new CustomEvent("sakura:scroll-lock", { detail: { locked: true } })
      );
      window.dispatchEvent(
        new CustomEvent("sakura:mode", { detail: { mode: "ai", origin } })
      );
      showToast({ type: "ai" }, 2200);
      triggerPulse();
      window.dispatchEvent(new Event("sakura:focus"));
    },
    [resetUpCounter, showToast, triggerPulse]
  );

  const closeSakura = useCallback(
    (targetSelector = null) => {
      resetUpCounter();
      downWheelAccumRef.current = 0;
      isChatOpenRef.current = false;
      setIsChatOpen(false);
      document.body.style.overflow = "";
      window.dispatchEvent(
        new CustomEvent("sakura:scroll-lock", { detail: { locked: false } })
      );
      window.dispatchEvent(
        new CustomEvent("sakura:mode", { detail: { mode: "portfolio" } })
      );
      showToast({ type: "portfolio" }, 2000);

      if (targetSelector) {
        requestAnimationFrame(() => {
          const el = document.querySelector(targetSelector);
          if (el) {
            window.dispatchEvent(
              new CustomEvent("sakura:scroll-to", {
                detail: { target: el, offset: -80, duration: 0.75 },
              })
            );
          }
        });
      }
    },
    [resetUpCounter, showToast]
  );

  // Lock page scroll on initial load while Sakura AI is the starting screen
  useEffect(() => {
    document.body.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("sakura:scroll-lock", { detail: { locked: true } })
    );
    return () => {
      document.body.style.overflow = "";
      window.dispatchEvent(
        new CustomEvent("sakura:scroll-lock", { detail: { locked: false } })
      );
    };
  }, []);

  // Register one upward scroll or ArrowUp gesture at the top of the portfolio
  const registerTopUpGesture = useCallback(() => {
    const now = Date.now();
    if (now - lastUpGestureAtRef.current < GESTURE_COOLDOWN_MS) return;
    lastUpGestureAtRef.current = now;

    upCountRef.current += 1;

    if (upResetTimerRef.current) clearTimeout(upResetTimerRef.current);

    if (upCountRef.current >= 2) {
      openSakura("top");
    } else {
      showToast(
        { type: "hint", text: "Scroll up or press ↑ once more for Sakura AI" },
        DOUBLE_GESTURE_WINDOW_MS
      );
      upResetTimerRef.current = setTimeout(() => {
        upCountRef.current = 0;
      }, DOUBLE_GESTURE_WINDOW_MS);
    }
  }, [openSakura, showToast]);

  useEffect(() => {
    const handleWheel = (e) => {
      // Case A: Sakura AI Mode is open — deliberate scroll down exits back to Portfolio
      if (isChatOpenRef.current) {
        if (e.target instanceof Element && e.target.closest("[data-lenis-prevent]")) {
          return;
        }
        e.preventDefault();
        if (e.deltaY > 0) {
          downWheelAccumRef.current += e.deltaY;
          if (downWheelAccumRef.current > 100) {
            closeSakura();
          }
        } else {
          downWheelAccumRef.current = 0;
        }
        return;
      }

      // Case B: Portfolio Mode at the very top (y <= 4) — 2 upward scrolls open Sakura
      if (window.scrollY <= 4 && e.deltaY < -8) {
        registerTopUpGesture();
      } else if (e.deltaY > 8 && upCountRef.current > 0) {
        resetUpCounter();
      }
    };

    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      const isTypingField =
        tag === "input" || tag === "textarea" || e.target?.isContentEditable;

      if (isChatOpenRef.current) {
        if (e.key === "Escape") {
          closeSakura();
        } else if (!isTypingField && e.key === "ArrowDown") {
          closeSakura();
        }
        return;
      }

      if (isTypingField) return;

      if (e.key === "ArrowUp" && window.scrollY <= 4) {
        registerTopUpGesture();
      }
    };

    const handleTouchStart = (e) => {
      if (e.target instanceof Element && e.target.closest("[data-lenis-prevent]")) {
        touchStartYRef.current = null;
        return;
      }
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const delta = touchStartYRef.current - currentY; // > 0 = swipe up (scroll down)

      if (isChatOpenRef.current) {
        if (delta > 55) {
          touchStartYRef.current = null;
          closeSakura();
        } else if (delta > 0) {
          e.preventDefault();
        }
        return;
      }

      // Pull down at top of portfolio twice to open Sakura
      if (window.scrollY <= 4 && delta < -45) {
        touchStartYRef.current = null;
        registerTopUpGesture();
      }
    };

    // Clicking any Navbar link while Sakura is open closes Sakura & scrolls to that section
    const handleNavLinkClick = (e) => {
      if (!isChatOpenRef.current) return;
      const link =
        e.target instanceof Element ? e.target.closest('header a[href^="#"]') : null;
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href) return;
      e.preventDefault();
      closeSakura(href === "#hero" ? null : href);
      if (href === "#hero") {
        window.dispatchEvent(
          new CustomEvent("sakura:scroll-to", {
            detail: { target: 0, duration: 0.5 },
          })
        );
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("click", handleNavLinkClick, true);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("click", handleNavLinkClick, true);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
      if (upResetTimerRef.current) clearTimeout(upResetTimerRef.current);
    };
  }, [closeSakura, registerTopUpGesture, resetUpCounter]);

  // Origin-aware portal animation for opening/closing Sakura AI
  const getOverlayInitial = () => {
    if (prefersReducedMotion || openOrigin === "initial") {
      return { opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0px)" };
    }
    if (openOrigin === "pill") {
      return {
        opacity: 0.9,
        scale: 0.97,
        y: 12,
        clipPath: "circle(0% at calc(100% - 76px) calc(100% - 36px))",
      };
    }
    return {
      opacity: 0.95,
      y: -32,
      scale: 0.985,
      clipPath: "inset(0% 0% 100% 0% round 0px 0px 44px 44px)",
    };
  };

  const getOverlayAnimate = () => {
    if (prefersReducedMotion) {
      return { opacity: 1, y: 0, scale: 1 };
    }
    return {
      opacity: 1,
      y: 0,
      scale: 1,
      clipPath:
        openOrigin === "pill"
          ? "circle(155% at calc(100% - 76px) calc(100% - 36px))"
          : "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
    };
  };

  const getOverlayExit = () => {
    if (prefersReducedMotion) {
      return { opacity: 0, transition: { duration: 0.25 } };
    }
    return {
      opacity: 0.85,
      y: -36,
      scale: 0.96,
      clipPath: "inset(0% 0% 100% 0% round 0px 0px 48px 48px)",
      transition: { duration: 0.56, ease: PORTAL_EASE },
    };
  };

  return (
    <>
      {/* Sleek Initial Loading Screen revealing the Sakura AI start page */}
      <InitialLoader onComplete={handleLoaderComplete} />

      {/* Portfolio / Hero Stage (recedes smoothly in depth while Sakura AI is active) */}
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { scale: 0.93, opacity: 0.18, y: 36 }
        }
        animate={
          prefersReducedMotion
            ? { opacity: isChatOpen ? 0 : 1 }
            : isChatOpen
            ? { scale: 0.93, opacity: 0.18, y: 36 }
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: 0.62, ease: PORTAL_EASE }}
        style={{ transformOrigin: "center top", willChange: "transform, opacity" }}
        className={`relative z-10 ${isChatOpen ? "pointer-events-none select-none" : ""}`}
      >
        {children}
      </motion.div>

      {/* Ambient depth scrim during AI ↔ Hero transitions */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            key="sakura-depth-scrim"
            aria-hidden="true"
            initial={{ opacity: openOrigin === "initial" ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: PORTAL_EASE }}
            className="fixed inset-0 z-30 pointer-events-none bg-slate-950/30 dark:bg-black/45 backdrop-blur-[3px]"
          />
        )}
      </AnimatePresence>

      {/* Sakura AI Full-Screen Workspace (Starting screen + origin-aware portal morph) */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.section
            key="sakura-overlay"
            initial={getOverlayInitial()}
            animate={getOverlayAnimate()}
            exit={getOverlayExit()}
            transition={{
              duration: openOrigin === "pill" ? 0.64 : 0.56,
              ease: PORTAL_EASE,
            }}
            style={{ willChange: "clip-path, transform, opacity" }}
            aria-label="Sakura AI Assistant"
            className="fixed inset-x-0 top-0 h-dvh z-40 overflow-hidden overscroll-contain shadow-2xl"
          >
            <SakuraHero
              isHeroActive={isChatOpen}
              isEntered={loaderDone}
              isLocked={true}
              returnPulse={returnPulse}
              messages={messages}
              setMessages={setMessages}
              onScrollToPortfolio={() => closeSakura()}
            />
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating "Ask Sakura ↑" Pill (Portfolio Mode) + Mode / Hint Toast */}
      <ModeSwitchBar
        mode={isChatOpen ? "ai" : "portfolio"}
        toast={toast}
        onBackToSakura={() => openSakura("pill")}
      />
    </>
  );
}
