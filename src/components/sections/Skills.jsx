"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useSkills } from "@/context/SkillsContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { SkillCard } from "@/components/skills/SkillCard";
import { FloatingObject } from "@/components/3d/FloatingObject";

export default function Skills() {
  const { technicalSkills, skillCategories: categories, loading } = useSkills();
  const [filter, setFilter] = useState("all");


  const filteredCategories =
    filter === "all"
      ? categories
      : categories.filter((cat) => cat.toLowerCase().includes(filter.toLowerCase()));

  return (
    <section id="skills" className="py-20 relative">
      <SectionHeading
        badge="TECHNICAL STACK"
        title="TECHNICAL SKILLS & ECOSYSTEM"
        subtitle="Driven by modern frameworks, backend engines, and AI/ML tools."
      />

      {/* Interactive Center 3D Hub */}
      <div className="my-12 flex justify-center">
        <FloatingObject duration={6} yOffset={8}>
          <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/90 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-300 font-mono text-xs sm:text-sm max-w-full shadow-xl backdrop-blur-xl transition-colors">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 dark:bg-indigo-400 animate-ping shrink-0" />
            <span className="font-bold tracking-wider whitespace-nowrap">THEN RAJA</span>
            <span className="text-slate-400">•</span>
            <span className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 font-semibold whitespace-nowrap">FULL STACK & AI</span>
          </div>
        </FloatingObject>
      </div>

      {/* Filter Tabs */}
      <FilterTabs
        className="mb-10"
        variant="indigo"
        size="sm"
        active={filter}
        onChange={setFilter}
        tabs={[
          { key: "all", label: "ALL CATEGORIES" },
          ...categories.map((cat) => ({
            key: cat,
            label: cat.replace(/([A-Z])/g, " $1").trim().toUpperCase(),
          })),
        ]}
      />

      {/* Grid of Skill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((categoryKey) => (
          <SkillCard
            key={categoryKey}
            categoryKey={categoryKey}
            skills={technicalSkills[categoryKey]}
          />
        ))}
      </div>
    </section>
  );
}
