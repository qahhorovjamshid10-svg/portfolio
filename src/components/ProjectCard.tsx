"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Cpu,
  ShieldCheck,
  Sparkles,
  Gamepad2,
  CloudSun,
  Radar,
  Globe,
  Box,
  Gauge,
  ShoppingBag,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type {
  ProjectAccentTheme,
  ProjectData,
  ProjectHighlightIcon,
} from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { MagneticButton } from "./MagneticButton";
import { SpotlightSurface } from "./SpotlightSurface";

interface ProjectCardProps {
  project: ProjectData;
}

const ACCENT_STYLE_MAP: Record<
  ProjectAccentTheme,
  {
    ambientBg: string;
    statusPill: string;
    statusDot: string;
    activeTab: string;
    captionLink: string;
    highlightPill: string;
  }
> = {
  cellix: {
    ambientBg: "bg-cellix-red/[0.08]",
    statusPill: "bg-cellix-red/10 border-cellix-red/40 text-cellix-red",
    statusDot: "bg-cellix-red",
    activeTab: "bg-card text-ivory border border-cellix-red/60",
    captionLink: "text-cellix-red",
    highlightPill: "bg-cellix-red/10 border-cellix-red/40 text-ivory",
  },
  sky: {
    ambientBg: "bg-sky-400/[0.08]",
    statusPill: "bg-sky-500/10 border-sky-400/40 text-sky-400",
    statusDot: "bg-sky-400",
    activeTab: "bg-card text-ivory border border-sky-400/60",
    captionLink: "text-sky-400",
    highlightPill: "bg-sky-500/10 border-sky-400/40 text-ivory",
  },
  coral: {
    ambientBg: "bg-rose-400/[0.08]",
    statusPill: "bg-rose-500/10 border-rose-400/40 text-rose-400",
    statusDot: "bg-rose-400",
    activeTab: "bg-card text-ivory border border-rose-400/60",
    captionLink: "text-rose-400",
    highlightPill: "bg-rose-500/10 border-rose-400/40 text-ivory",
  },
  gold: {
    ambientBg: "bg-gold/[0.08]",
    statusPill: "bg-gold/10 border-gold/40 text-gold",
    statusDot: "bg-gold",
    activeTab: "bg-card text-ivory border border-gold/60",
    captionLink: "text-gold",
    highlightPill: "bg-gold/10 border-gold/40 text-ivory",
  },
};

function HighlightIcon({
  icon,
  accent,
}: {
  icon: ProjectHighlightIcon;
  accent: ProjectAccentTheme;
}) {
  const iconColor =
    accent === "cellix"
      ? "text-cellix-red"
      : accent === "sky"
        ? "text-sky-400"
        : accent === "coral"
          ? "text-rose-400"
          : "text-gold";

  const cls = `w-4 h-4 shrink-0 mt-0.5 ${iconColor}`;

  switch (icon) {
    case "gamepad":
      return <Gamepad2 className={cls} aria-hidden="true" />;
    case "cpu":
      return <Cpu className="w-4 h-4 shrink-0 mt-0.5 text-gold" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "cloud":
      return <CloudSun className={cls} aria-hidden="true" />;
    case "radar":
      return <Radar className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className="w-4 h-4 shrink-0 mt-0.5 text-gold" aria-hidden="true" />;
    case "box":
      return <Box className={cls} aria-hidden="true" />;
    case "gauge":
      return <Gauge className={cls} aria-hidden="true" />;
    case "cart":
      return <ShoppingBag className="w-4 h-4 shrink-0 mt-0.5 text-gold" aria-hidden="true" />;
    case "sparkles":
    default:
      return <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-gold" aria-hidden="true" />;
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { locale, reducedMotion } = usePortfolio();
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const parallaxContainerRef = useRef<HTMLDivElement | null>(null);
  const parallaxInnerRef = useRef<HTMLDivElement | null>(null);

  const currentScreen =
    project.previewScreens[activeScreenIndex] ?? project.previewScreens[0];
  const styles = ACCENT_STYLE_MAP[project.accentTheme];

  // Isolated GSAP ScrollTrigger parallax strictly on the inner non-Motion image wrapper
  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === "undefined" || window.innerWidth < 768) return;
    if (!parallaxContainerRef.current || !parallaxInnerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallaxInnerRef.current,
        { yPercent: -2.5, scale: 1.03 },
        {
          yPercent: 2.5,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: parallaxContainerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, parallaxContainerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <article
      aria-labelledby={`project-title-${project.id}`}
      className="relative"
    >
      {/* Subtle Ambient Backlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-40 rounded-full blur-[100px] ${styles.ambientBg}`}
      />

      <SpotlightSurface
        accent={project.accentTheme}
        rounded="3xl"
        className="p-5 sm:p-8 lg:p-10"
      >
        {/* Top Metadata Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-hairline">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-serif italic text-xl text-gold">
              {project.index}.
            </span>
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[11px] uppercase tracking-wider ${styles.statusPill}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${styles.statusDot}`} />
              {project.status[locale]}
            </span>
            <span className="font-mono text-xs text-muted hidden sm:inline">
              {project.category[locale]}
            </span>
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">
            {project.year}
          </span>
        </div>

        {/* Full-Width Gallery Viewport */}
        <div className="space-y-5">
          {/* Frosted Pill Screen Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={`${project.shortTitle} interface views`}
              className="inline-flex flex-wrap gap-1.5 p-1 rounded-2xl sm:rounded-full bg-obsidian/80 border border-hairline"
            >
              {project.previewScreens.map((screen, idx) => {
                const isActive = idx === activeScreenIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveScreenIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.12em] transition-colors ${
                      isActive ? styles.activeTab : "text-muted hover:text-ivory"
                    }`}
                  >
                    {screen.label[locale]}
                  </button>
                );
              })}
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-muted hover:text-ivory transition-colors hidden md:inline"
            >
              {currentScreen.route}
            </a>
          </div>

          {/* 16:10 Viewport with Isolated GSAP Parallax Wrapper & object-contain (no SVG edge clipping) */}
          <div
            ref={parallaxContainerRef}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#07070C] border border-hairline"
          >
            <div ref={parallaxInnerRef} className="relative w-full h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreen.id}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={currentScreen.imagePath}
                    alt={`${project.title} — ${currentScreen.label.en}`}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Floating Caption Bar */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 px-4 py-3 rounded-2xl bg-obsidian/88 backdrop-blur-xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="font-sans text-xs sm:text-[13px] text-ivory/90 leading-snug">
                {currentScreen.caption[locale]}
              </p>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider hover:underline ${styles.captionLink}`}
              >
                <span>{project.liveUrl.replace(/^https?:\/\/|\/$/g, "")}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Project Details & Capabilities Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <h3
                id={`project-title-${project.id}`}
                className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-light text-ivory tracking-tight leading-[1.08]"
              >
                {project.title}
              </h3>
              <p className="font-mono text-xs sm:text-[13px] text-gold uppercase tracking-[0.14em]">
                {project.subtitle[locale]}
              </p>
            </div>

            <p className="text-muted text-sm sm:text-base leading-relaxed font-light">
              {project.summary[locale]}
            </p>

            {/* Technology Stack Pills */}
            <div className="space-y-3 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle block">
                {locale === "en"
                  ? "TECHNOLOGY STACK"
                  : "FOYDALANILGAN TEXNOLOGIYALAR"}
              </span>
              <div className="flex flex-wrap gap-2">
                {project.fullStack.map((tech, idx) => {
                  const isHighlighted = idx < 2 || tech.includes("Phaser") || tech.includes("Three.js") || tech.includes("Gemini");
                  return (
                    <span
                      key={tech}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono border ${
                        isHighlighted
                          ? styles.highlightPill
                          : "bg-obsidian/80 border-hairline text-ivory/90"
                      }`}
                    >
                      {tech}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Action Pills */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={project.liveUrl}
                external
                variant={
                  project.accentTheme === "gold"
                    ? "primary"
                    : project.accentTheme
                }
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </MagneticButton>

              {project.caseStudyUrl && (
                <MagneticButton href={project.caseStudyUrl} variant="primary">
                  <span>
                    {locale === "en"
                      ? "Open Full Case Study"
                      : "Batafsil Tahlil"}
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
              )}

              <MagneticButton
                href={project.githubUrl}
                external
                variant="secondary"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Dynamic Project Capabilities */}
          <div className="lg:col-span-5 rounded-2xl bg-obsidian/70 border border-hairline p-6 space-y-5 self-start">
            <div className="flex items-center justify-between border-b border-hairline pb-3.5">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-gold">
                {locale === "en"
                  ? "KEY FEATURES"
                  : "ASOSIY IMKONIYATLAR"}
              </span>
              <span className={`font-mono text-[11px] ${styles.captionLink}`}>
                {project.status[locale]}
              </span>
            </div>

            <ul className="space-y-4 text-xs sm:text-sm text-muted">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <HighlightIcon
                    icon={item.icon}
                    accent={project.accentTheme}
                  />
                  <span>
                    <strong className="text-ivory font-medium">
                      {item.title[locale]}:
                    </strong>{" "}
                    {item.detail[locale]}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-hairline">
              {project.caseStudyUrl ? (
                <Link
                  href={project.caseStudyUrl}
                  className="inline-flex items-center justify-between w-full text-xs font-mono uppercase tracking-[0.14em] text-gold hover:text-gold-light transition-colors"
                >
                  <span>
                    {locale === "en"
                      ? "Read Architecture Case Study"
                      : "Arxitektura va Batafsil Tahlil"}
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-xs font-mono uppercase tracking-[0.14em] text-gold hover:text-gold-light transition-colors"
                >
                  <span>
                    {locale === "en"
                      ? `Open ${project.shortTitle} Live App`
                      : `${project.shortTitle} Jonli Saytini Ochish`}
                  </span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightSurface>
    </article>
  );
}
