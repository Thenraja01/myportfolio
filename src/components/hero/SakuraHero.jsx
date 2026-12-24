"use client";
import { useState, useRef, useEffect, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  ArrowDown,
  Sparkles,
  Trash2,
  Trophy,
  Code2,
  Briefcase,
  UserCheck,
  MoreHorizontal,
  User,
  CheckCheck,
  Cpu,
  GraduationCap,
  Mail,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import { useTheme } from "@/context/ThemeContext";
import { useUser } from "@/context/UserContext";

const PRIMARY_PROMPTS = [
  {
    label: "Best projects",
    icon: Trophy,
    query: "Show me Then Raja's best projects and what technologies he used.",
  },
  {
    label: "Tech stack",
    icon: Code2,
    query: "What is Then Raja's full tech stack and core skills?",
  },
  {
    label: "Internships",
    icon: Briefcase,
    query: "Tell me about Then Raja's internships and work experience.",
  },
  {
    label: "Hire me",
    icon: UserCheck,
    query: "Why should I hire Then Raja? Share his strengths and how to contact him.",
  },
];

const EXTRA_PROMPTS = [
  {
    label: "AI & LLMs",
    icon: Cpu,
    query: "What AI and LLM systems or automation projects has Then Raja built?",
  },
  {
    label: "Education",
    icon: GraduationCap,
    query: "Tell me about Then Raja's education and certifications.",
  },
  {
    label: "Contact info",
    icon: Mail,
    query: "How can I contact Then Raja or download his resume?",
  },
];

/** Clean gradient wave mark inspired by the Sakura chat reference */
function SakuraMark({ className = "h-6 w-6" }) {
  const uid = useId();
  const gradA = `${uid}-a`;
  const gradB = `${uid}-b`;

  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradA} x1="0" y1="24" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <linearGradient id={gradB} x1="12" y1="26" x2="34" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      <path
        d="M5 23L9.5 7.5C10.1 5.4 13.1 5.4 13.7 7.5L17 19"
        stroke={`url(#${gradA})`}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 19L21.5 7.5C22.2 5.4 25.1 5.4 25.8 7.5L30.5 23"
        stroke={`url(#${gradB})`}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Soft fluid wave backdrop matching the airy blue-violet-mint aesthetic */
function SakuraWaveBackdrop({ isDark }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-colors duration-500 ${
        isDark
          ? "bg-gradient-to-br from-[#070b18] via-[#0b1024] to-[#06141e]"
          : "bg-gradient-to-br from-[#eff5ff] via-[#f5f7ff] to-[#edfaf8]"
      }`}
    >
      <div
        className={`absolute -top-24 -left-24 h-[420px] w-[480px] rounded-full blur-[90px] ${
          isDark ? "bg-blue-600/20" : "bg-sky-300/45"
        }`}
      />
      <div
        className={`absolute -bottom-32 -left-20 h-[380px] w-[520px] rounded-full blur-[100px] ${
          isDark ? "bg-indigo-600/20" : "bg-indigo-300/40"
        }`}
      />
      <div
        className={`absolute -bottom-28 -right-16 h-[440px] w-[500px] rounded-full blur-[95px] ${
          isDark ? "bg-emerald-500/20" : "bg-emerald-300/50"
        }`}
      />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="waveTopLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isDark ? "#2563eb" : "#60a5fa"} stopOpacity={isDark ? "0.22" : "0.28"} />
            <stop offset="100%" stopColor={isDark ? "#6366f1" : "#c7d2fe"} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveBottomRight" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor={isDark ? "#10b981" : "#2dd4bf"} stopOpacity={isDark ? "0.28" : "0.45"} />
            <stop offset="55%" stopColor={isDark ? "#2563eb" : "#60a5fa"} stopOpacity={isDark ? "0.18" : "0.22"} />
            <stop offset="100%" stopColor={isDark ? "#4f46e5" : "#e0e7ff"} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveBottomLeft" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor={isDark ? "#6366f1" : "#93c5fd"} stopOpacity={isDark ? "0.2" : "0.32"} />
            <stop offset="100%" stopColor={isDark ? "#0ea5e9" : "#dbeafe"} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 H520 C420 140 240 160 110 310 C45 385 15 440 0 490 Z"
          fill="url(#waveTopLeft)"
        />
        <path
          d="M0 640 C210 610 360 720 620 790 C780 835 900 865 1020 900 H0 Z"
          fill="url(#waveBottomLeft)"
        />
        <path
          d="M1440 310 C1310 420 1240 560 1090 690 C960 800 820 860 660 900 H1440 Z"
          fill="url(#waveBottomRight)"
        />
      </svg>
    </div>
  );
}

const LAYOUT_SPRING = { type: "spring", stiffness: 280, damping: 28, mass: 0.85 };

export default function SakuraHero({
  isHeroActive = true,
  isEntered = true,
  isLocked = false,
  returnPulse = false,
  messages: controlledMessages,
  setMessages: setControlledMessages,
  onScrollToPortfolio,
}) {
  const { isDark } = useTheme();
  const { personalInfo } = useUser();
  const [localMessages, setLocalMessages] = useState([]);
  const messages = controlledMessages ?? localMessages;
  const setMessages = setControlledMessages ?? setLocalMessages;
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showMorePrompts, setShowMorePrompts] = useState(false);

  const threadEndRef = useRef(null);
  const inputRef = useRef(null);

  const hasMessages = messages.length > 0;
  const displayName = personalInfo?.name || "Then Raja";
  const firstName = displayName.split(" ").slice(0, 2).join(" ");

  const visiblePrompts = showMorePrompts
    ? [...PRIMARY_PROMPTS, ...EXTRA_PROMPTS]
    : PRIMARY_PROMPTS;

  // Auto-scroll chat thread to newest message
  useEffect(() => {
    if (hasMessages) {
      threadEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages, isTyping, hasMessages]);

  // Listen for "sakura:focus" / "sakura:open" triggered when returning to the top
  useEffect(() => {
    const handleFocusInput = () => {
      setTimeout(() => inputRef.current?.focus(), 450);
    };

    const handleOpenChat = () => {
      setMessages((prev) => {
        if (prev.length > 0) return prev;
        return [
          {
            id: "sakura-welcome",
            sender: "sakura",
            text: `Hi! I'm **Sakura** Ask me anything about ${firstName}'s projects, skills, or internships!`,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ];
      });
      setTimeout(() => inputRef.current?.focus(), 450);
    };

    window.addEventListener("sakura:focus", handleFocusInput);
    window.addEventListener("sakura:open", handleOpenChat);
    return () => {
      window.removeEventListener("sakura:focus", handleFocusInput);
      window.removeEventListener("sakura:open", handleOpenChat);
    };
  }, [firstName]);

  const handleSend = async (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text || isTyping) return;

    const userMsg = {
      id: `${Date.now()}-user`,
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setIsTyping(true);

    try {
      const apiPayload = {
        userMessage: text,
        messages: updated.map((m) => ({
          role: m.sender === "user" ? "user" : "assistant",
          content: m.text,
        })),
      };

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apiPayload),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-sakura`,
          sender: "sakura",
          text:
            data.reply ||
            `Sure! I'm Sakura — ask me anything about ${firstName}'s projects, skills, or experience.`,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err) {
      console.warn("Sakura chat API failed:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-sakura-err`,
          sender: "sakura",
          text: "I'm having trouble reaching the AI right now. Feel free to scroll down to explore the full portfolio, or try asking again in a moment!",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  const handleScrollToPortfolio = () => {
    if (onScrollToPortfolio) {
      onScrollToPortfolio();
      return;
    }
    const target = document.getElementById("portfolio-start");
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const handleReset = () => {
    setMessages([]);
    setInput("");
    setShowMorePrompts(false);
    setTimeout(() => inputRef.current?.focus(), 150);
  };

  // Reusable prompt bar (smooth internal center → bottom glide without cross-tree layoutId jumps)
  const renderPromptBar = (maxWidthClass = "max-w-2xl") => (
    <motion.div
      layout
      initial={false}
      animate={isEntered ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
      transition={{ ...LAYOUT_SPRING, delay: isEntered ? 0.14 : 0 }}
      className={`w-full ${maxWidthClass} min-h-[56px] sm:min-h-[64px] flex items-center justify-center`}
    >
      {isHeroActive ? (
        <motion.form
          onSubmit={handleSubmit}
          transition={LAYOUT_SPRING}
          className="w-full"
        >
          <motion.div
            animate={
              returnPulse
                ? {
                    scale: [1, 1.015, 1],
                    boxShadow: isDark
                      ? [
                          "0 12px 40px -12px rgba(14,165,233,0.28)",
                          "0 14px 56px -2px rgba(34,211,238,0.55)",
                          "0 12px 40px -12px rgba(14,165,233,0.28)",
                        ]
                      : [
                          "0 12px 35px -10px rgba(37,99,235,0.18)",
                          "0 18px 50px -4px rgba(14,165,233,0.38)",
                          "0 12px 35px -10px rgba(37,99,235,0.18)",
                        ],
                  }
                : {}
            }
            transition={{ duration: 0.75, ease: "easeOut" }}
            className={`relative flex items-center gap-2 sm:gap-3 rounded-full border p-1.5 sm:p-2 backdrop-blur-2xl transition-colors duration-300 ${
              isDark
                ? "bg-slate-900/85 border-slate-700/80 shadow-[0_12px_40px_-12px_rgba(14,165,233,0.28)] focus-within:border-cyan-400/70"
                : "bg-white/95 border-white shadow-[0_12px_35px_-10px_rgba(37,99,235,0.18)] focus-within:border-blue-300"
            }`}
          >
            <span
              className={`shrink-0 h-10 w-10 sm:h-11 sm:w-11 rounded-full flex items-center justify-center ${
                isDark ? "bg-blue-500/15 text-cyan-300" : "bg-blue-50 text-blue-600"
              }`}
            >
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                hasMessages
                  ? "Ask a follow-up question..."
                  : "Ask about projects, skills, experience..."
              }
              aria-label="Ask Sakura"
              disabled={isTyping}
              className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="shrink-0 h-10 w-10 sm:h-11 sm:w-11 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30 transition-all hover:brightness-110 hover:scale-105 active:scale-95 disabled:opacity-45 disabled:hover:scale-100 cursor-pointer"
            >
              <Send className="h-4 w-4 -ml-0.5" strokeWidth={2.2} />
            </button>
          </motion.div>
        </motion.form>
      ) : (
        <div aria-hidden="true" className="h-[56px] sm:h-[64px] w-full" />
      )}
    </motion.div>
  );

  // Reusable quick prompt chips row (optionally compact 4 pills for idle hero)
  const renderPromptChips = (showMoreToggle = true) => (
    <motion.div
      layout
      transition={LAYOUT_SPRING}
      className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
    >
      {(showMoreToggle ? visiblePrompts : PRIMARY_PROMPTS).map(({ label, icon: Icon, query }) => (
        <button
          key={label}
          type="button"
          disabled={isTyping}
          onClick={() => handleSend(query)}
          className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-[13px] font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 cursor-pointer ${
            isDark
              ? "bg-slate-900/75 border-slate-700/80 text-slate-200 hover:border-cyan-400/60 hover:bg-slate-800/90"
              : "bg-white/85 border-white text-slate-700 shadow-sm hover:bg-white hover:border-blue-200"
          }`}
        >
          <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
          <span>{label}</span>
        </button>
      ))}

      {showMoreToggle && (
        <button
          type="button"
          onClick={() => setShowMorePrompts((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-[13px] font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
            isDark
              ? "bg-slate-900/75 border-slate-700/80 text-slate-300 hover:border-slate-500"
              : "bg-white/85 border-white text-slate-700 shadow-sm hover:bg-white hover:border-blue-200"
          }`}
        >
          <MoreHorizontal className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0" />
          <span>{showMorePrompts ? "Less" : "More"}</span>
        </button>
      )}
    </motion.div>
  );

  return (
    <div className="relative h-dvh w-full flex flex-col overflow-hidden">
      {/* Airy fluid wave background */}
      <SakuraWaveBackdrop isDark={isDark} />

      {/* Main inner canvas (clears fixed top Navbar) */}
      <div className="relative z-10 flex-1 min-h-0 w-full max-w-6xl mx-auto flex flex-col justify-between pt-[88px] sm:pt-24 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-6 px-3 sm:px-6 lg:px-8">

        {/* ACTIVE STATE ONLY: Top Row — Brand glides to left corner, Clear Chat fades in right corner */}
        <AnimatePresence>
          {hasMessages && (
            <motion.div
              key="sakura-active-header"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-between gap-2 py-2 shrink-0"
            >
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0"
              >
                <SakuraMark className="h-6 w-8 sm:h-7 sm:w-9 shrink-0" />
                <span className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate">
                  Sakura
                </span>
                <Sparkles className="h-4 w-4 text-blue-500 dark:text-cyan-400 -mt-3 -ml-1 shrink-0" />
              </motion.div>

              <motion.button
                type="button"
                initial={{ opacity: 0, x: 14, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 14, scale: 0.92 }}
                transition={{ duration: 0.25, delay: 0.08 }}
                onClick={handleReset}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 sm:px-3.5 text-xs font-medium backdrop-blur-md transition-all cursor-pointer ${
                  isDark
                    ? "bg-slate-900/75 border-slate-700/80 text-slate-200 hover:bg-slate-800 hover:border-slate-600"
                    : "bg-white/85 border-white/90 text-slate-700 shadow-sm hover:bg-white hover:text-slate-900"
                }`}
              >
                <Trash2 className="h-3.5 w-3.5 text-blue-500 dark:text-cyan-400 shrink-0" />
                <span>Clear Chat</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CENTER CONTENT: Minimal Centered Launchpad OR Active Open Left/Right Messages */}
        {!hasMessages ? (
          <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-4 sm:gap-5 py-4 sm:py-8">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={
                isEntered
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 20, scale: 0.97 }
              }
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.48, delay: isEntered ? 0.06 : 0, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-xl mx-auto px-2"
            >
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Hi, I&apos;m Sakura.
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                So, what made you curious about {firstName}?
              </p>
            </motion.div>

            {/* Centered Prompt Bar */}
            {renderPromptBar("max-w-2xl")}

            {/* 4 Clean Quick Chips (matches reference mockup) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45, delay: isEntered ? 0.22 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderPromptChips(false)}
            </motion.div>

            {/* Scroll Cue tucked directly under chips */}
            <motion.button
              type="button"
              onClick={handleScrollToPortfolio}
              initial={{ opacity: 0, y: 10 }}
              animate={isEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.42, delay: isEntered ? 0.3 : 0, ease: [0.22, 1, 0.36, 1] }}
              className={`group mt-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-center transition-colors cursor-pointer ${
                isDark
                  ? "text-cyan-300/90 hover:text-cyan-200"
                  : "text-blue-600/90 hover:text-blue-700"
              }`}
            >
              <span className="underline underline-offset-4 decoration-current/40 group-hover:decoration-current">
                {isLocked ? "Scroll ↓ or click to unlock portfolio" : "Scroll for full portfolio"}
              </span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.span>
            </motion.button>
          </div>
        ) : (
          <>
            {/* Open Left / Right Chat Stream */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              data-lenis-prevent
              className="w-full flex-1 min-h-0 sm:max-h-[58vh] overflow-y-auto overscroll-contain px-0.5 sm:px-2 py-3 sm:py-4 space-y-4 sm:space-y-5"
            >
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className={`flex items-start gap-2 sm:gap-3 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {/* Left circular Sakura avatar */}
                    {!isUser && (
                      <div
                        className={`shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center border backdrop-blur-md shadow-md ${
                          isDark
                            ? "bg-slate-900/90 border-slate-700/80 shadow-black/40"
                            : "bg-white/95 border-white shadow-blue-500/10"
                        }`}
                      >
                        <SakuraMark className="h-3.5 w-5 sm:h-4 sm:w-6" />
                      </div>
                    )}

                    {/* Message bubble + timestamp */}
                    <div
                      className={`min-w-0 max-w-[85%] sm:max-w-[68%] flex flex-col ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-full min-w-0 px-3.5 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-[15px] leading-relaxed break-words [overflow-wrap:anywhere] ${
                          isUser
                            ? "rounded-3xl rounded-tr-md bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-400 text-white shadow-lg shadow-blue-500/20"
                            : isDark
                            ? "rounded-3xl rounded-tl-md bg-slate-900/85 border border-slate-700/75 text-slate-100 backdrop-blur-xl shadow-lg shadow-black/30"
                            : "rounded-3xl rounded-tl-md bg-white/95 border border-white/90 text-slate-800 backdrop-blur-xl shadow-md shadow-slate-900/5"
                        }`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] font-medium text-white">
                            {msg.text}
                          </p>
                        ) : (
                          <div className="space-y-1.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-0.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-0.5 [&_a]:text-blue-600 dark:[&_a]:text-cyan-400 [&_a]:underline [&_a]:underline-offset-2 [&_a]:break-all [&_code]:rounded [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-xs [&_code]:font-mono [&_code]:bg-slate-200/70 dark:[&_code]:bg-slate-800 [&_code]:break-words [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:p-3 [&_pre]:bg-slate-200/70 dark:[&_pre]:bg-slate-800/90 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:break-normal [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_strong]:font-semibold">
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm]}
                              rehypePlugins={[rehypeSanitize]}
                            >
                              {msg.text}
                            </ReactMarkdown>
                          </div>
                        )}
                      </div>

                      <div
                        className={`mt-1.5 px-1.5 flex items-center gap-1 text-[11px] font-medium ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        <span>
                          {isUser ? "You" : "Sakura"} · {msg.time}
                        </span>
                        {isUser && (
                          <CheckCheck className="h-3.5 w-3.5 text-sky-500 dark:text-cyan-400" />
                        )}
                      </div>
                    </div>

                    {/* Right circular User avatar */}
                    {isUser && (
                      <div
                        className={`shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center border backdrop-blur-md shadow-md ${
                          isDark
                            ? "bg-slate-900/90 border-slate-700/80 text-sky-400 shadow-black/40"
                            : "bg-white/95 border-white text-blue-600 shadow-blue-500/10"
                        }`}
                      >
                        <User className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Typing indicator (left) */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2 sm:gap-3 justify-start"
                >
                  <div
                    className={`shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center border backdrop-blur-md shadow-md ${
                      isDark
                        ? "bg-slate-900/90 border-slate-700/80"
                        : "bg-white/95 border-white shadow-blue-500/10"
                    }`}
                  >
                    <SakuraMark className="h-3.5 w-5 sm:h-4 sm:w-6" />
                  </div>
                  <div
                    className={`px-4 py-3.5 sm:px-5 sm:py-4 rounded-3xl rounded-tl-md border backdrop-blur-xl flex items-center gap-1.5 ${
                      isDark
                        ? "bg-slate-900/85 border-slate-700/75"
                        : "bg-white/95 border-white/90 shadow-md shadow-slate-900/5"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 rounded-full bg-sky-400 animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce" />
                  </div>
                </motion.div>
              )}

              <div ref={threadEndRef} />
            </motion.div>

            {/* Bottom Dock: Quick Chips + Full-width Prompt Bar + Scroll Cue */}
            <div className="w-full shrink-0 space-y-2.5 sm:space-y-3 pt-1.5 sm:pt-2">
              {renderPromptChips(true)}
              {renderPromptBar("max-w-full")}
              <div className="flex justify-center pt-0.5 sm:pt-1">
                <button
                  type="button"
                  onClick={handleScrollToPortfolio}
                  className={`group inline-flex items-center justify-center gap-1.5 text-xs font-medium text-center transition-colors cursor-pointer ${
                    isDark
                      ? "text-cyan-300/90 hover:text-cyan-200"
                      : "text-blue-600/90 hover:text-blue-700"
                  }`}
                >
                  <span className="underline underline-offset-4 decoration-current/40 group-hover:decoration-current">
                    {isLocked ? "Scroll ↓ or click to unlock portfolio" : "Scroll for full portfolio"}
                  </span>
                  <motion.span
                    animate={{ y: [0, 3, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </motion.span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
