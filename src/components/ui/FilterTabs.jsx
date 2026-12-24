"use client";
import { cn } from "@/lib/utils";

const activeVariants = {
  indigo: "bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold",
  indigoGlow:
    "bg-indigo-600 text-white font-bold shadow-[0_0_15px_rgba(79,70,229,0.5)]",
  cyan: "bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 font-semibold",
};

const inactiveVariants = {
  indigo:
    "bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800 font-bold",
  indigoGlow:
    "bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-xs",
  cyan: "bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-xs font-semibold",
};

const sizeClasses = {
  sm: "px-4 py-2",
  md: "px-5 py-2.5 tracking-wider",
};

export function FilterTabs({
  tabs,
  active,
  onChange,
  variant = "indigo",
  size = "sm",
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-2",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = active === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            aria-pressed={isActive}
            className={cn(
              "rounded-full text-xs font-mono transition-all",
              sizeClasses[size],
              variant === "indigoGlow" && "tracking-wider",
              isActive ? activeVariants[variant] : inactiveVariants[variant]
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
