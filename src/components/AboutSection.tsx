"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { SpotlightSurface } from "./SpotlightSurface";

function ScrubWord({
  word,
  range,
  progress,
  reducedMotion,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  if (reducedMotion) {
    return <span className="inline-block mr-[0.28em] text-ivory">{word}</span>;
  }

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block mr-[0.28em] text-ivory will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

export function AboutSection() {
  const { locale, reducedMotion } = usePortfolio();
  const { personal } = portfolioData;
  const statementRef = useRef<HTMLParagraphElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.88", "end 0.45"],
  });

  const leadText = personal.summary[locale];
  const words = leadText.split(/\s+/);

  const facts = [
    {
      label: { en: "ROLE", uz: "LAVOZIM" },
      value: personal.title,
    },
    {
      label: { en: "PRODUCT", uz: "ASOSIY LOYIHA" },
      value: {
        en: "Founder of ObhavoGo (obhavogo.uz)",
        uz: "ObhavoGo Asoschisi (obhavogo.uz)",
      },
    },
    {
      label: { en: "INTERNSHIP", uz: "AMALIYOT" },
      value: {
        en: "OSG — Frontend Developer Intern",
        uz: "OSG — Frontend Developer Intern",
      },
    },
    {
      label: { en: "EDUCATION", uz: "TA’LIM" },
      value: {
        en: "Vatan University · Software Engineering",
        uz: "Vatan University · Dasturiy Injinering",
      },
    },
    {
      label: { en: "LOCATION", uz: "MANZIL" },
      value: personal.location,
    },
  ];

  const pillars = [
    {
      index: "01",
      title: {
        en: "Clean, Responsive Frontend Interfaces",
        uz: "Toza va Moslashuvchan Frontend Interfeyslar",
      },
      description: {
        en: "Building reliable React, Next.js, TypeScript, and Tailwind CSS interfaces that stay legible, fast, and accessible across mobile, tablet, and desktop screens.",
        uz: "React, Next.js, TypeScript va Tailwind CSS yordamida mobil, planshet va desktop qurilmalarda tez hamda qulay ishlaydigan interfeyslar yaratish.",
      },
    },
    {
      index: "02",
      title: {
        en: "Product Ownership & Practical Integration",
        uz: "Mahsulot Yaratish va Amaliy Integratsiya",
      },
      description: {
        en: "From founding ObhavoGo.uz to building CELLIX, I connect frontend UIs with REST APIs, Firebase/Firestore, PWA offline layers, Telegram APIs, and technical SEO pipelines.",
        uz: "ObhavoGo.uz va CELLIX loyihalarida frontend qismni REST API, Firebase/Firestore, PWA, Telegram API va texnik SEO bilan bog‘lash bo‘yicha amaliy tajriba.",
      },
    },
    {
      index: "03",
      title: {
        en: "AI-Assisted Workflow, Human Quality Control",
        uz: "AI Yordamida Tezlik, Mustaqil Sifat Nazorati",
      },
      description: {
        en: "Using AI tools to speed up prototyping, debugging, and automated testing—while reviewing architecture, code readability, and edge cases personally.",
        uz: "AI vositalarini tezkor prototiplash, debugging va testlashda samaradorlik vositasi sifatida qo‘llab, arxitektura va sifat nazoratini mustaqil olib boraman.",
      },
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-32 bg-obsidian border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-8">
            <SectionHeader
              eyebrow={
                locale === "en" ? "02 · ABOUT ME" : "02 · MEN HAQIMDA"
              }
              title={
                locale === "en" ? "Profile & Focus" : "Profil va Yo‘nalish"
              }
              rightMeta={
                locale === "en"
                  ? "JUNIOR FRONTEND DEVELOPER"
                  : "JUNIOR FRONTEND DEVELOPER"
              }
            />

            {/* Verified CV Facts Table */}
            <div className="divide-y divide-hairline border-y border-hairline">
              {facts.map((fact) => (
                <div
                  key={fact.label.en}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                    {fact.label[locale]}
                  </span>
                  <span className="font-sans text-sm font-medium text-ivory sm:text-right">
                    {fact.value[locale]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Flowing Narrative & Pillar Cards */}
          <div className="lg:col-span-7 space-y-10 lg:pt-4">
            {/* Scroll-Scrubbed Word Illumination Summary */}
            <p
              ref={statementRef}
              id="about-heading"
              className="relative font-serif text-2xl sm:text-3xl md:text-[2.1rem] font-light leading-[1.36] tracking-editorial"
            >
              {words.map((word, index) => {
                const start = (index / words.length) * 0.82;
                const end = Math.min(1, start + 0.18);
                return (
                  <ScrubWord
                    key={`${locale}-${index}`}
                    word={word}
                    range={[start, end]}
                    progress={scrollYProgress}
                    reducedMotion={reducedMotion}
                  />
                );
              })}
            </p>

            {/* 3 Practical Engineering Pillars */}
            <div className="space-y-4 pt-2">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.index}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : index * 0.08,
                  }}
                >
                  <SpotlightSurface
                    accent="gold"
                    rounded="2xl"
                    className="p-6 sm:p-7"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                      <span className="font-serif italic text-3xl text-gold/80 leading-none shrink-0">
                        {pillar.index}.
                      </span>
                      <div className="space-y-2">
                        <h3 className="font-sans text-base sm:text-lg font-semibold text-ivory">
                          {pillar.title[locale]}
                        </h3>
                        <p className="text-muted text-sm leading-relaxed font-light">
                          {pillar.description[locale]}
                        </p>
                      </div>
                    </div>
                  </SpotlightSurface>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
