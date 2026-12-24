"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useProjects } from "@/context/ProjectsContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Loader2 } from "lucide-react";

export default function Projects() {
  const { projects, loading } = useProjects();
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Featured", "AI", "Full Stack", "Mobile"];

  const filteredProjects = projects.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Featured") return p.featured;
    return p.category?.toLowerCase() === filter.toLowerCase();
  });

  return (
    <section id="projects" className="py-20 relative">
      <SectionHeading
        badge="PORTFOLIO WORK"
        title="FEATURED PROJECTS"
        subtitle="Explore real-world software applications, AI integration projects, and developer platforms fetched dynamically from GitHub."
      />

      {/* Filter Tabs */}
      <FilterTabs
        className="my-10"
        variant="cyan"
        size="md"
        active={filter}
        onChange={setFilter}
        tabs={categories.map((cat) => ({ key: cat, label: cat.toUpperCase() }))}
      />

      {/* Loading Skeleton State */}
      {loading && projects.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-cyan-400">
          <Loader2 size={36} className="animate-spin text-cyan-500" />
          <p className="font-mono text-sm text-slate-400">Fetching GitHub repositories & projects...</p>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id || project.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      {!loading && filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <p className="font-mono text-slate-400 text-sm">No projects found in this category.</p>
        </div>
      )}
    </section>
  );
}
