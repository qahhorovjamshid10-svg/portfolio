"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

const SECTION_IDS = [
  "hero",
  "flagship",
  "about",
  "projects",
  "skills",
  "experience",
  "education",
  "languages",
  "contact",
] as const;

export function ScrollProgressRail() {
  const { locale, reducedMotion } = usePortfolio();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [supportsCssScrollTimeline, setSupportsCssScrollTimeline] =
    useState(true);
  const [activeSection, setActiveSection] = useState<string>("hero");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (typeof window !== "undefined" && typeof CSS !== "undefined") {
      const supported = CSS.supports(
        "(animation-timeline: scroll()) and (animation-range: 0% 100%)"
      );
      setSupportsCssScrollTimeline(supported);
    }
  }, []);

  useEffect(() => {
    if (!isHomePage) return;

    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage]);

  const chapterItems = [
    {
      id: "hero",
      index: "00",
      label: { en: "Intro", uz: "Kirish" },
      href: "#hero",
    },
    ...portfolioData.navigation,
  ];

  return (
    <>
      {/* Top 2px Champagne Scroll Progress Beam */}
      {!reducedMotion &&
        (supportsCssScrollTimeline ? (
          <div
            aria-hidden="true"
            className="css-scroll-progress fixed top-0 left-0 right-0 z-[70] h-[2px] bg-gradient-to-r from-gold/60 via-gold to-gold-light pointer-events-none"
          />
        ) : (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
            className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-gradient-to-r from-gold/60 via-gold to-gold-light pointer-events-none"
          />
        ))}

      {/* Right-Edge Minimal Vertical Chapter Rail (Home Ultrawide Only) */}
      {isHomePage && (
        <aside
          aria-label={
            locale === "en" ? "Section chapter indicator" : "Bo‘limlar indikatori"
          }
          className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
        >
          {chapterItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-label={`${item.index} ${item.label[locale]}`}
                aria-current={isActive ? "location" : undefined}
                className="group relative flex items-center gap-3 py-1 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
              >
                <span
                  className={`font-sans text-[10px] uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? "opacity-100 translate-x-0 text-gold"
                      : "opacity-0 translate-x-2 text-muted group-hover:opacity-100 group-hover:translate-x-0"
                  }`}
                >
                  {item.label[locale]}
                </span>
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-gold shadow-[0_0_12px_rgba(222,192,138,0.6)]"
                      : "w-3 bg-ivory/25 group-hover:w-5 group-hover:bg-ivory/60"
                  }`}
                />
              </a>
            );
          })}
        </aside>
      )}
    </>
  );
}
