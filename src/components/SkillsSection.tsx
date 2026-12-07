"use client";

import React from "react";
import { motion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { SpotlightSurface } from "./SpotlightSurface";

export function SkillsSection() {
  const { locale, reducedMotion } = usePortfolio();

  // Bento spans: asymmetric rhythm [7, 5, 5, 7]
  const colSpans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-24 sm:py-32 bg-obsidian border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={
            locale === "en"
              ? "03 · SKILLS & TECHNOLOGIES"
              : "03 · TEXNIK KO‘NIKMALAR"
          }
          title={
            locale === "en" ? "Skills and Technologies" : "Texnik Ko‘nikmalar"
          }
          subtitle={
            locale === "en"
              ? "Frontend architecture, interactive web systems, AI-assisted development, and modern developer tooling."
              : "Frontend arxitekturasi, Interaktiv Web, AI Development va zamonaviy dasturlash asboblari."
          }
          rightMeta={
            locale === "en"
              ? "STUDIED & VERIFIED STACK"
              : "AMALIY TEXNOLOGIYALAR"
          }
        />

        <div
          id="skills-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {portfolioData.skills.map((group, groupIdx) => {
            const spanClass = colSpans[groupIdx] ?? "lg:col-span-6";
            const isAiCard = group.id === "ai-development";

            return (
              <motion.div
                key={group.id}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : groupIdx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={spanClass}
              >
                <SpotlightSurface
                  accent={isAiCard ? "gold" : "neutral"}
                  rounded="3xl"
                  className={`h-full p-6 sm:p-8 flex flex-col justify-between ${
                    isAiCard ? "border-gold/25 bg-card/90" : ""
                  }`}
                >
                  <div>
                    {/* Group Eyebrow */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-hairline">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-gold">
                        {group.index} ·{" "}
                        {isAiCard
                          ? "AI WORKFLOW"
                          : locale === "en"
                            ? "DOMAIN"
                            : "YO‘NALISH"}
                      </span>
                      <span className="font-mono text-[11px] text-subtle">
                        {group.skills.length}{" "}
                        {locale === "en" ? "SKILLS" : "KO‘NIKMA"}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory mb-2">
                      {group.title[locale]}
                    </h3>
                    <p className="text-muted text-xs sm:text-sm mb-6 leading-relaxed font-light">
                      {group.subtitle[locale]}
                    </p>

                    {/* Skills Rows */}
                    <div className="space-y-2.5">
                      {group.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="p-3.5 rounded-2xl bg-obsidian/70 border border-hairline hover:border-gold/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2.5 shrink-0">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                skill.isCore ? "bg-gold" : "bg-subtle"
                              }`}
                            />
                            <span className="font-mono text-xs sm:text-[13px] font-medium text-ivory">
                              {skill.name}
                            </span>
                          </div>
                          <span className="text-muted text-xs sm:text-right max-w-sm leading-snug font-light">
                            {skill.context[locale]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </SpotlightSurface>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
