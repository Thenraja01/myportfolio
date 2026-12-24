"use client";
import { useUser } from "@/context/UserContext";
import { ArrowUp } from "lucide-react";
import { SocialLinks } from "@/components/ui/SocialLinks";

export default function Footer() {
  const { personalInfo } = useUser();

  return (
    <footer className="w-full bg-white/70 dark:bg-slate-950/80 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800/80 pt-16 pb-12 text-slate-600 dark:text-slate-400 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left identity */}
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 font-mono tracking-tight transition-colors">
            {personalInfo.name}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-mono transition-colors">
            {personalInfo.title}
          </p>
        </div>

        {/* Socials */}
        <SocialLinks socials={personalInfo} variant="footer" />

        {/* Copyright & Back to Top */}
        <div className="flex items-center gap-6">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </span>

          <a
            href="#"
            className="p-3 rounded-full bg-indigo-600/15 dark:bg-indigo-600/20 border border-indigo-400/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all shadow-md"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
