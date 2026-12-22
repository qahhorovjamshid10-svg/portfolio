"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

export function Navbar() {
  const { locale, setLocale, reducedMotion } = usePortfolio();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>("flagship");

  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) return;
    const ids = portfolioData.navigation.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveNavId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.05, 0.2, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const timer = window.setTimeout(() => {
        mobileCloseRef.current?.focus();
      }, 60);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    menuToggleRef.current?.focus();
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-gold focus:text-obsidian focus:font-sans focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest"
      >
        {locale === "en" ? "Skip to main content" : "Asosiy qismga o‘tish"}
      </a>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled ? "pt-3 sm:pt-4 px-3 sm:px-6" : "pt-0 px-0"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-500 flex items-center justify-between gap-3 ${
            scrolled
              ? "max-w-[82rem] h-16 px-4 sm:px-6 rounded-full bg-surface/85 backdrop-blur-xl border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
              : "max-w-7xl h-20 px-4 sm:px-6 lg:px-8 bg-obsidian/70 backdrop-blur-md border-b border-hairline"
          }`}
        >
          {/* Brand Monogram & Wordmark */}
          <Link
            href="/"
            className="group shrink-0 inline-flex items-center gap-3 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="Jamshid Qahhorov — Home"
          >
            <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-hairline group-hover:border-gold/60 transition-colors font-serif italic text-base font-medium text-ivory">
              JQ<span className="text-gold">.</span>
            </span>
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-sans text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-ivory group-hover:text-gold transition-colors">
                {portfolioData.personal.name}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted hidden sm:inline">
                {portfolioData.personal.title[locale]}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Motion Layout Indicator */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-0.5 bg-white/[0.025] border border-hairline rounded-full p-1 shrink-0"
          >
            {portfolioData.navigation.map((item) => {
              const isActive = isHomePage && activeNavId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative whitespace-nowrap px-3 py-1.5 rounded-full text-[11px] font-sans font-medium uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isActive ? "text-ivory" : "text-muted hover:text-ivory"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-gold/30"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label[locale]}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Locale Pill, CV, Contact */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-full bg-card/90 border border-hairline p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`min-h-[30px] px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  locale === "en"
                    ? "bg-gold text-obsidian font-semibold"
                    : "text-muted hover:text-ivory"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("uz")}
                aria-pressed={locale === "uz"}
                className={`min-h-[30px] px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  locale === "uz"
                    ? "bg-gold text-obsidian font-semibold"
                    : "text-muted hover:text-ivory"
                }`}
              >
                UZ
              </button>
            </div>

            <a
              href={portfolioData.personal.cvPdfUrl}
              download={portfolioData.personal.cvDownloadName}
              title={locale === "en" ? "Download CV (PDF)" : "CV Yuklab Olish (PDF)"}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full bg-card/80 border border-hairline hover:border-gold/50 text-[11px] font-sans uppercase tracking-[0.12em] text-ivory hover:text-gold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>CV</span>
            </a>

            <Link
              href="/#contact"
              className="hidden md:inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-full bg-gold text-obsidian hover:bg-gold-light text-[11px] font-sans font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>{locale === "en" ? "Contact" : "Aloqa"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-curtain"
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-card border border-hairline text-ivory hover:border-gold hover:text-gold transition-colors"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Velvet Curtain Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-curtain"
            role="dialog"
            aria-modal="true"
            aria-label={locale === "en" ? "Navigation menu" : "Sayt menyusi"}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] xl:hidden bg-obsidian/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-6 border-b border-hairline">
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-gold/40 font-serif italic text-base text-ivory">
                  JQ<span className="text-gold">.</span>
                </span>
                <span className="font-sans text-xs uppercase tracking-[0.16em] text-muted">
                  {portfolioData.personal.name}
                </span>
              </div>

              <button
                ref={mobileCloseRef}
                type="button"
                onClick={closeMobileMenu}
                aria-label={locale === "en" ? "Close menu" : "Menyuni yopish"}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-card border border-hairline text-ivory hover:border-gold hover:text-gold transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="my-auto py-8 flex flex-col gap-2">
              {portfolioData.navigation.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: reducedMotion ? 0 : idx * 0.04,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-baseline justify-between py-3 border-b border-hairline/70 hover:border-gold/50 transition-colors"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-gold/75">
                        {item.index}
                      </span>
                      <span className="font-serif text-3xl sm:text-4xl font-light text-ivory group-hover:text-gold transition-colors">
                        {item.label[locale]}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-gold transition-colors" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
              <a
                href={portfolioData.personal.cvPdfUrl}
                download={portfolioData.personal.cvDownloadName}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-card border border-hairline text-xs font-sans uppercase tracking-[0.14em] text-ivory hover:border-gold"
              >
                <FileText className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>
                  {locale === "en" ? "Download CV (PDF)" : "CV Yuklab Olish"}
                </span>
              </a>

              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-obsidian text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <span>{locale === "en" ? "Contact Me" : "Bog‘lanish"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
