import type { Metadata } from "next";
import React from "react";
import { ObhavoCaseStudyClient } from "@/components/ObhavoCaseStudyClient";

export const metadata: Metadata = {
  title: "ObhavoGo — Weather Intelligence Platform Case Study",
  description:
    "Detailed technical case study of ObhavoGo.uz, an independent weather intelligence platform founded and built by Jamshid Qahhorov with React, TypeScript, Vite, Tailwind CSS, Firebase, Firestore, Open-Meteo API, PWA, Telegram Mini App, and Technical SEO.",
  alternates: {
    canonical: "/projects/obhavogo",
  },
  openGraph: {
    title: "ObhavoGo — Case Study | Jamshid Qahhorov",
    description:
      "Independent Weather Intelligence Platform for 310 Uzbekistan locations featuring radar, AQI, AI assistant, PWA, Telegram Mini App, Admin 2.0, and Technical SEO.",
    images: [
      {
        url: "/images/projects/obhavogo-desktop.png",
        width: 1440,
        height: 900,
        alt: "ObhavoGo live production desktop weather dashboard",
      },
    ],
  },
};

export default function ObhavoCaseStudyPage() {
  return <ObhavoCaseStudyClient />;
}
