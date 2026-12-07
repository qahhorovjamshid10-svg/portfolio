"use client";

import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { SpotlightSurface } from "./SpotlightSurface";

export function EducationSection() {
  const { locale, reducedMotion } = usePortfolio();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative py-24 sm:py-32 bg-obsidian border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={
            locale === "en" ? "05 · EDUCATION" : "05 · TA’LIM VA AKADEMIK YO‘L"
          }
          title={locale === "en" ? "Education" : "Ta’lim"}
          subtitle={
            locale === "en"
              ? "Academic software engineering studies and intensive frontend development training programs."
              : "Dasturiy injinering bo‘yicha oliy ta’lim va ixtisoslashgan frontend dasturlash kurslari."
          }
          rightMeta={
            locale === "en" ? "ACADEMIC BACKGROUND" : "AKADEMIK TA’LIM"
          }
        />

        <div
          id="education-heading"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {portfolioData.education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: reducedMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightSurface
                accent="gold"
                rounded="3xl"
                className="h-full p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-hairline">
                    <span className="font-mono text-xs text-gold">
                      {edu.period[locale]}
                    </span>
                    <span className="font-serif italic text-3xl text-gold/25 leading-none">
                      {edu.index}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 text-subtle mb-2">
                    <GraduationCap className="w-4 h-4 text-gold/75" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                      {edu.status[locale]}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory mb-2 leading-tight">
                    {edu.institution}
                  </h3>
                  <p className="font-mono text-xs text-gold mb-4">
                    {edu.program[locale]}
                  </p>

                  <p className="text-muted text-sm leading-relaxed font-light mb-6">
                    {edu.description[locale]}
                  </p>
                </div>

                {edu.gpa && (
                  <div className="pt-4 border-t border-hairline flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                      {locale === "en" ? "ACADEMIC STANDING" : "KO‘RSATKICHI"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/40 font-mono text-xs font-semibold text-gold">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      GPA: {edu.gpa}
                    </span>
                  </div>
                )}
              </SpotlightSurface>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
