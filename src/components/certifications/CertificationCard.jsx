"use client";
import { TiltCard } from "@/components/3d/TiltCard";
import { Award, CheckCircle2, ExternalLink, ShieldAlert } from "lucide-react";

export function CertificationCard({ cert, isMarquee = false, onClick }) {
  const hasValidLink =
    cert.link &&
    typeof cert.link === "string" &&
    cert.link.trim() !== "" &&
    cert.link.trim() !== '""';

  // If in marquee mode, use the static 3D tilt on tablet/desktop and hover reset,
  // else use the default TiltCard behavior.
  const staticTiltClasses = isMarquee
    ? "group md:[transform:rotate3d(1_,-1,_1,_30deg)] md:hover:[transform:rotate3d(0,0,0,0deg)_scale(1.05)] hover:z-50 shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/40"
    : "group";

  const clickableClasses = onClick ? "cursor-pointer" : "";

  const InnerCard = (
    <div 
      onClick={onClick}
      className={`glass-card-morphism p-5 sm:p-6 rounded-3xl h-full flex flex-col justify-between space-y-4 hover:border-indigo-500/60 transition-all duration-500 text-slate-900 dark:text-slate-100 ${staticTiltClasses} ${clickableClasses}`}
    >
        <div className="space-y-3">
          {/* Header icon and verification badge */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 shrink-0">
              <Award size={20} />
            </div>

            {cert.verified ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-bold tracking-wider uppercase">
                <CheckCircle2 size={12} className="shrink-0" /> VERIFIED
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-mono font-bold tracking-wider uppercase max-w-full leading-tight">
                <ShieldAlert size={12} className="shrink-0" /> VERIFICATION UNAVAILABLE
              </span>
            )}
          </div>

          {/* Certificate Title */}
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 font-mono line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {cert.title}
          </h3>

          {/* Issuer / Institute */}
          <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 transition-colors">
            {cert.institute}
          </p>
        </div>

        {/* Certificate External Link */}
        {hasValidLink ? (
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
            >
              <span>View Certificate</span>
              <ExternalLink size={14} />
            </a>
          </div>
        ) : (
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 text-[11px] font-mono text-slate-400 dark:text-slate-500 italic">
            Certificate link not available
          </div>
        )}
      </div>
    );

    return isMarquee ? InnerCard : <TiltCard maxTilt={4}>{InnerCard}</TiltCard>;
}
