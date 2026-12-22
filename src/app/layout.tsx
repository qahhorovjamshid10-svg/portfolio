import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cormorantGaramond = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jamshid-qahhorov-dev.vercel.app"),
  title: {
    default: "Jamshid Qahhorov — Junior Frontend Developer & Founder of ObhavoGo",
    template: "%s | Jamshid Qahhorov",
  },
  description:
    "Junior Frontend Developer and Founder of ObhavoGo. Building modern, scalable and user-focused digital products with React, Next.js, TypeScript, Tailwind CSS, REST APIs, Firebase, and AI-assisted development.",
  keywords: [
    "Jamshid Qahhorov",
    "Junior Frontend Developer",
    "Frontend Developer",
    "Founder of ObhavoGo",
    "ObhavoGo",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "CELLIX",
    "Tashkent",
    "Uzbekistan",
  ],
  alternates: {
    canonical: "/",
  },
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
    alternateLocale: ["uz_UZ"],
    url: "https://jamshid-qahhorov-dev.vercel.app",
    title: "Jamshid Qahhorov — Junior Frontend Developer & Founder of ObhavoGo",
    description:
      "Building modern, scalable and user-focused digital products with React, TypeScript and AI-assisted development. Creator of ObhavoGo.uz and CELLIX.",
    siteName: "Jamshid Qahhorov Portfolio",
    images: [
      {
        url: "/images/projects/obhavogo-desktop.png",
        width: 1440,
        height: 900,
        alt: "ObhavoGo — Weather Intelligence Platform built by Jamshid Qahhorov",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jamshid Qahhorov — Junior Frontend Developer & Founder of ObhavoGo",
    description:
      "Frontend Developer. Product Builder. Founder of ObhavoGo. React, Next.js, TypeScript, Tailwind CSS, Firebase & AI-assisted development.",
    images: ["/images/projects/obhavogo-desktop.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://jamshid-qahhorov-dev.vercel.app/#person",
      name: "Jamshid Qahhorov",
      jobTitle: "Junior Frontend Developer",
      description:
        "Junior Frontend Developer and Founder of ObhavoGo building modern web applications with React, Next.js, TypeScript, Tailwind CSS, REST APIs, and Firebase.",
      url: "https://jamshid-qahhorov-dev.vercel.app",
      email: "mailto:qahhorovjamshid10@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tashkent",
        addressCountry: "UZ",
      },
      sameAs: [
        "https://github.com/qahhorovjamshid10-svg",
        "https://www.linkedin.com/in/jamshid-qahhorov-295950448",
        "https://t.me/iflxczz",
        "https://obhavogo.uz",
      ],
      knowsAbout: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "REST API",
        "Firebase",
        "Firestore",
        "Git",
        "Technical SEO",
      ],
      knowsLanguage: [
        { "@type": "Language", name: "Uzbek" },
        { "@type": "Language", name: "English" },
        { "@type": "Language", name: "Russian" },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Vatan University",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://jamshid-qahhorov-dev.vercel.app/#website",
      url: "https://jamshid-qahhorov-dev.vercel.app",
      name: "Jamshid Qahhorov — Developer Portfolio",
      description:
        "Personal portfolio of Jamshid Qahhorov, Junior Frontend Developer and Founder of ObhavoGo.",
      inLanguage: ["en", "uz"],
      publisher: {
        "@id": "https://jamshid-qahhorov-dev.vercel.app/#person",
      },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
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
