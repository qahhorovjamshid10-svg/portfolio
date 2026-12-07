"use client";

import React, { useRef, useEffect } from "react";
import { usePortfolio } from "./PortfolioProvider";

export type SpotlightAccent = "gold" | "cellix" | "sky" | "coral" | "neutral";

interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  accent?: SpotlightAccent;
  rounded?: "2xl" | "3xl";
}

export function SpotlightSurface({
  children,
  className = "",
  accent = "gold",
  rounded = "2xl",
}: SpotlightSurfaceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const canHoverRef = useRef(false);
  const { reducedMotion } = usePortfolio();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    canHoverRef.current = mq.matches && !reducedMotion;

    const handleMq = (e: MediaQueryListEvent) => {
      canHoverRef.current = e.matches && !reducedMotion;
    };
    mq.addEventListener("change", handleMq);

    const el = containerRef.current;
    let resizeObserver: ResizeObserver | null = null;
    if (el) {
      rectRef.current = el.getBoundingClientRect();
      resizeObserver = new ResizeObserver(() => {
        if (containerRef.current) {
          rectRef.current = containerRef.current.getBoundingClientRect();
        }
      });
      resizeObserver.observe(el);
    }

    return () => {
      mq.removeEventListener("change", handleMq);
      resizeObserver?.disconnect();
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverRef.current || !containerRef.current) return;
    const rect = rectRef.current ?? containerRef.current.getBoundingClientRect();
    rectRef.current = rect;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty("--mx", `${x.toFixed(1)}px`);
    containerRef.current.style.setProperty("--my", `${y.toFixed(1)}px`);
  };

  const handlePointerEnter = () => {
    if (containerRef.current) {
      rectRef.current = containerRef.current.getBoundingClientRect();
    }
  };

  const roundedClass = rounded === "3xl" ? "rounded-3xl" : "rounded-2xl";

  const glowColorMap: Record<SpotlightAccent, string> = {
    cellix: "rgba(255, 46, 84, 0.14)",
    sky: "rgba(56, 189, 248, 0.14)",
    coral: "rgba(240, 100, 100, 0.14)",
    neutral: "rgba(247, 244, 237, 0.08)",
    gold: "rgba(222, 192, 138, 0.14)",
  };

  const hairlineMap: Record<SpotlightAccent, string> = {
    cellix: "via-cellix-red/40",
    sky: "via-sky-400/40",
    coral: "via-rose-400/40",
    neutral: "via-gold/30",
    gold: "via-gold/35",
  };

  const borderHoverMap: Record<SpotlightAccent, string> = {
    cellix: "hover:border-cellix-red/40",
    sky: "hover:border-sky-400/40",
    coral: "hover:border-rose-400/40",
    neutral: "hover:border-gold/40",
    gold: "hover:border-gold/40",
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      className={`atelier-surface group relative overflow-hidden ${roundedClass} bg-surface/85 backdrop-blur-md border border-hairline ${borderHoverMap[accent]} transition-colors duration-300 ${className}`}
    >
      {/* Top hairline specular highlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${hairlineMap[accent]} to-transparent`}
      />

      {/* Pointer-tracked radial sheen (purely decorative, non-blocking) */}
      <div
        aria-hidden="true"
        className="atelier-sheen pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), ${glowColorMap[accent]}, transparent 45%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
