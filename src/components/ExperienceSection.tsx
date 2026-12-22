"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase, Rocket } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { SpotlightSurface } from "./SpotlightSurface";

export function ExperienceSection() {
  const { locale, reducedMotion } = usePortfolio();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.78", "end 0.72"],
  });

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-24 sm:py-32 bg-surface border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={
            locale === "en"
              ? "05 · WORK EXPERIENCE"
              : "05 · ISH TAJRIBASI"
          }
          title={
            locale === "en"
              ? "Experience & Independent Product"
              : "Tajriba va Mustaqil Loyiha"
          }
          subtitle={
            locale === "en"
              ? "Company internship experience at OSG, clearly distinguished from ObhavoGo as an independent startup project."
              : "OSG kompaniyasidagi amaliyot tajribasi va undan alohida ravishda ObhavoGo mustaqil startup loyihasi."
          }
          rightMeta={
            locale === "en"
              ? "INTERNSHIP · PRODUCT"
              : "AMALIYOT · LOYIHA"
          }
        />

        <div
          ref={timelineRef}
          id="experience-heading"
          className="relative pl-8 sm:pl-12 space-y-10"
        >
          {/* Base Static Hairline Track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-hairline"
          />

          {/* Scroll-Animated Champagne Gold Progress Spine */}
          <motion.div
            aria-hidden="true"
            style={
              reducedMotion
                ? { scaleY: 1, transformOrigin: "top" }
                : { scaleY: spineScaleY, transformOrigin: "top" }
            }
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-gold via-gold-light to-sky-400/50 shadow-[0_0_12px_rgba(222,192,138,0.45)]"
          />

          {portfolioData.experience.map((item, idx) => {
            const isProduct = item.kind === "product";
            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: reducedMotion ? 0 : idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline Spine Node Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 sm:-left-12 top-7 w-5 h-5 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border ${
                    isProduct
                      ? "bg-card border-sky-400/80 shadow-[0_0_16px_rgba(56,189,248,0.35)]"
                      : "bg-card border-gold shadow-[0_0_20px_rgba(222,192,138,0.45)]"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isProduct ? "bg-sky-400" : "bg-gold"
                    }`}
                  />
                </span>

                <SpotlightSurface
                  accent={isProduct ? "sky" : "gold"}
                  rounded="3xl"
                  className="p-6 sm:p-8 lg:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-hairline">
                    <div className="inline-flex items-center gap-2.5">
                      {isProduct ? (
                        <Rocket
                          className="w-4 h-4 text-sky-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Briefcase
                          className="w-4 h-4 text-gold"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`font-mono text-xs uppercase tracking-[0.16em] ${
                          isProduct ? "text-sky-400" : "text-gold"
                        }`}
                      >
                        {item.period[locale]}
                      </span>
                    </div>

                    <span
                      className={`px-3.5 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider border ${
                        isProduct
                          ? "bg-sky-500/10 text-sky-400 border-sky-400/40"
                          : "bg-gold/10 text-gold border-gold/40"
                      }`}
                    >
                      {item.type[locale]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-4 space-y-2">
                      <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory leading-snug">
                        {item.role[locale]}
                      </h3>
                      <p
                        className={`font-mono text-xs ${
                          isProduct ? "text-sky-400" : "text-gold"
                        }`}
                      >
                        {item.organization[locale]}
                      </p>
                      <p className="font-mono text-xs text-subtle">
                        {item.location[locale]}
                      </p>
                    </div>

                    <div className="lg:col-span-8 space-y-5">
                      <p className="text-ivory/90 text-sm sm:text-base leading-relaxed font-light">
                        {item.summary[locale]}
                      </p>

                      <ul className="space-y-2.5 text-muted text-sm font-light">
                        {item.highlights[locale].map((point, pointIdx) => (
                          <li key={pointIdx} className="flex items-start gap-3">
                            <span
                              className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                                isProduct ? "bg-sky-400" : "bg-gold"
                              }`}
                            />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-obsidian/80 border border-hairline font-mono text-[11px] text-ivory/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightSurface>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
