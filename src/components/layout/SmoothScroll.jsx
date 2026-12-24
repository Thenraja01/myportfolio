"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }) {
  useEffect(() => {
    // 1. Initialize Lenis smooth scroll engine
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
      infinite: false,
    });

    // 2. Synchronize Lenis scroll ticks with GSAP ScrollTrigger
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // 3. Add Lenis RAF to GSAP Ticker for smooth 60fps/120fps render sync
    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // 4. Allow Sakura dual-mode shell to pause/resume Lenis cleanly
    const handleScrollLock = (e) => {
      if (e?.detail?.locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const handleScrollTo = (e) => {
      const target = e?.detail?.target ?? 0;
      const offset = e?.detail?.offset ?? 0;
      lenis.scrollTo(target, { offset, duration: e?.detail?.duration ?? 0.9 });
    };

    window.addEventListener("sakura:scroll-lock", handleScrollLock);
    window.addEventListener("sakura:scroll-to", handleScrollTo);

    return () => {
      window.removeEventListener("sakura:scroll-lock", handleScrollLock);
      window.removeEventListener("sakura:scroll-to", handleScrollTo);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
