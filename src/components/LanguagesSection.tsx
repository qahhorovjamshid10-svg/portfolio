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
          eyebrow={locale === "en" ? "07 · LANGUAGES" : "07 · TILLAR"}
          title={locale === "en" ? "Languages" : "Tillar"}
          subtitle={
            locale === "en"
              ? "Synchronized directly with CV proficiency levels."
              : "CV bo‘yicha tasdiqlangan til bilish darajalari."
          }
          rightMeta={
            locale === "en"
              ? "UZBEK · ENGLISH A2 · RUSSIAN A2"
              : "O‘ZBEK · INGLIZ A2 · RUS A2"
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
                {/* Oversized Translucent Level Watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-4 right-6 font-serif italic text-5xl sm:text-6xl font-light text-gold/[0.08] leading-none"
                >
                  {lang.levelCode}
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
                  <p className="text-muted text-sm leading-relaxed font-light">
                    {lang.note[locale]}
                  </p>
                </div>
              </SpotlightSurface>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
