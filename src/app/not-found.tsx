import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 bg-obsidian text-ivory">
      <div className="max-w-lg w-full p-8 sm:p-12 rounded-3xl bg-surface/90 border border-hairline space-y-6 text-center backdrop-blur-xl">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold">
          404 · Route Not Found
        </span>
        <h1 className="font-serif italic text-4xl sm:text-5xl font-light text-ivory">
          Page Not Found
        </h1>
        <p className="text-muted text-sm leading-relaxed">
          The requested page does not exist. Return to the main portfolio or explore the CELLIX engineering case study.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-obsidian hover:bg-gold-light text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <Link
            href="/projects/cellix"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-hairline hover:border-cellix-red/60 text-ivory text-xs uppercase tracking-[0.14em] transition-colors"
          >
            <span>CELLIX Case Study</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
