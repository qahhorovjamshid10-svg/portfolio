"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Github,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { portfolioData, type ProjectAccentTheme } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { MagneticButton } from "./MagneticButton";
import { SpotlightSurface } from "./SpotlightSurface";

export function Hero() {
  const { locale, reducedMotion } = usePortfolio();
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const projects = portfolioData.projects;
  const activeProject = projects[activeProjectIdx] ?? projects[0];
  const heroScreen = activeProject.previewScreens[0];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftColumnY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const leftColumnOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.28]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const marqueeItems = [
    ...portfolioData.personal.professionalFocus,
    ...portfolioData.personal.additionalTechnologies,
  ];

  const accentBadgeStyles: Record<
    ProjectAccentTheme,
    { dot: string; activeTab: string; cta: string }
  > = {
    cellix: {
      dot: "bg-cellix-red shadow-[0_0_10px_rgba(255,46,84,0.85)]",
      activeTab: "bg-card text-ivory border border-cellix-red/60",
      cta: "bg-cellix-red/15 border-cellix-red/50 hover:bg-cellix-red hover:text-obsidian",
    },
    sky: {
      dot: "bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]",
      activeTab: "bg-card text-ivory border border-sky-400/60",
      cta: "bg-sky-500/15 border-sky-400/50 hover:bg-sky-400 hover:text-obsidian",
    },
    coral: {
      dot: "bg-rose-400 shadow-[0_0_10px_rgba(240,100,100,0.85)]",
      activeTab: "bg-card text-ivory border border-rose-400/60",
      cta: "bg-rose-500/15 border-rose-400/50 hover:bg-rose-400 hover:text-obsidian",
    },
    gold: {
      dot: "bg-gold shadow-[0_0_10px_rgba(222,192,138,0.85)]",
      activeTab: "bg-card text-gold border border-gold/60",
      cta: "bg-gold/15 border-gold/50 hover:bg-gold hover:text-obsidian",
    },
  };

  const theme = accentBadgeStyles[activeProject.accentTheme];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.08,
        delayChildren: reducedMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-between bg-obsidian border-b border-hairline overflow-x-clip"
    >
      {/* Subtle architectural grid & ambient champagne aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid bg-[size:72px_72px] opacity-35"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-32 left-1/4 w-[620px] h-[620px] rounded-full bg-gold/[0.06] blur-[140px] ${
          reducedMotion ? "" : "motion-safe:animate-aurora-float"
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-8%] w-[420px] h-[420px] rounded-full bg-gold/[0.04] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14 pb-12">
        {/* Top Metadata Eyebrow Row */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 sm:mb-10 border-b border-hairline"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-surface/80 border border-hairline backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-gold shadow-[0_0_10px_rgba(222,192,138,0.8)]" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
              {portfolioData.personal.title[locale]}
            </span>
            <span className="text-hairline hidden sm:inline">·</span>
            <span className="font-mono text-[11px] text-muted hidden sm:inline">
              {portfolioData.personal.experienceSummaryBadge[locale]}
            </span>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
            {locale === "en" ? "Portfolio · 2027 Edition" : "Portfolio · 2027"}
          </span>
        </motion.div>

        {/* Main Hero Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Monumental Atelier Typography & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={
              reducedMotion
                ? undefined
                : { y: leftColumnY, opacity: leftColumnOpacity }
            }
            className="lg:col-span-7 space-y-7"
          >
            <motion.h1 variants={itemVariants} className="space-y-1">
              <span className="block font-sans font-light text-3xl sm:text-5xl xl:text-[3.5rem] uppercase tracking-[0.22em] text-ivory/90 leading-none">
                JAMSHID
              </span>
              <span className="block font-serif italic font-light text-6xl sm:text-8xl xl:text-[6.8rem] tracking-tightest leading-[0.88] champagne-text-gradient pb-2">
                Qahhorov.
              </span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="pl-5 border-l border-gold/55 space-y-2.5 max-w-2xl"
            >
              <p className="font-sans text-lg sm:text-xl font-medium text-ivory leading-snug">
                {portfolioData.personal.headline[locale]}
              </p>
              <p className="text-muted text-sm sm:text-base leading-relaxed font-light">
                {portfolioData.personal.heroStatement[locale]}
              </p>
            </motion.div>

            {/* Core Focus Pills (strictly Jamshid's studied stack) */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2"
              aria-label="Core technical focus"
            >
              {portfolioData.personal.professionalFocus.map((focusItem) => (
                <span
                  key={focusItem}
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-hairline font-mono text-[11px] uppercase tracking-[0.12em] text-ivory/85 hover:border-gold/45 transition-colors"
                >
                  {focusItem}
                </span>
              ))}
            </motion.div>

            {/* Sculptural Pill CTAs */}
            <motion.div
              variants={itemVariants}
              className="pt-2 flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="/#projects" variant="primary">
                <span>
                  {locale === "en"
                    ? "Explore My Projects"
                    : "Loyihalarimni Ko‘rish"}
                </span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton href="/#contact" variant="secondary">
                <span>{locale === "en" ? "Contact Me" : "Bog‘lanish"}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-gold"
                  aria-hidden="true"
                />
              </MagneticButton>

              <a
                href={portfolioData.personal.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-[0.14em] text-muted hover:text-gold transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>{locale === "en" ? "Download CV" : "CV Yuklash"}</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3-Project Showcase Deck */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: reducedMotion ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={reducedMotion ? undefined : { y: rightCardY }}
            className="lg:col-span-5"
          >
            <SpotlightSurface
              accent={activeProject.accentTheme}
              rounded="3xl"
              className="p-4 sm:p-5"
            >
              {/* Deck Header + 3-Project Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-hairline">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${theme.dot}`} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ivory">
                    {activeProject.index} · {activeProject.shortTitle}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label={
                    locale === "en" ? "Featured projects" : "Loyihalarim"
                  }
                  className="inline-flex rounded-full bg-obsidian/90 border border-hairline p-0.5"
                >
                  {projects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      role="tab"
                      aria-selected={activeProjectIdx === idx}
                      onClick={() => setActiveProjectIdx(idx)}
                      className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors whitespace-nowrap ${
                        activeProjectIdx === idx
                          ? theme.activeTab
                          : "text-muted hover:text-ivory"
                      }`}
                    >
                      {proj.shortTitle}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview Viewport */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#07070C] border border-hairline">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={heroScreen.imagePath}
                      alt={`${activeProject.shortTitle} — ${activeProject.subtitle[locale]}`}
                      fill
                      priority={activeProjectIdx === 0}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Card Footer Metadata & Actions */}
              <div className="mt-4 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-lg font-medium text-ivory leading-tight truncate">
                    {activeProject.shortTitle}{" "}
                    <span className="text-muted font-sans text-xs font-normal">
                      — {activeProject.category[locale]}
                    </span>
                  </p>
                  <p className="font-mono text-[10px] text-muted mt-0.5 truncate">
                    {activeProject.primaryStack.slice(0, 5).join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[11px] font-mono uppercase tracking-wider text-ivory transition-colors ${theme.cta}`}
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>

                  {activeProject.caseStudyUrl ? (
                    <Link
                      href={activeProject.caseStudyUrl}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-obsidian border border-hairline hover:border-gold text-[11px] font-mono uppercase tracking-wider text-gold transition-colors"
                    >
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      <span>{locale === "en" ? "Details" : "Batafsil"}</span>
                    </Link>
                  ) : (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-obsidian border border-hairline hover:border-gold text-[11px] font-mono uppercase tracking-wider text-gold transition-colors"
                    >
                      <Github className="w-3 h-3" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </SpotlightSurface>
          </motion.div>
        </div>
      </div>

      {/* Bottom Kinetic Studied-Stack Marquee Rail with Pause Control (WCAG 2.2.2) */}
      <div className="relative z-10 border-t border-hairline bg-surface/65 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div
            className={`flex-1 overflow-hidden marquee-mask group ${
              marqueePaused ? "marquee-paused" : ""
            }`}
          >
            {reducedMotion ? (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {marqueeItems.map((tech) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            ) : (
              <div className="marquee-track flex w-max items-center gap-8 animate-marquee-slow group-hover:[animation-play-state:paused]">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1 ? "true" : undefined}
                    className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted shrink-0"
                  >
                    {marqueeItems.map((tech) => (
                      <span
                        key={`${dup}-${tech}`}
                        className="inline-flex items-center gap-3 whitespace-nowrap"
                      >
                        <span className="w-1 h-1 rounded-full bg-gold/70" />
                        <span className="text-ivory/80">{tech}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setMarqueePaused((p) => !p)}
                aria-label={
                  marqueePaused
                    ? locale === "en"
                      ? "Resume technology ticker"
                      : "Tasmani davom ettirish"
                    : locale === "en"
                      ? "Pause technology ticker"
                      : "Tasmani to‘xtatish"
                }
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-card border border-hairline hover:border-gold text-muted hover:text-gold transition-colors"
              >
                {marqueePaused ? (
                  <Play className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <Pause className="w-3 h-3" aria-hidden="true" />
                )}
              </button>
            )}
            <a
              href="#about"
              className="text-xs font-mono uppercase tracking-[0.16em] text-ivory hover:text-gold transition-colors inline-flex items-center gap-1.5"
            >
              <span className="hidden sm:inline">
                {locale === "en" ? "Explore" : "Pastga"}
              </span>
              <ArrowDownRight
                className="w-3.5 h-3.5 text-gold"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
