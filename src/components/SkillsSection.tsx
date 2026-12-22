"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { SpotlightSurface } from "./SpotlightSurface";

export function SkillsSection() {
  const { locale, reducedMotion } = usePortfolio();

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
              ? "04 · SKILLS & TECHNOLOGIES"
              : "04 · TEXNIK KO‘NIKMALAR"
          }
          title={
            locale === "en" ? "Skills and Technologies" : "Texnik Ko‘nikmalar"
          }
          subtitle={
            locale === "en"
              ? "Practical technologies used across ObhavoGo, CELLIX, and the OSG internship—grouped honestly without arbitrary percentages."
              : "ObhavoGo, CELLIX va OSG amaliyotida qo‘llanilgan texnologiyalar — asossiz foizlarsiz, aniq kategoriyalarda."
          }
          rightMeta={
            locale === "en"
              ? "04 SKILL CATEGORIES"
              : "4 TA KATEGORIYA"
          }
        />

        <div
          id="skills-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {portfolioData.skills.map((group, groupIdx) => {
            const spanClass = colSpans[groupIdx] ?? "lg:col-span-6";
            const isAiCard = group.id === "ai-assisted";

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
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-hairline">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-gold inline-flex items-center gap-2">
                        {isAiCard && (
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        {group.index} ·{" "}
                        {isAiCard
                          ? "PRODUCTIVITY TOOLING"
                          : locale === "en"
                            ? "CATEGORY"
                            : "YO‘NALISH"}
                      </span>
                      <span className="font-mono text-[11px] text-subtle">
                        {group.skills.length}{" "}
                        {locale === "en" ? "ITEMS" : "KO‘NIKMA"}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory mb-2">
                      {group.title[locale]}
                    </h3>
                    <p className="text-muted text-xs sm:text-sm mb-6 leading-relaxed font-light">
                      {group.subtitle[locale]}
                    </p>

                    <div className="flex flex-wrap gap-2.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border font-mono text-xs sm:text-[13px] transition-colors ${
                            isAiCard
                              ? "bg-obsidian/80 border-gold/30 text-ivory hover:border-gold"
                              : "bg-obsidian/75 border-hairline text-ivory/90 hover:border-gold/45"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 rounded-full ${
                              isAiCard ? "bg-gold" : "bg-gold/70"
                            }`}
                          />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {group.note && (
                    <p className="mt-6 pt-4 border-t border-hairline font-mono text-[11px] text-muted leading-relaxed">
                      {group.note[locale]}
                    </p>
                  )}
                </SpotlightSurface>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
