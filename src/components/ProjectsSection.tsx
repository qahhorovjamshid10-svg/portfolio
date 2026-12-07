"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  const { locale, reducedMotion } = usePortfolio();
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const visibleProjects =
    selectedFilter === "all"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.id === selectedFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-24 sm:py-32 bg-surface border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={
            locale === "en" ? "02 · MY PROJECTS" : "02 · LOYIHALARIM"
          }
          title={locale === "en" ? "My Projects" : "Loyihalarim"}
          subtitle={
            locale === "en"
              ? "Production web applications spanning interactive browser gaming, global weather & AI climate telemetry, and 3D hardware e-commerce."
              : "Interaktiv brauzer o‘yin platformasi, global ob-havo va AI iqlim tizimi hamda 3D kompyuter do‘konini o‘z ichiga olgan real web-loyihalarim."
          }
          rightMeta={
            locale === "en" ? "03 LIVE PROJECTS" : "3 TA JONLI LOYIHA"
          }
          accent="gold"
        />

        {/* Project Filter / Quick-Focus Bar */}
        <div
          role="tablist"
          aria-label={
            locale === "en" ? "Filter my projects" : "Loyihalarni saralash"
          }
          className="mb-10 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-obsidian/80 border border-hairline"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === "all"}
            onClick={() => setSelectedFilter("all")}
            className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
              selectedFilter === "all"
                ? "bg-gold text-obsidian font-semibold"
                : "text-muted hover:text-ivory"
            }`}
          >
            {locale === "en"
              ? `All (${portfolioData.projects.length})`
              : `Barchasi (${portfolioData.projects.length})`}
          </button>

          {portfolioData.projects.map((proj) => {
            const isSelected = selectedFilter === proj.id;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedFilter(proj.id)}
                className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-colors inline-flex items-center gap-2 ${
                  isSelected
                    ? "bg-card text-ivory border border-gold/50"
                    : "text-muted hover:text-ivory"
                }`}
              >
                <span className="text-gold/75">{proj.index}</span>
                <span>{proj.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <div id="projects-heading" className="space-y-12">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
