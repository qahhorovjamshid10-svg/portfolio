"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  CloudSun,
  Cpu,
  ExternalLink,
  Gauge,
  Github,
  Globe,
  Layers,
  LayoutDashboard,
  MapPin,
  Radar,
  Search,
  Send,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  portfolioData,
  type ProjectHighlightIcon,
} from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { MagneticButton } from "./MagneticButton";
import { SpotlightSurface } from "./SpotlightSurface";

function FeatureIcon({ icon }: { icon: ProjectHighlightIcon }) {
  const cls = "w-4 h-4 shrink-0 text-sky-400";
  switch (icon) {
    case "cloud":
      return <CloudSun className={cls} aria-hidden="true" />;
    case "map":
      return <MapPin className={cls} aria-hidden="true" />;
    case "gauge":
      return <Gauge className={cls} aria-hidden="true" />;
    case "radar":
      return <Radar className={cls} aria-hidden="true" />;
    case "activity":
      return <Activity className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="w-4 h-4 shrink-0 text-gold" aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={cls} aria-hidden="true" />;
    case "send":
      return <Send className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    case "layout":
      return <LayoutDashboard className={cls} aria-hidden="true" />;
    case "search":
      return <Search className={cls} aria-hidden="true" />;
    case "cpu":
    default:
      return <Cpu className="w-4 h-4 shrink-0 text-gold" aria-hidden="true" />;
  }
}

export function ObhavoCaseStudyClient() {
  const { locale, reducedMotion } = usePortfolio();
  const { flagship } = portfolioData;
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-obsidian text-ivory min-h-screen"
    >
      {/* Top Sub-Header */}
      <div className="border-b border-hairline bg-surface/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#flagship"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>
              {locale === "en"
                ? "Back to Portfolio"
                : "Portfolioga Qaytish"}
            </span>
          </Link>

          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-card border border-hairline font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
            <span className="text-ivory uppercase tracking-widest">
              FLAGSHIP CASE STUDY
            </span>
            <span className="text-hairline">|</span>
            <span className="text-sky-400">{flagship.status[locale]}</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 sm:py-24 border-b border-hairline relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[300px] rounded-full bg-sky-500/[0.08] blur-[150px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-12 h-12 rounded-2xl bg-[#07111F] border border-sky-400/35 overflow-hidden shrink-0">
                  <Image
                    src={flagship.logoPath}
                    alt="ObhavoGo logo"
                    fill
                    sizes="48px"
                    className="object-contain p-1.5"
                  />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-surface border border-sky-400/40 font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
                  {flagship.type[locale]}
                </span>
                <span className="font-mono text-xs text-muted">
                  {flagship.started[locale]}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4rem] font-light tracking-tight text-ivory leading-[1.03]">
                {flagship.title}
              </h1>

              <p className="text-muted text-sm sm:text-base lg:text-lg leading-relaxed font-light max-w-3xl">
                {flagship.overview[locale]}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <MagneticButton href={flagship.liveUrl} external variant="sky">
                <span>
                  {locale === "en" ? "Visit Live Website" : "Saytni Ochish"}
                </span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href={flagship.githubUrl}
                external
                variant="secondary"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </MagneticButton>
            </div>
          </div>

          {/* Interactive Desktop / Mobile Real Screenshot Viewer */}
          <SpotlightSurface accent="sky" rounded="3xl" className="p-4 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
              <div
                role="tablist"
                aria-label={
                  locale === "en"
                    ? "ObhavoGo live screenshots"
                    : "ObhavoGo jonli skrinshotlar"
                }
                className="inline-flex gap-1.5 p-1 rounded-full bg-obsidian/80 border border-hairline"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "desktop"}
                  onClick={() => setViewMode("desktop")}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.12em] transition-colors ${
                    viewMode === "desktop"
                      ? "bg-card text-ivory border border-sky-400/60"
                      : "text-muted hover:text-ivory"
                  }`}
                >
                  Desktop · 1440×900
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "mobile"}
                  onClick={() => setViewMode("mobile")}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.12em] transition-colors ${
                    viewMode === "mobile"
                      ? "bg-card text-ivory border border-sky-400/60"
                      : "text-muted hover:text-ivory"
                  }`}
                >
                  Mobile · 390×844
                </button>
              </div>

              <a
                href={flagship.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-sky-400 hover:underline inline-flex items-center gap-1.5"
              >
                <span>https://obhavogo.uz</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <AnimatePresence mode="wait">
              {viewMode === "desktop" ? (
                <motion.figure
                  key="desktop-view"
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="relative aspect-[16/10] w-full rounded-2xl bg-[#060B14] border border-white/10 overflow-hidden">
                    <Image
                      src={flagship.desktopScreenshot}
                      alt="ObhavoGo live desktop dashboard"
                      fill
                      priority
                      sizes="(max-width: 1280px) 100vw, 1200px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="font-mono text-xs text-muted">
                    {locale === "en"
                      ? "Real production desktop screenshot captured from obhavogo.uz showing Tashkent live telemetry, hourly segments, AQI, pressure, wind, and bottom navigation."
                      : "obhavogo.uz jonli saytidan olingan desktop skrinshoti: Toshkent ob-havosi, kun bo‘laklari, AQI, bosim, shamol va navigatsiya."}
                  </figcaption>
                </motion.figure>
              ) : (
                <motion.figure
                  key="mobile-view"
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center space-y-3"
                >
                  <div className="w-full max-w-[300px] rounded-[2.2rem] bg-[#070A12] border border-white/15 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/15"
                    />
                    <div className="relative aspect-[390/844] w-full rounded-[1.6rem] bg-[#060B14] border border-white/10 overflow-hidden">
                      <Image
                        src={flagship.mobileScreenshot}
                        alt="ObhavoGo live mobile dashboard"
                        fill
                        sizes="300px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                  <figcaption className="font-mono text-xs text-muted text-center max-w-md">
                    {locale === "en"
                      ? "Real production mobile screenshot captured at 390×844 showing responsive layout and bottom app bar."
                      : "obhavogo.uz mobil ko‘rinishi (390×844): moslashuvchan interfeys va pastki navigatsiya paneli."}
                  </figcaption>
                </motion.figure>
              )}
            </AnimatePresence>
          </SpotlightSurface>

          {/* Metrics & Disclaimer */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {flagship.metrics.map((m) => (
                <div
                  key={m.label.en}
                  className="p-5 sm:p-6 rounded-2xl bg-surface/85 border border-hairline space-y-1.5"
                >
                  <p className="font-serif text-3xl sm:text-4xl font-light text-ivory tabular-nums leading-none">
                    {m.value}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-sky-400 pt-1">
                    {m.label[locale]}
                  </p>
                  <p className="text-xs text-muted font-light">
                    {m.note[locale]}
                  </p>
                </div>
              ))}
            </div>
            <p className="font-mono text-[11px] text-subtle leading-relaxed">
              {flagship.metricsDisclaimer[locale]}
            </p>
          </div>

          {/* Problem / Solution / Contribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5">
              <SpotlightSurface accent="gold" rounded="3xl" className="p-6 sm:p-7 space-y-2.5">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                  {locale === "en" ? "01 · PROBLEM" : "01 · MUAMMO"}
                </h2>
                <p className="text-muted text-sm sm:text-base leading-relaxed font-light">
                  {flagship.problem[locale]}
                </p>
              </SpotlightSurface>

              <SpotlightSurface accent="sky" rounded="3xl" className="p-6 sm:p-7 space-y-2.5">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
                  {locale === "en" ? "02 · SOLUTION" : "02 · YECHIM"}
                </h2>
                <p className="text-ivory/90 text-sm sm:text-base leading-relaxed font-light">
                  {flagship.solution[locale]}
                </p>
              </SpotlightSurface>
            </div>

            <SpotlightSurface accent="sky" rounded="3xl" className="lg:col-span-6 p-6 sm:p-7 space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                {locale === "en"
                  ? "03 · MY CONTRIBUTION & ROLE"
                  : "03 · MENING HISSAM VA ROLIM"}
              </h2>
              <p className="font-mono text-xs text-sky-400">
                {flagship.role[locale]} · {flagship.started[locale]}
              </p>
              <ul className="space-y-3 text-sm text-muted font-light">
                {flagship.contribution[locale].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-sky-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightSurface>
          </div>
        </div>
      </section>

      {/* Architecture Layers */}
      <section className="py-20 sm:py-24 bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
              04 · ARCHITECTURE OVERVIEW
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory">
              {locale === "en"
                ? "Four-Layer Platform Architecture"
                : "To‘rt Qatlamli Platforma Arxitekturasi"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {flagship.architectureLayers.map((layer) => (
              <SpotlightSurface
                key={layer.code}
                accent="sky"
                rounded="3xl"
                className="p-6 sm:p-8 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-hairline pb-3">
                    <span className="font-mono text-xs text-gold font-semibold">
                      {layer.code}
                    </span>
                    <Layers className="w-4 h-4 text-sky-400" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-2xl font-light text-ivory">
                    {layer.title[locale]}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed font-light">
                    {layer.description[locale]}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {layer.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-obsidian border border-hairline font-mono text-[11px] text-sky-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Challenges & Features */}
      <section className="py-20 sm:py-24 bg-obsidian border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                05 · TECHNICAL CHALLENGES
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory">
                {locale === "en"
                  ? "Engineering Problems Solved"
                  : "Hal Qilingan Texnik Muammolar"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {flagship.technicalChallenges.map((ch, idx) => (
                <SpotlightSurface
                  key={idx}
                  accent="gold"
                  rounded="3xl"
                  className="p-6 sm:p-7 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-gold">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-wider">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-light text-ivory">
                    {ch.title[locale]}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed font-light">
                    {ch.detail[locale]}
                  </p>
                </SpotlightSurface>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400 block">
              {locale === "en"
                ? "06 · VERIFIED FEATURE SET"
                : "06 · TASDIQLANGAN IMKONIYATLAR"}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {flagship.features.map((feat) => (
                <div
                  key={feat.label.en}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-surface/85 border border-hairline text-sm text-ivory/90"
                >
                  <FeatureIcon icon={feat.icon} />
                  <span>{feat.label[locale]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Development Timeline & Tech Stack */}
      <section className="py-20 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                07 · PROJECT TIMELINE
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory">
                {locale === "en"
                  ? "Development Milestones"
                  : "Rivojlanish Bosqichlari"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {flagship.timeline.map((step, idx) => (
                <SpotlightSurface
                  key={idx}
                  accent="sky"
                  rounded="2xl"
                  className="p-6 space-y-3"
                >
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] text-sky-400">
                    <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{step.date[locale]}</span>
                  </div>
                  <h3 className="font-serif text-xl font-light text-ivory">
                    {step.title[locale]}
                  </h3>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed font-light">
                    {step.detail[locale]}
                  </p>
                </SpotlightSurface>
              ))}
            </div>
          </div>

          <SpotlightSurface
            accent="sky"
            rounded="3xl"
            className="p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <p className="font-serif text-2xl sm:text-3xl font-light text-ivory">
                {locale === "en"
                  ? "Explore ObhavoGo Live"
                  : "ObhavoGo Platformasini Jonli Ko‘ring"}
              </p>
              <p className="text-muted text-sm font-light">
                {flagship.stack.join(" · ")}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton href={flagship.liveUrl} external variant="sky">
                <span>obhavogo.uz</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton
                href={flagship.githubUrl}
                external
                variant="secondary"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </MagneticButton>
            </div>
          </SpotlightSurface>
        </div>
      </section>
    </motion.div>
  );
}
