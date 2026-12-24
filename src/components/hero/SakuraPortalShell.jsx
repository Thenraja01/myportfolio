"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  LayoutGroup,
} from "framer-motion";
import SakuraHero from "@/components/hero/SakuraHero";
import ModeSwitchBar from "@/components/chat/ModeSwitchBar";

const DOUBLE_GESTURE_WINDOW_MS = 1800;
const GESTURE_COOLDOWN_MS = 320; // prevents one trackpad flick from counting twice

export default function SakuraPortalShell({ children }) {
  const prefersReducedMotion = useReducedMotion();

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [toast, setToast] = useState(null); // { type: "ai" | "portfolio" | "hint", text?: string }
  const [returnPulse, setReturnPulse] = useState(false);

  const isChatOpenRef = useRef(false);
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

  const openSakura = useCallback(() => {
    resetUpCounter();
    downWheelAccumRef.current = 0;
    isChatOpenRef.current = true;
    setIsChatOpen(true);
    document.body.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("sakura:scroll-lock", { detail: { locked: true } })
    );
    showToast({ type: "ai" }, 2200);
    triggerPulse();
    window.dispatchEvent(new Event("sakura:focus"));
  }, [resetUpCounter, showToast, triggerPulse]);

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

  // Register one upward scroll or ArrowUp gesture at the top of the portfolio
  const registerTopUpGesture = useCallback(() => {
    const now = Date.now();
    if (now - lastUpGestureAtRef.current < GESTURE_COOLDOWN_MS) return;
    lastUpGestureAtRef.current = now;

    upCountRef.current += 1;

    if (upResetTimerRef.current) clearTimeout(upResetTimerRef.current);

    if (upCountRef.current >= 2) {
      openSakura();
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
          if (downWheelAccumRef.current > 110) {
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
      document.body.style.overflow = "";
      window.dispatchEvent(
        new CustomEvent("sakura:scroll-lock", { detail: { locked: false } })
      );
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
      if (upResetTimerRef.current) clearTimeout(upResetTimerRef.current);
    };
  }, [closeSakura, registerTopUpGesture, resetUpCounter]);

  return (
    <LayoutGroup id="sakura-portal">
      {/* Default Active View: Normal Portfolio (lands straight on Hero section at top) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : isChatOpen
            ? { scale: 0.94, opacity: 0.3, filter: "blur(6px)" }
            : { scale: 1, opacity: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "center top" }}
        className="relative z-10"
      >
        {children}
      </motion.div>

      {/* Sakura AI Mode Full-Screen Overlay (opens on 2x scroll-up / 2x ArrowUp at top, or click "Ask Sakura") */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.section
            key="sakura-overlay"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -36, scale: 0.97 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -28, scale: 0.97 }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Sakura AI Assistant"
            className="fixed inset-x-0 top-0 h-dvh z-40 overflow-hidden overscroll-contain"
          >
            <SakuraHero
              isHeroActive={isChatOpen}
              isLocked={true}
              returnPulse={returnPulse}
              messages={messages}
              setMessages={setMessages}
              onScrollToPortfolio={() => closeSakura()}
            />
          </motion.section>
        )}
      </AnimatePresence>

      {/* Morphing "Ask Sakura ↑" Pill (Portfolio Mode) + Mode / Hint Toast */}
      <ModeSwitchBar
        mode={isChatOpen ? "ai" : "portfolio"}
        toast={toast}
        onBackToSakura={openSakura}
      />
    </LayoutGroup>
  );
}
