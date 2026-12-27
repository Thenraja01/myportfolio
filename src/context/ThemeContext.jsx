"use client";
import { createContext, useState, useContext, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";

export const ThemeContext = createContext({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
  isDark: true,
});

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
    (nextThemeOrUpdater) => {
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

      const root = document.documentElement;
      root.dataset.themeDirection = nextTheme === "light" ? "to-light" : "to-dark";
      root.classList.add("theme-transitioning");
      transitioningRef.current = true;

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setThemeState(nextTheme);
          applyThemeClass(nextTheme);
        });
      });

      transition.finished.finally(() => {
        root.classList.remove("theme-transitioning");
        delete root.dataset.themeDirection;
        transitioningRef.current = false;
      });
    },
    [theme, applyThemeClass]
  );

  const toggleTheme = useCallback(() => {
    setThemeWithTransition((prev) => (prev === "dark" ? "light" : "dark"));
  }, [setThemeWithTransition]);

  const setTheme = useCallback(
    (nextTheme) => {
      setThemeWithTransition(nextTheme);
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