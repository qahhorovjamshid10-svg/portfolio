"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  Eye,
  MapPin,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { MagneticButton } from "./MagneticButton";
import { SpotlightSurface } from "./SpotlightSurface";

export function Hero() {
  const { locale, reducedMotion } = usePortfolio();
  const [marqueePaused, setMarqueePaused] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const { personal, flagship } = portfolioData;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftColumnY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const leftColumnOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.28]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const marqueeItems = personal.marqueeTechnologies;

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
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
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
        className="pointer-events-none absolute top-1/3 right-[-8%] w-[420px] h-[420px] rounded-full bg-sky-500/[0.05] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14 pb-12">
        {/* Top Metadata Eyebrow Row */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 sm:mb-10 border-b border-hairline"
        >
          <div className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3 px-4 py-1.5 rounded-full bg-surface/80 border border-hairline backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-gold shadow-[0_0_10px_rgba(222,192,138,0.8)]" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
              {personal.title[locale]}
            </span>
            <span className="text-hairline hidden sm:inline">·</span>
            <span className="font-mono text-[11px] text-sky-400 hidden sm:inline">
              {personal.secondaryRole[locale]}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
            <MapPin className="w-3.5 h-3.5 text-gold/80" aria-hidden="true" />
            <span>{personal.location[locale]}</span>
          </span>
        </motion.div>

        {/* Main Hero Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Typography & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={
              reducedMotion
                ? undefined
                : { y: leftColumnY, opacity: leftColumnOpacity }
            }
            className="lg:col-span-7 space-y-6"
          >
            <motion.h1 variants={itemVariants} className="space-y-1">
              <span className="block font-sans font-light text-3xl sm:text-5xl xl:text-[3.3rem] uppercase tracking-[0.22em] text-ivory/90 leading-none">
                JAMSHID
              </span>
              <span className="block font-serif italic font-light text-6xl sm:text-7xl xl:text-[6.4rem] tracking-tightest leading-[0.88] champagne-text-gradient pb-2">
                Qahhorov.
              </span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="pl-5 border-l border-gold/55 space-y-2.5 max-w-2xl"
            >
              <p className="font-sans text-lg sm:text-xl font-medium text-ivory leading-snug">
                {personal.heroHeadline[locale]}
              </p>
              <p className="text-muted text-sm sm:text-base leading-relaxed font-light">
                {personal.heroSubtitle[locale]}
              </p>
            </motion.div>

            {/* Core Focus Pills */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2"
              aria-label="Core technical focus"
            >
              {personal.professionalFocus.map((focusItem) => (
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
              <MagneticButton href="/#flagship" variant="primary">
                <span>
                  {locale === "en" ? "Explore ObhavoGo" : "ObhavoGo’ni Ko‘rish"}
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

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={personal.cvPdfUrl}
                  download={personal.cvDownloadName}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-card/70 border border-hairline hover:border-gold/50 text-xs font-mono uppercase tracking-[0.12em] text-ivory hover:text-gold transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{locale === "en" ? "Download CV" : "CV Yuklash"}</span>
                </a>

                <a
                  href={personal.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2.5 rounded-full text-xs font-mono uppercase tracking-[0.12em] text-muted hover:text-gold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{locale === "en" ? "View Resume" : "CV Ko‘rish"}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Real Flagship ObhavoGo Preview Card (Hero LCP Image) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: reducedMotion ? 0 : 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={reducedMotion ? undefined : { y: rightCardY }}
            className="lg:col-span-5"
          >
            <SpotlightSurface
              accent="sky"
              rounded="3xl"
              className="p-4 sm:p-5"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-hairline">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative w-8 h-8 rounded-xl bg-[#07111F] border border-sky-400/35 shrink-0 overflow-hidden">
                    <Image
                      src={flagship.logoPath}
                      alt="ObhavoGo logo"
                      fill
                      sizes="32px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ivory truncate">
                      ObhavoGo.uz
                    </span>
                    <span className="block font-mono text-[10px] text-sky-400 uppercase tracking-wider">
                      {locale === "en"
                        ? "Flagship Product"
                        : "Asosiy Loyiha"}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/35 font-mono text-[10px] uppercase tracking-wider text-sky-400 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
                  LIVE
                </span>
              </div>

              {/* Real Production Desktop Capture — LCP Element */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#060B14] border border-white/10">
                <Image
                  src={flagship.desktopScreenshot}
                  alt="ObhavoGo — live weather intelligence platform for Uzbekistan"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Verified Quick Stats Row */}
              <div className="grid grid-cols-3 gap-2 my-4">
                <div className="p-2.5 rounded-xl bg-obsidian/75 border border-hairline text-center">
                  <span className="block font-serif text-xl text-ivory leading-none tabular-nums">
                    310
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-muted mt-1">
                    {locale === "en" ? "Locations" : "Hudud"}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-obsidian/75 border border-hairline text-center">
                  <span className="block font-serif text-xl text-ivory leading-none tabular-nums">
                    3
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-muted mt-1">
                    {locale === "en" ? "Languages" : "Til"}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-obsidian/75 border border-hairline text-center">
                  <span className="block font-serif text-xl text-ivory leading-none tabular-nums">
                    897
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-muted mt-1">
                    {locale === "en" ? "Sitemap URLs" : "Sitemap URL"}
                  </span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2.5">
                <a
                  href={flagship.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-sky-500/15 border border-sky-400/50 hover:bg-sky-400 hover:text-obsidian text-[11px] font-mono uppercase tracking-wider text-ivory transition-colors"
                >
                  <span>obhavogo.uz</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>

                <Link
                  href={flagship.caseStudyUrl}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-obsidian border border-hairline hover:border-gold text-[11px] font-mono uppercase tracking-wider text-gold transition-colors"
                >
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>{locale === "en" ? "Case Study" : "Batafsil"}</span>
                </Link>
              </div>
            </SpotlightSurface>
          </motion.div>
        </div>
      </div>

      {/* Bottom Kinetic Tech Marquee Rail with Pause Control (WCAG 2.2.2) */}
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
              href="#flagship"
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
