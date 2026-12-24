"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useProjects } from "@/context/ProjectsContext";
import { Button } from "@/components/ui/button";
import { Photo3DEnvironment } from "@/components/3d/Photo3DEnvironment";
import { useTheme } from "@/context/ThemeContext";

const HERO_EASE = [0.22, 1, 0.36, 1];

export default function Hero({ sectionId = "hero" }) {
  const { personalInfo } = useUser();
  const { projectCount } = useProjects();
  const { isDark } = useTheme();
  const [revealKey, setRevealKey] = useState(0);

  // Re-trigger smooth staggered Hero entrance whenever transitioning from Sakura AI → Portfolio
  useEffect(() => {
    const handleMode = (e) => {
      if (e?.detail?.mode === "portfolio") {
        setRevealKey((k) => k + 1);
      }
    };
    window.addEventListener("sakura:mode", handleMode);
    return () => window.removeEventListener("sakura:mode", handleMode);
  }, []);

  const shortSummary ="Full Stack & AI Engineer crafting high-performance MERN & Python web applications, intelligent automation, and scalable real-time systems.";

  return (
    <section id={sectionId} className="relative min-h-[90vh] flex flex-col justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden">
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        {/* Left Column: Heading & CTA */}
        <motion.div
          key={`hero-left-${revealKey}`}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: revealKey > 0 ? 0.12 : 0, ease: HERO_EASE }}
          className="lg:col-span-7 min-w-0 space-y-6 text-center lg:text-left"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 dark:text-indigo-400 text-[10px] sm:text-xs font-mono uppercase tracking-wider sm:tracking-widest font-semibold max-w-full">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </div>

          {/* Name & Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 transition-colors">
              {personalInfo.name || "Then Raja M"}
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              {personalInfo.title || "Full Stack Developer & AI-Integrated Engineer"}
            </h2>
          </div>

          {/* Short summary */}
          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans transition-colors">
            {shortSummary}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
            <a href="#projects">
              <Button variant="primary" size="lg" className="px-5 py-3 text-sm sm:px-8 sm:py-4 sm:text-base">
                View My Projects <ArrowRight size={18} />
              </Button>
            </a>

            <a href={personalInfo.resume || "/Then_Raja_Resume.docx"} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg" className="px-5 py-3 text-sm sm:px-8 sm:py-4 sm:text-base">
                <Download size={18} /> Resume
              </Button>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2 sm:pl-2">
              <a
                href={personalInfo.github || "https://github.com/Thenraja01"}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-white/80 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-slate-100 hover:border-indigo-500/40 shadow-sm transition-all"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.linkedin || "https://linkedin.com/in/thenraja-m"}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-white/80 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-slate-100 hover:border-indigo-500/40 shadow-sm transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="pt-6 grid grid-cols-3 gap-2 sm:gap-4 border-t border-slate-200 dark:border-slate-800 max-w-lg mx-auto lg:mx-0 transition-colors">
            <div className="min-w-0">
              <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 font-mono transition-colors">
                {projectCount || 10}+
              </div>
              <div className="text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400 font-mono uppercase tracking-normal sm:tracking-wide">
                Projects Built
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 font-mono transition-colors">
                3+
              </div>
              <div className="text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400 font-mono uppercase tracking-normal sm:tracking-wide">
                Internships
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 font-mono transition-colors">
                11
              </div>
              <div className="text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400 font-mono uppercase tracking-normal sm:tracking-wide">
                Certifications
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Profile Image with 3D Environment */}
        <motion.div
          key={`hero-right-${revealKey}`}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.78, delay: revealKey > 0 ? 0.2 : 0.15, ease: HERO_EASE }}
          className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
        >
          <Photo3DEnvironment
            src="/images/user1.jpg"
            alt={personalInfo.name}
            imageClassName="w-56 h-72 sm:w-72 sm:h-96"
          />
        </motion.div>
      </div>
    </section>
  );
}
