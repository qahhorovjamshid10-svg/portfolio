"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePortfolio } from "./PortfolioProvider";

export type MagneticButtonVariant =
  | "primary"
  | "secondary"
  | "cellix"
  | "sky"
  | "coral"
  | "ghost";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: MagneticButtonVariant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
}

export function MagneticButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const { reducedMotion } = usePortfolio();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsDesktopPointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktopPointer(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !isDesktopPointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.16;
    const deltaY = (e.clientY - centerY) * 0.16;
    setOffset({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses: Record<MagneticButtonVariant, string> = {
    primary:
      "bg-gold text-obsidian border border-gold hover:bg-gold-light font-semibold shadow-[0_10px_30px_rgba(222,192,138,0.18)]",
    secondary:
      "bg-white/[0.04] backdrop-blur-md text-ivory border border-white/15 hover:border-gold/60 hover:text-gold",
    cellix:
      "bg-cellix-red/15 backdrop-blur-md text-ivory border border-cellix-red/55 hover:bg-cellix-red hover:text-obsidian hover:border-cellix-red font-semibold",
    sky:
      "bg-sky-500/15 backdrop-blur-md text-ivory border border-sky-400/55 hover:bg-sky-400 hover:text-obsidian hover:border-sky-400 font-semibold",
    coral:
      "bg-rose-500/15 backdrop-blur-md text-ivory border border-rose-400/55 hover:bg-rose-400 hover:text-obsidian hover:border-rose-400 font-semibold",
    ghost:
      "bg-transparent text-muted border border-transparent hover:border-hairline hover:text-ivory",
  };

  const sharedStyles: React.CSSProperties | undefined =
    !reducedMotion && isDesktopPointer
      ? {
          transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
          transition:
            offset.x === 0 && offset.y === 0
              ? "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease"
              : "transform 0.08s linear, background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
        }
      : undefined;

  const combinedClassName = `group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full min-h-[44px] px-6 py-3 text-xs sm:text-[13px] font-sans uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </>
  );

  if (external) {
    return (
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={sharedStyles}
        className={combinedClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={sharedStyles}
      className={combinedClassName}
    >
      {content}
    </Link>
  );
}
