"use client";
import { useState, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useTheme } from "@/context/ThemeContext";
import { useUser } from "@/context/UserContext";

export const navItems = [
  { label: "Home",       id: "hero" },
  { label: "Skills",     id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects",   id: "projects" },
  { label: "Education",  id: "education" },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navHeight = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false);
  const [mobileMenuOpen, setMobileOpen] = useState(false);
  const [activeSection, setActive]      = useState("hero");
  const pathname  = usePathname();
  const router    = useRouter();
  const isHome    = pathname === "/";
  const { isDark, toggleTheme } = useTheme();
  const { personalInfo } = useUser();

  /* ── scroll-state ── */
  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 30;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── active-section detection ── */
  useEffect(() => {
    if (!isHome) {
      setActive((prev) => (prev !== "" ? "" : prev));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const topId = visible[0].target.id;
          setActive((prev) => (prev !== topId ? topId : prev));
        }
      },
      {
        threshold: [0.05, 0.15, 0.3, 0.5],
        rootMargin: "-80px 0px -35% 0px",
      }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  /* ── click handler ── */
  const handleNavClick = useCallback(
    async (e, id) => {
      e.preventDefault();
      setMobileOpen(false);

      if (isHome) {
        scrollToSection(id);
      } else {
        await router.push("/");
        setTimeout(() => scrollToSection(id), 120);
      }
    },
    [isHome, router]
  );

  const socials = personalInfo;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 w-full border-b backdrop-blur-xl transition-all duration-300 ${
          isDark
            ? "bg-slate-950/90 border-slate-800/80 text-slate-100"
            : "bg-white/95 border-slate-200 text-slate-900"
        } ${scrolled ? (isDark ? "shadow-lg shadow-black/30" : "shadow-sm") : ""}`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className="text-xl sm:text-2xl font-bold tracking-tight shrink-0 whitespace-nowrap"
          >
            THEN
            <span className="text-indigo-600 dark:text-indigo-400">RAJA</span>.
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {navItems.map(({ label, id }) => {
              const isActive = isHome && activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => handleNavClick(e, id)}
                  className={`relative inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-slate-900 dark:text-slate-100"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLink"
                      className={`absolute inset-0 rounded-md ${
                        isDark ? "bg-slate-800/80" : "bg-slate-100"
                      }`}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Desktop Social Icons */}
            <SocialLinks socials={socials} variant="nav" className="hidden lg:flex" />

            {/* Theme Toggle with Morphing Sun/Moon Transform */}
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9, rotate: isDark ? 20 : -20 }}
              aria-label="Toggle Theme"
              title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
              className={`relative overflow-hidden inline-flex min-h-[44px] min-w-[44px] md:min-h-9 md:min-w-9 items-center justify-center p-2 rounded-full border transition-colors cursor-pointer ${
                isDark
                  ? "border-slate-800/90 bg-slate-900/70 text-amber-300 hover:border-amber-400/40 hover:bg-slate-800/90 hover:shadow-[0_0_16px_rgba(251,191,36,0.22)]"
                  : "border-slate-200 bg-slate-100/80 text-indigo-600 hover:border-indigo-300 hover:bg-white hover:shadow-[0_0_16px_rgba(99,102,241,0.18)]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    className="flex items-center justify-center"
                  >
                    <Sun className="h-[18px] w-[18px] text-amber-400" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    className="flex items-center justify-center"
                  >
                    <Moon className="h-[18px] w-[18px] text-indigo-600" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Primary CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="hidden sm:inline-flex items-center rounded-full bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-400"
            >
              Contact
            </a>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-2 rounded-md text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={`md:hidden fixed inset-x-0 z-40 border-b px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain transition-[top] duration-300 shadow-lg backdrop-blur-xl ${
              scrolled
                ? "top-16 max-h-[calc(100dvh-4rem)]"
                : "top-20 max-h-[calc(100dvh-5rem)]"
            } ${
              isDark
                ? "bg-slate-950/95 border-slate-800/80 text-slate-100"
                : "bg-white/95 border-slate-200 text-slate-900"
            }`}
          >
            <div className="mx-auto max-w-7xl flex flex-col gap-1">
              {navItems.map(({ label, id }) => {
                const isActive = isHome && activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => handleNavClick(e, id)}
                    className={`min-h-[44px] flex items-center rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-slate-100 text-slate-900 dark:bg-slate-800/80 dark:text-slate-100"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    {label}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="mt-2 min-h-[44px] inline-flex sm:hidden items-center justify-center rounded-full bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-400"
              >
                Contact
              </a>

              {/* Mobile Socials */}
              <SocialLinks
                socials={socials}
                variant="nav"
                className="justify-center gap-3 mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-800/80"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
