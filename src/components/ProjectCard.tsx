"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Gamepad2,
  Github,
  Globe,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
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
    statusPill: string;
    statusDot: string;
    captionLink: string;
    highlightPill: string;
  }
> = {
  cellix: {
    statusPill: "bg-cellix-red/10 border-cellix-red/40 text-cellix-red",
    statusDot: "bg-cellix-red",
    captionLink: "text-cellix-red",
    highlightPill: "bg-cellix-red/10 border-cellix-red/40 text-ivory",
  },
  sky: {
    statusPill: "bg-sky-500/10 border-sky-400/40 text-sky-400",
    statusDot: "bg-sky-400",
    captionLink: "text-sky-400",
    highlightPill: "bg-sky-500/10 border-sky-400/40 text-ivory",
  },
  gold: {
    statusPill: "bg-gold/10 border-gold/40 text-gold",
    statusDot: "bg-gold",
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
  const color =
    accent === "cellix"
      ? "text-cellix-red"
      : accent === "sky"
        ? "text-sky-400"
        : "text-gold";
  const cls = `w-4 h-4 shrink-0 mt-0.5 ${color}`;

  switch (icon) {
    case "gamepad":
      return <Gamepad2 className={cls} aria-hidden="true" />;
    case "cpu":
      return <Cpu className="w-4 h-4 shrink-0 mt-0.5 text-gold" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className="w-4 h-4 shrink-0 mt-0.5 text-gold" aria-hidden="true" />;
    case "send":
      return <Send className="w-4 h-4 shrink-0 mt-0.5 text-gold" aria-hidden="true" />;
    case "sparkles":
    default:
      return <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-gold" aria-hidden="true" />;
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { locale } = usePortfolio();
  const styles = ACCENT_STYLE_MAP[project.accentTheme];
  const heroScreen = project.previewScreens[0];

  return (
    <article
      aria-labelledby={`project-title-${project.id}`}
      className="relative flex w-full"
    >
      <SpotlightSurface
        accent={project.accentTheme}
        rounded="3xl"
        className="w-full h-full p-5 sm:p-7 flex flex-col justify-between gap-6"
      >
        <div className="space-y-5">
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-hairline">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-serif italic text-lg text-gold">
                {project.index}.
              </span>
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-wider ${styles.statusPill}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${styles.statusDot}`} />
                {project.status[locale]}
              </span>
            </div>

            <span className="font-mono text-[11px] text-subtle">
              {project.period[locale]}
            </span>
          </div>

          {/* Optional Preview Graphic (CELLIX only — keeps tertiary portfolio compact) */}
          {heroScreen && (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#07070C] border border-hairline">
              <Image
                src={heroScreen.imagePath}
                alt={`${project.title} — ${heroScreen.label.en}`}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-contain"
              />
            </div>
          )}

          {/* Heading & Role */}
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {project.category[locale]} · {project.role[locale]}
            </p>
            <h3
              id={`project-title-${project.id}`}
              className="font-serif text-2xl sm:text-3xl font-light text-ivory leading-[1.12]"
            >
              {project.title}
            </h3>
            <p className="font-mono text-[11px] text-gold uppercase tracking-[0.12em]">
              {project.subtitle[locale]}
            </p>
          </div>

          <p className="text-muted text-sm leading-relaxed font-light">
            {project.summary[locale]}
          </p>

          {/* Compact Key Highlights */}
          <ul className="space-y-2.5 text-xs sm:text-[13px] text-muted pt-1">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <HighlightIcon
                  icon={item.icon}
                  accent={project.accentTheme}
                />
                <span className="leading-snug">
                  <strong className="text-ivory font-medium">
                    {item.title[locale]}:
                  </strong>{" "}
                  {item.detail[locale]}
                </span>
              </li>
            ))}
          </ul>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.fullStack.map((tech, idx) => (
              <span
                key={tech}
                className={`px-3 py-1 rounded-full text-[11px] font-mono border ${
                  idx < 2
                    ? styles.highlightPill
                    : "bg-obsidian/80 border-hairline text-ivory/85"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-2.5">
          <MagneticButton
            href={project.liveUrl}
            external
            variant={
              project.accentTheme === "gold" ? "primary" : project.accentTheme
            }
          >
            <span>
              {project.id === "developer-portfolio"
                ? locale === "en"
                  ? "Live Site"
                  : "Jonli Sayt"
                : "Live Demo"}
            </span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </MagneticButton>

          {project.caseStudyUrl && (
            <Link
              href={project.caseStudyUrl}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full bg-obsidian border border-hairline hover:border-gold text-xs font-mono uppercase tracking-[0.12em] text-gold transition-colors"
            >
              <span>{locale === "en" ? "Case Study" : "Batafsil"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full bg-obsidian border border-hairline hover:border-gold/60 text-xs font-mono uppercase tracking-[0.12em] text-ivory hover:text-gold transition-colors"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </SpotlightSurface>
    </article>
  );
}
