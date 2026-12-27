"use client";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Award, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { CertificationCard } from "./CertificationCard";

const CARDS_PER_PAGE = 3;
const AUTO_SCROLL_MS = 4500;

function CertificationSkeleton() {
  return (
    <div className="h-full rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 overflow-hidden animate-pulse">
      <div className="h-36 sm:h-40 w-full bg-slate-200/80 dark:bg-slate-800/80" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-5/6 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-2/3 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-full rounded-full bg-slate-200/70 dark:bg-slate-800/70" />
        <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between">
          <div className="h-4 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-7 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
}

export function CertificationGrid({
  certifications = [],
  loading = false,
  isPaused: externalPaused = false,
  filterKey = "all",
  onCardClick,
}) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef(null);
  const isUserScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  // Split credentials into pages of 3 cards
  const pages = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < certifications.length; i += CARDS_PER_PAGE) {
      chunks.push(certifications.slice(i, i + CARDS_PER_PAGE));
    }
    return chunks;
  }, [certifications]);

  const totalPages = pages.length;

  const goToPage = useCallback(
    (pageIndex, behavior = "smooth") => {
      if (totalPages === 0) return;
      const clamped = ((pageIndex % totalPages) + totalPages) % totalPages;
      setCurrentPage(clamped);

      const track = trackRef.current;
      if (track) {
        isUserScrollingRef.current = true;
        track.scrollTo({
          left: clamped * track.clientWidth,
          behavior,
        });
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => {
          isUserScrollingRef.current = false;
        }, 550);
      }
    },
    [totalPages]
  );

  // Reset to page 0 when filter changes
  useEffect(() => {
    setCurrentPage(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [filterKey, totalPages]);

  // Keep currentPage in sync when user manually swipes/scrolls horizontally
  const handleScroll = () => {
    if (isUserScrollingRef.current) return;
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    const bounded = Math.max(0, Math.min(totalPages - 1, idx));
    setCurrentPage((prev) => (prev !== bounded ? bounded : prev));
  };

  // Horizontal auto-scroll every AUTO_SCROLL_MS (pauses on hover, modal open, toggle, or reduced motion)
  useEffect(() => {
    if (
      totalPages <= 1 ||
      !autoPlay ||
      isHovered ||
      externalPaused ||
      prefersReducedMotion
    ) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentPage((prev) => {
        const next = (prev + 1) % totalPages;
        const track = trackRef.current;
        if (track) {
          isUserScrollingRef.current = true;
          track.scrollTo({
            left: next * track.clientWidth,
            behavior: "smooth",
          });
          if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
          scrollTimeoutRef.current = setTimeout(() => {
            isUserScrollingRef.current = false;
          }, 550);
        }
        return next;
      });
    }, AUTO_SCROLL_MS);

    return () => clearInterval(interval);
  }, [totalPages, autoPlay, isHovered, externalPaused, prefersReducedMotion]);

  // Keep scroll offset aligned on window resize
  useEffect(() => {
    const handleResize = () => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollTo({ left: currentPage * track.clientWidth, behavior: "auto" });
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [currentPage]);

  if (loading && certifications.length === 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {Array.from({ length: 3 }).map((_, idx) => (
          <CertificationSkeleton key={`cert-skeleton-${idx}`} />
        ))}
      </div>
    );
  }

  if (certifications.length === 0) {
    return (
      <div className="py-16 px-4 text-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-700/80 bg-white/50 dark:bg-slate-900/40">
        <Award className="mx-auto h-10 w-10 text-slate-400 dark:text-slate-500 mb-3" />
        <p className="text-sm font-mono font-semibold text-slate-700 dark:text-slate-300">
          No credentials found in this category yet.
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={() => setIsHovered(false)}
    >
      {/* Horizontal Paginated Track (3 product cards per page) */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {pages.map((pageCards, pageIdx) => (
          <div
            key={`cert-page-${pageIdx}`}
            className="w-full shrink-0 snap-center px-0.5 py-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
              {pageCards.map((cert, cardIdx) => {
                const globalIndex = pageIdx * CARDS_PER_PAGE + cardIdx;
                return (
                  <div key={cert.id || `${cert.title}-${globalIndex}`} className="h-full">
                    <CertificationCard
                      cert={cert}
                      onClick={() => onCardClick?.(globalIndex)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {/* Prev Arrow */}
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            aria-label="Previous certificates page"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border border-slate-200 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dot Indicators */}
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur-md">
            {pages.map((_, idx) => {
              const isActive = idx === currentPage;
              return (
                <button
                  key={`cert-dot-${idx}`}
                  type="button"
                  onClick={() => goToPage(idx)}
                  aria-label={`Go to page ${idx + 1}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-7 bg-indigo-600 dark:bg-indigo-400 shadow-sm shadow-indigo-500/40"
                      : "w-2 bg-slate-300 dark:bg-slate-700 hover:bg-indigo-400/60"
                  }`}
                />
              );
            })}
          </div>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            aria-label="Next certificates page"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border border-slate-200 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <ChevronRight size={18} />
          </button>

          {/* Page Counter + Auto-scroll Toggle */}
          <div className="inline-flex items-center gap-2 pl-1">
            <span className="text-[11px] font-mono font-bold tabular-nums text-slate-500 dark:text-slate-400">
              {String(currentPage + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
            </span>

            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? "Pause auto-scroll" : "Resume auto-scroll"}
                title={autoPlay ? "Pause auto-scroll" : "Resume auto-scroll"}
                className="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/50 flex items-center justify-center transition-colors cursor-pointer"
              >
                {autoPlay ? <Pause size={13} /> : <Play size={13} className="ml-0.5" />}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
