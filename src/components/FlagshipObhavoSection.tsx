"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Activity,
  ArrowUpRight,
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

export function FlagshipObhavoSection() {
  const { locale, reducedMotion } = usePortfolio();
  const { flagship } = portfolioData;

  return (
    <section
      id="flagship"
      aria-labelledby="flagship-heading"
      className="relative py-20 sm:py-28 lg:py-32 bg-surface border-b border-hairline overflow-x-clip"
    >
      {/* Subtle sky-blue + gold atmospheric backlight scoped to flagship product */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[680px] h-[360px] rounded-full bg-sky-500/[0.06] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[260px] rounded-full bg-gold/[0.04] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Eyebrow & Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline"
        >
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/40 font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
                {locale === "en"
                  ? "01 · FLAGSHIP PRODUCT"
                  : "01 · ASOSIY LOYIHA"}
              </span>
              <span className="px-3 py-1 rounded-full bg-gold/10 border border-gold/35 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                {flagship.status[locale]}
              </span>
              <span className="font-mono text-[11px] text-muted hidden sm:inline">
                {flagship.type[locale]}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#07111F] border border-sky-400/35 p-2 shrink-0 overflow-hidden shadow-[0_0_24px_rgba(56,189,248,0.16)]">
                <Image
                  src={flagship.logoPath}
                  alt="ObhavoGo official logo"
                  fill
                  sizes="56px"
                  className="object-contain p-1.5"
                />
              </div>
              <h2
                id="flagship-heading"
                className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-light tracking-tight text-ivory leading-[1.04]"
              >
                {flagship.title}
              </h2>
            </div>

            <p className="text-muted text-sm sm:text-base lg:text-[17px] leading-relaxed font-light max-w-2xl">
              {flagship.overview[locale]}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-2 font-mono text-[11px] text-muted shrink-0">
            <span className="text-ivory uppercase tracking-[0.14em]">
              {flagship.role[locale]}
            </span>
            <span className="text-sky-400">{flagship.started[locale]}</span>
            <a
              href={flagship.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gold hover:text-gold-light transition-colors"
            >
              <span>obhavogo.uz</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Main Featured Showcase Card */}
        <SpotlightSurface
          accent="sky"
          rounded="3xl"
          className="p-5 sm:p-8 lg:p-10 space-y-10"
        >
          {/* Real Desktop + Mobile Device Mockup Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            {/* Desktop Browser Frame */}
            <figure className="lg:col-span-9 space-y-2.5">
              <div className="rounded-2xl bg-[#070A12] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden">
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#0A0F1A] border-b border-white/10">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400/50" />
                  </div>
                  <div className="px-3 py-1 rounded-full bg-obsidian/80 border border-white/10 font-mono text-[10px] sm:text-[11px] text-sky-300/90 truncate max-w-[260px] sm:max-w-sm">
                    https://obhavogo.uz
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:inline">
                    DESKTOP · 1440×900
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060B14]">
                  <Image
                    src={flagship.desktopScreenshot}
                    alt="ObhavoGo live production desktop weather dashboard for Tashkent"
                    fill
                    sizes="(max-width: 1024px) 100vw, 72vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="font-mono text-[11px] text-muted flex items-center justify-between gap-2 px-1">
                <span>
                  {locale === "en"
                    ? "Live production capture — obhavogo.uz (Desktop)"
                    : "Jonli production skrinshot — obhavogo.uz (Desktop)"}
                </span>
                <span className="text-sky-400 hidden sm:inline">LIVE</span>
              </figcaption>
            </figure>

            {/* Mobile Phone Frame */}
            <figure className="lg:col-span-3 mx-auto w-full max-w-[230px] lg:max-w-none space-y-2.5">
              <div className="rounded-[2rem] bg-[#070A12] border border-white/15 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.72)]">
                <div
                  aria-hidden="true"
                  className="mx-auto mb-1.5 h-1 w-14 rounded-full bg-white/15"
                />
                <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[1.45rem] bg-[#060B14] border border-white/10">
                  <Image
                    src={flagship.mobileScreenshot}
                    alt="ObhavoGo live production mobile weather dashboard for Tashkent"
                    fill
                    sizes="(max-width: 1024px) 230px, 22vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="font-mono text-[11px] text-muted text-center">
                {locale === "en"
                  ? "Mobile · 390×844"
                  : "Mobil · 390×844"}
              </figcaption>
            </figure>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-hairline">
            <MagneticButton href={flagship.liveUrl} external variant="sky">
              <span>
                {locale === "en" ? "Visit Live Website" : "Saytni Ochish"}
              </span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton href={flagship.caseStudyUrl} variant="primary">
              <span>
                {locale === "en" ? "View Case Study" : "Batafsil Tahlil"}
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={flagship.githubUrl}
              external
              variant="secondary"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>{locale === "en" ? "View GitHub" : "GitHub Kodi"}</span>
            </MagneticButton>
          </div>

          {/* Verified Metrics Grid */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {flagship.metrics.map((metric) => (
                <div
                  key={metric.label.en}
                  className="p-4 sm:p-5 rounded-2xl bg-obsidian/80 border border-hairline space-y-1.5"
                >
                  <p className="font-serif text-3xl sm:text-4xl font-light text-ivory tabular-nums leading-none">
                    {metric.value}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-sky-400 pt-1">
                    {metric.label[locale]}
                  </p>
                  <p className="text-xs text-muted leading-snug font-light">
                    {metric.note[locale]}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-mono text-[11px] text-subtle leading-relaxed px-1">
              {flagship.metricsDisclaimer[locale]}
            </p>
          </div>

          {/* Problem / Solution & Contribution Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 sm:p-6 rounded-2xl bg-obsidian/70 border border-hairline space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                  {locale === "en" ? "PROBLEM" : "MUAMMO"}
                </span>
                <p className="text-muted text-sm leading-relaxed font-light">
                  {flagship.problem[locale]}
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-obsidian/70 border border-sky-400/25 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400">
                  {locale === "en" ? "SOLUTION" : "YECHIM"}
                </span>
                <p className="text-ivory/90 text-sm leading-relaxed font-light">
                  {flagship.solution[locale]}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-obsidian/70 border border-hairline space-y-4">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                  {locale === "en" ? "MY CONTRIBUTION" : "MENING HISSAM"}
                </span>
                <span className="font-mono text-[10px] text-sky-400">
                  {locale === "en" ? "END-TO-END" : "TO‘LIQ IJRO"}
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-muted font-light">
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
            </div>
          </div>

          {/* Features & Tech Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-hairline">
            <div className="lg:col-span-8 space-y-4 pt-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400 block">
                {locale === "en"
                  ? "PLATFORM CAPABILITIES (13 VERIFIED MODULES)"
                  : "ASOSIY IMKONIYATLAR (13 TA MODUL)"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {flagship.features.map((feat) => (
                  <div
                    key={feat.label.en}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-obsidian/70 border border-hairline text-xs text-ivory/90"
                  >
                    <FeatureIcon icon={feat.icon} />
                    <span className="leading-tight">{feat.label[locale]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4 pt-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold block">
                {locale === "en"
                  ? "TECHNOLOGY STACK"
                  : "TEXNOLOGIK STEK"}
              </span>
              <div className="flex flex-wrap gap-2">
                {flagship.stack.map((tech, idx) => (
                  <span
                    key={tech}
                    className={`px-3 py-1.5 rounded-full font-mono text-xs border ${
                      idx < 4
                        ? "bg-sky-500/10 border-sky-400/40 text-ivory"
                        : "bg-obsidian/80 border-hairline text-ivory/85"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-hairline space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                  <Layers className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>
                    {locale === "en"
                      ? "4-layer architecture · 4 milestone releases"
                      : "4 qatlamli arxitektura · 4 rivojlanish bosqichi"}
                  </span>
                </div>
                <Link
                  href={flagship.caseStudyUrl}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <span>
                    {locale === "en"
                      ? "Inspect Architecture, Challenges & Timeline"
                      : "Arxitektura, Muammolar va Bosqichlarni Ko‘rish"}
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </SpotlightSurface>
      </div>
    </section>
  );
}
