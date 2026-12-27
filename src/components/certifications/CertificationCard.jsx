"use client";
import { Award, CheckCircle2, ExternalLink, Sparkles, Eye } from "lucide-react";

// Deterministic subtle accent themes for product-card cover banners (light & dark friendly)
const COVER_THEMES = [
  {
    banner:
      "from-indigo-500/15 via-violet-500/10 to-cyan-500/15 dark:from-indigo-500/25 dark:via-violet-500/15 dark:to-cyan-500/20",
    glow: "bg-indigo-500/25 dark:bg-indigo-400/25",
    accentText: "text-indigo-600 dark:text-indigo-300",
    iconBox:
      "bg-white/90 dark:bg-slate-900/90 border-indigo-200/80 dark:border-indigo-400/30 text-indigo-600 dark:text-indigo-300",
  },
  {
    banner:
      "from-cyan-500/15 via-sky-500/10 to-blue-500/15 dark:from-cyan-500/25 dark:via-sky-500/15 dark:to-blue-500/20",
    glow: "bg-cyan-500/25 dark:bg-cyan-400/25",
    accentText: "text-cyan-700 dark:text-cyan-300",
    iconBox:
      "bg-white/90 dark:bg-slate-900/90 border-cyan-200/80 dark:border-cyan-400/30 text-cyan-600 dark:text-cyan-300",
  },
  {
    banner:
      "from-emerald-500/15 via-teal-500/10 to-sky-500/15 dark:from-emerald-500/25 dark:via-teal-500/15 dark:to-sky-500/20",
    glow: "bg-emerald-500/25 dark:bg-emerald-400/25",
    accentText: "text-emerald-700 dark:text-emerald-300",
    iconBox:
      "bg-white/90 dark:bg-slate-900/90 border-emerald-200/80 dark:border-emerald-400/30 text-emerald-600 dark:text-emerald-300",
  },
  {
    banner:
      "from-purple-500/15 via-fuchsia-500/10 to-indigo-500/15 dark:from-purple-500/25 dark:via-fuchsia-500/15 dark:to-indigo-500/20",
    glow: "bg-purple-500/25 dark:bg-purple-400/25",
    accentText: "text-purple-700 dark:text-purple-300",
    iconBox:
      "bg-white/90 dark:bg-slate-900/90 border-purple-200/80 dark:border-purple-400/30 text-purple-600 dark:text-purple-300",
  },
];

function getThemeIndex(str = "") {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash % COVER_THEMES.length;
}

function getIssuerInitials(institute = "") {
  const words = institute
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "CR";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function CertificationCard({ cert, onClick }) {
  const hasValidLink =
    cert.link &&
    typeof cert.link === "string" &&
    cert.link.trim() !== "" &&
    cert.link.trim() !== '""';

  const theme = COVER_THEMES[getThemeIndex(cert.institute || cert.title || "")];
  const initials = getIssuerInitials(cert.institute);

  return (
    <article
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className="group h-full flex flex-col rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-slate-900/75 backdrop-blur-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:shadow-black/50 hover:border-indigo-400/50 dark:hover:border-indigo-400/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      {/* Product-Card Visual Cover Banner */}
      <div
        className={`relative h-36 sm:h-40 w-full bg-gradient-to-br ${theme.banner} border-b border-slate-200/70 dark:border-white/10 p-4 flex flex-col justify-between overflow-hidden`}
      >
        {/* Subtle dot grid texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-35 dark:opacity-25 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:16px_16px] text-slate-400 dark:text-slate-600"
        />

        {/* Soft ambient glow orb */}
        <div
          aria-hidden="true"
          className={`absolute -bottom-8 -right-8 h-28 w-28 rounded-full blur-2xl ${theme.glow} transition-transform duration-500 group-hover:scale-125`}
        />

        {/* Top Row: Monogram Pill + Status Badge */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/85 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/10 text-[10px] font-mono font-bold tracking-widest text-slate-700 dark:text-slate-200 backdrop-blur-md">
            {initials}
          </span>

          {cert.verified ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-bold tracking-wider uppercase backdrop-blur-md">
              <CheckCircle2 size={11} className="shrink-0" />
              <span>Verified</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-500/15 dark:bg-sky-500/20 border border-sky-500/35 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-bold tracking-wider uppercase backdrop-blur-md">
              <Sparkles size={11} className="shrink-0" />
              <span>Workshop</span>
            </span>
          )}
        </div>

        {/* Center Emblem */}
        <div className="relative z-10 flex items-center justify-center my-auto">
          <div
            className={`h-14 w-14 rounded-2xl border flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${theme.iconBox}`}
          >
            <Award size={28} strokeWidth={1.75} />
          </div>
        </div>
      </div>

      {/* Product-Card Body */}
      <div className="flex-1 flex flex-col p-5 gap-2.5">
        <p
          className={`text-[11px] font-mono font-semibold uppercase tracking-wider truncate ${theme.accentText}`}
        >
          {cert.institute || "Accredited Issuer"}
        </p>

        <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-slate-100 line-clamp-2 min-h-[2.75rem] group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors break-words">
          {cert.title}
        </h3>

        {cert.description ? (
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
            {cert.description}
          </p>
        ) : (
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500">
            {cert.verified
              ? "Verified credential validating hands-on technical proficiency."
              : "Hands-on workshop and technical participation credential."}
          </p>
        )}

        {/* Product-Card Action Footer */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-200/80 dark:border-slate-800/80">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors">
            <Eye size={14} className="shrink-0" />
            <span>Details</span>
          </span>

          {hasValidLink ? (
            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[11px] font-mono font-semibold hover:bg-indigo-600 dark:hover:bg-indigo-400 transition-colors shrink-0"
            >
              <span>Verify</span>
              <ExternalLink size={12} className="shrink-0" />
            </a>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-[10px] font-mono font-medium shrink-0">
              View Card
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
