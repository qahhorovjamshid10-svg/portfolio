import type { Metadata } from "next";
import React from "react";
import { CellixCaseStudyClient } from "@/components/CellixCaseStudyClient";

export const metadata: Metadata = {
  title: "CELLIX — Cyberpunk Browser Game Case Study",
  description:
    "Project case study of CELLIX by Jamshid Qahhorov: 2D Cyberpunk Action Roguelite browser game built with Next.js, React, TypeScript, Phaser, Prisma, WebSocket, and Tailwind CSS.",
  alternates: {
    canonical: "/projects/cellix",
  },
  openGraph: {
    title: "CELLIX — Case Study | Jamshid Qahhorov",
    description:
      "2D Cyberpunk Action Roguelite browser game platform built with Next.js, React, TypeScript, Phaser, Prisma, WebSocket, and Tailwind CSS.",
  },
};

export default function CellixCaseStudyPage() {
  return <CellixCaseStudyClient />;
}
