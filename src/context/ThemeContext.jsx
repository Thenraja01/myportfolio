"use client";
import { createContext, useState, useContext, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";

export const ThemeContext = createContext({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
  isDark: true,
});

function spawnThemeWave(x, y, radius, targetTheme) {
  if (typeof document === "undefined") return;
  const wave = document.createElement("div");
  wave.setAttribute("aria-hidden", "true");
  wave.className = `theme-transition-wave ${
    targetTheme === "light" ? "theme-transition-wave--light" : "theme-transition-wave--dark"
  }`;
  wave.style.setProperty("--wave-x", `${x}px`);
  wave.style.setProperty("--wave-y", `${y}px`);
  wave.style.setProperty("--wave-size", `${radius * 2}px`);
  document.body.appendChild(wave);
  wave.addEventListener("animationend", () => wave.remove(), { once: true });
  setTimeout(() => wave.remove(), 900);
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("dark");
  const [mounted, setMounted] = useState(false);
  const transitioningRef = useRef(false);

  const applyThemeClass = useCallback((nextTheme) => {
    const root = document.documentElement;
    if (nextTheme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Ignore storage errors (private mode, quota)
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    let initial = "dark";
    try {
      const savedTheme = localStorage.getItem("portfolio-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        initial = savedTheme;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
        initial = "light";
      }
    } catch {
      initial = document.documentElement.classList.contains("light") ? "light" : "dark";
    }
    setThemeState(initial);
    applyThemeClass(initial);
  }, [applyThemeClass]);

  useEffect(() => {
    if (!mounted) return;
    applyThemeClass(theme);
  }, [theme, mounted, applyThemeClass]);

  const setThemeWithTransition = useCallback(
    (nextThemeOrUpdater, event) => {
      const nextTheme =
        typeof nextThemeOrUpdater === "function"
          ? nextThemeOrUpdater(theme)
          : nextThemeOrUpdater;

      if (nextTheme === theme) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      const canViewTransition =
        typeof document !== "undefined" &&
        typeof document.startViewTransition === "function" &&
        !prefersReduced &&
        !transitioningRef.current;

      if (!canViewTransition) {
        setThemeState(nextTheme);
        applyThemeClass(nextTheme);
        return;
      }

      // Origin directly from the clicked toggle button (or event coordinates)
      let x = window.innerWidth / 2;
      let y = window.innerHeight / 2;
      if (event?.currentTarget instanceof Element) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (typeof event?.clientX === "number" && typeof event?.clientY === "number") {
        x = event.clientX;
        y = event.clientY;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const root = document.documentElement;
      root.style.setProperty("--theme-tx", `${x}px`);
      root.style.setProperty("--theme-ty", `${y}px`);
      root.style.setProperty("--theme-r", `${endRadius}px`);
      root.dataset.themeDirection = nextTheme === "light" ? "to-light" : "to-dark";
      root.classList.add("theme-transitioning");
      transitioningRef.current = true;

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setThemeState(nextTheme);
          applyThemeClass(nextTheme);
        });
      });

      transition.ready
        .then(() => {
          spawnThemeWave(x, y, endRadius, nextTheme);
        })
        .catch(() => {});

      transition.finished.finally(() => {
        root.classList.remove("theme-transitioning");
        delete root.dataset.themeDirection;
        transitioningRef.current = false;
      });
    },
    [theme, applyThemeClass]
  );

  const toggleTheme = useCallback(
    (event) => {
      setThemeWithTransition((prev) => (prev === "dark" ? "light" : "dark"), event);
    },
    [setThemeWithTransition]
  );

  const setTheme = useCallback(
    (nextTheme, event) => {
      setThemeWithTransition(nextTheme, event);
    },
    [setThemeWithTransition]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, isDark: theme === "dark" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  return useContext(ThemeContext);
};