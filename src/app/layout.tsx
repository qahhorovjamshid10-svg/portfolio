import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Jamshid Qahhorov — Front-End Developer",
    template: "%s | Jamshid Qahhorov",
  },
  description:
    "Personal portfolio of Jamshid Qahhorov, Front-End Developer specializing in React.js, JavaScript, TypeScript, Tailwind CSS, responsive user interfaces, REST APIs, and interactive web applications including CELLIX, ObhavoGo, and MyPCstore.",
  keywords: [
    "Jamshid Qahhorov",
    "Front-End Developer",
    "React Developer",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "CELLIX",
    "ObhavoGo",
    "MyPCstore",
    "Tashkent Frontend Developer",
  ],
  authors: [
    {
      name: "Jamshid Qahhorov",
      url: "https://github.com/qahhorovjamshid10-svg",
    },
  ],
  creator: "Jamshid Qahhorov",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Jamshid Qahhorov — Front-End Developer",
    description:
      "I build modern, interactive web experiences with a focus on thoughtful interfaces, performance, and maintainable code. Creator of CELLIX, ObhavoGo, and MyPCstore.",
    siteName: "Jamshid Qahhorov Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jamshid Qahhorov — Front-End Developer",
    description:
      "Front-End Developer specializing in React.js, TypeScript, Tailwind CSS, and interactive web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-obsidian text-ivory min-h-screen flex flex-col selection:bg-gold/25 selection:text-ivory">
        <PortfolioProvider>
          <div className="atelier-grain" aria-hidden="true" />
          <ScrollProgressRail />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </PortfolioProvider>
      </body>
    </html>
  );
}
