"use client";

import React from "react";
import { motion } from "motion/react";
import { Languages } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { SpotlightSurface } from "./SpotlightSurface";

export function LanguagesSection() {
  const { locale, reducedMotion } = usePortfolio();

  return (
    <section
      id="languages"
      aria-labelledby="languages-heading"
      className="relative py-24 sm:py-32 bg-surface border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={locale === "en" ? "06 · LANGUAGES" : "06 · TILLAR"}
          title={locale === "en" ? "Languages" : "Tillar"}
          subtitle={
            locale === "en"
              ? "Spoken and written communication proficiencies."
              : "Muloqot va kasbiy faoliyatda qo‘llaniladigan tillar."
          }
          rightMeta={
            locale === "en"
              ? "UZBEK · ENGLISH B1 · RUSSIAN A2"
              : "O‘ZBEK · INGLIZ B1 · RUS A2"
          }
        />

        <div
          id="languages-heading"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {portfolioData.languages.map((lang, idx) => (
            <motion.div
              key={lang.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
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
                className="relative h-full p-6 sm:p-8 flex flex-col justify-between"
              >
                {/* Oversized Translucent CEFR Watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-4 right-6 font-serif italic text-5xl sm:text-6xl font-light text-gold/[0.08] leading-none"
                >
                  {lang.levelCode === "NATIVE" ? "C2" : lang.levelCode}
                </span>

                <div>
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-hairline">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-gold">
                      <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                      {lang.levelCode}
                    </span>
                    <span className="font-mono text-xs text-subtle">
                      {lang.nativeName}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-light text-ivory mb-1.5">
                    {lang.language[locale]}
                  </h3>
                  <p className="font-mono text-xs text-gold mb-4">
                    {lang.levelLabel[locale]}
                  </p>
                  <p className="text-muted text-sm leading-relaxed font-light mb-8">
                    {lang.note[locale]}
                  </p>
                </div>

                {/* Scroll-Animated Champagne Horizontal Proficiency Meter */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>{locale === "en" ? "PROFICIENCY" : "DARAJA"}</span>
                    <span className="text-ivory">{lang.levelCode}</span>
                  </div>
                  <div
                    className="w-full h-1.5 rounded-full bg-obsidian border border-hairline overflow-hidden"
                    role="progressbar"
                    aria-valuenow={lang.proficiencyPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${lang.language.en} proficiency: ${lang.levelLabel.en}`}
                  >
                    <motion.div
                      initial={
                        reducedMotion
                          ? { scaleX: lang.proficiencyPercent / 100 }
                          : { scaleX: 0 }
                      }
                      whileInView={
                        reducedMotion
                          ? undefined
                          : { scaleX: lang.proficiencyPercent / 100 }
                      }
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: 0.9,
                        delay: reducedMotion ? 0 : idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-gold/80 to-gold-light"
                    />
                  </div>
                </div>
              </SpotlightSurface>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
