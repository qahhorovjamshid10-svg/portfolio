"use client";

import React from "react";
import { motion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  const { locale, reducedMotion } = usePortfolio();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-24 sm:py-32 bg-surface border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={
            locale === "en"
              ? "03 · ADDITIONAL PROJECTS"
              : "03 · QO‘SHIMCHA LOYIHALAR"
          }
          title={
            locale === "en"
              ? "Selected Supporting Work"
              : "Boshqa Loyihalar"
          }
          subtitle={
            locale === "en"
              ? "Complementing ObhavoGo with an interactive cyberpunk browser game platform and this bilingual developer portfolio."
              : "ObhavoGo asosiy loyihasidan tashqari, interaktiv brauzer o‘yin platformasi va ushbu ikki tilli shaxsiy portfolio sayti."
          }
          rightMeta={
            locale === "en"
              ? "SECONDARY & PERSONAL"
              : "2 TA LOYIHA"
          }
          accent="gold"
        />

        <div
          id="projects-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {portfolioData.projects.map((project, idx) => {
            // CELLIX (secondary) gets 7 columns, Developer Portfolio (tertiary) gets 5 columns
            const spanClass =
              idx === 0 ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <motion.div
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : idx * 0.08,
                }}
                className={`${spanClass} flex`}
              >
                <ProjectCard project={project} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
