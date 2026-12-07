"use client";

import React from "react";
import { motion } from "motion/react";
import { usePortfolio } from "./PortfolioProvider";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightMeta?: string;
  accent?: "gold" | "cellix";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  rightMeta,
  accent = "gold",
}: SectionHeaderProps) {
  const { reducedMotion } = usePortfolio();

  // Extract leading chapter digits like "01", "02" if present for subtle editorial watermark
  const chapterMatch = eyebrow.match(/^(\d{2})\s*(?:\/\/|·)?\s*(.*)$/);
  const chapterNumber = chapterMatch?.[1] ?? "";
  const cleanEyebrow = (chapterMatch?.[2] ?? eyebrow).trim();

  const accentColorClass =
    accent === "cellix" ? "text-cellix-red" : "text-gold";
  const accentDotClass =
    accent === "cellix" ? "bg-cellix-red" : "bg-gold";

  return (
    <div className="mb-12 sm:mb-16">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            {chapterNumber && (
              <span className="font-serif italic text-xl sm:text-2xl text-gold/75 leading-none">
                {chapterNumber}
              </span>
            )}
            <span className={`w-1.5 h-1.5 rounded-full ${accentDotClass}`} />
            <span
              className={`font-sans text-[11px] font-medium uppercase tracking-[0.22em] ${accentColorClass}`}
            >
              {cleanEyebrow}
            </span>
          </div>

          {rightMeta && (
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-subtle">
              {rightMeta}
            </span>
          )}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-light tracking-tight text-ivory leading-[1.02]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-muted text-sm sm:text-base max-w-xl leading-relaxed font-light">
              {subtitle}
            </p>
          )}
        </div>
      </motion.div>

      {/* Scroll-drawn champagne hairline divider */}
      <motion.div
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0.4 }}
        whileInView={reducedMotion ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
        className="css-view-line mt-7 h-px w-full bg-gradient-to-r from-gold/45 via-hairline to-transparent"
      />
    </div>
  );
}
