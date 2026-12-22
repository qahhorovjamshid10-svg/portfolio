export type Locale = "en" | "uz";

export interface NavItem {
  id: string;
  label: Record<Locale, string>;
  href: string;
  index: string;
}

export interface ProjectMode {
  name: string;
  tag: string;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export interface MutationTier {
  rarity: string;
  probability: string;
  accentColor: string;
  examples: string[];
}

export interface ArchitectureLayer {
  code: string;
  title: Record<Locale, string>;
  stack: string[];
  description: Record<Locale, string>;
}

export interface ApiEndpointSpec {
  method: "GET" | "POST" | "PUT";
  path: string;
  domain: string;
  description: Record<Locale, string>;
}

export type ProjectAccentTheme = "cellix" | "sky" | "gold";

export type ProjectHighlightIcon =
  | "gamepad"
  | "cpu"
  | "sparkles"
  | "shield"
  | "cloud"
  | "radar"
  | "globe"
  | "layers"
  | "gauge"
  | "map"
  | "layout"
  | "send"
  | "activity"
  | "search"
  | "smartphone";

export interface ProjectHighlight {
  icon: ProjectHighlightIcon;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface FlagshipMetric {
  value: string;
  label: Record<Locale, string>;
  note: Record<Locale, string>;
}

export interface FlagshipFeature {
  icon: ProjectHighlightIcon;
  label: Record<Locale, string>;
  status: "live" | "active";
}

export interface TimelineItem {
  date: Record<Locale, string>;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface FlagshipProjectData {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  role: Record<Locale, string>;
  status: Record<Locale, string>;
  type: Record<Locale, string>;
  started: Record<Locale, string>;
  liveUrl: string;
  githubUrl: string;
  caseStudyUrl: string;
  logoPath: string;
  desktopScreenshot: string;
  mobileScreenshot: string;
  overview: Record<Locale, string>;
  problem: Record<Locale, string>;
  solution: Record<Locale, string>;
  contribution: Record<Locale, string[]>;
  stack: string[];
  metrics: FlagshipMetric[];
  metricsDisclaimer: Record<Locale, string>;
  features: FlagshipFeature[];
  technicalChallenges: {
    title: Record<Locale, string>;
    detail: Record<Locale, string>;
  }[];
  architectureLayers: ArchitectureLayer[];
  timeline: TimelineItem[];
}

export interface ProjectData {
  id: string;
  slug: string;
  index: string;
  featured: boolean;
  accentTheme: ProjectAccentTheme;
  title: string;
  shortTitle: string;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  category: Record<Locale, string>;
  year: string;
  status: Record<Locale, string>;
  summary: Record<Locale, string>;
  extendedOverview: Record<Locale, string[]>;
  liveUrl: string;
  githubUrl: string;
  caseStudyUrl?: string;
  accentHex: string;
  primaryStack: string[];
  fullStack: string[];
  highlights: ProjectHighlight[];
  previewScreens: {
    id: string;
    label: Record<Locale, string>;
    route: string;
    imagePath: string;
    caption: Record<Locale, string>;
  }[];
  architectureLayers?: ArchitectureLayer[];
  gameModes?: ProjectMode[];
  mutationTiers?: MutationTier[];
  mutationCombos?: {
    name: string;
    recipe: string;
    effect: Record<Locale, string>;
  }[];
  securityHighlights?: {
    title: Record<Locale, string>;
    detail: Record<Locale, string>;
  }[];
  databaseModels?: {
    model: string;
    purpose: Record<Locale, string>;
  }[];
  apiEndpoints?: ApiEndpointSpec[];
}

export interface SkillGroup {
  id: string;
  index: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  skills: string[];
  note?: Record<Locale, string>;
}

export interface ExperienceItem {
  id: string;
  index: string;
  kind: "internship" | "product";
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  organization: Record<Locale, string>;
  location: Record<Locale, string>;
  type: Record<Locale, string>;
  summary: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  technologies: string[];
}

export interface EducationItem {
  id: string;
  index: string;
  institution: string;
  program: Record<Locale, string>;
  period: Record<Locale, string>;
  status: Record<Locale, string>;
  description: Record<Locale, string>;
}

export interface LanguageItem {
  id: string;
  language: Record<Locale, string>;
  nativeName: string;
  levelCode: string;
  levelLabel: Record<Locale, string>;
  note: Record<Locale, string>;
}

export const portfolioData = {
  personal: {
    name: "Jamshid Qahhorov",
    monogram: "JQ.",
    title: {
      en: "Junior Frontend Developer",
      uz: "Junior Frontend Developer",
    },
    secondaryRole: {
      en: "Founder of ObhavoGo",
      uz: "ObhavoGo Asoschisi",
    },
    heroHeadline: {
      en: "Frontend Developer. Product Builder. Founder of ObhavoGo.",
      uz: "Frontend Developer. Product Builder. ObhavoGo Asoschisi.",
    },
    heroSubtitle: {
      en: "Building modern, scalable and user-focused digital products with React, TypeScript and AI-assisted development.",
      uz: "React, TypeScript va AI yordamida zamonaviy, kengaytiriladigan va foydalanuvchiga yo‘naltirilgan raqamli mahsulotlar yarataman.",
    },
    summary: {
      en: "I am a Junior Frontend Developer working with React, Next.js, JavaScript, TypeScript, Tailwind CSS, REST APIs, Firebase, and Git. I use AI tools to accelerate engineering workflows while keeping code clean and maintainable. I have hands-on experience founding and building ObhavoGo.uz and developing CELLIX, and I can contribute to a team through reliable web interfaces and practical problem-solving.",
      uz: "Men Junior Frontend Developerman. React, Next.js, JavaScript, TypeScript, Tailwind CSS, REST API, Firebase va Git bilan ishlayman. AI vositalari yordamida ish jarayonlarini tezlashtira olaman. ObhavoGo.uz va CELLIX loyihalarini yaratish bo‘yicha amaliy tajribam bor. Jamoaga sifatli web-interfeyslar yaratish va texnik muammolarni hal qilish orqali hissa qo‘sha olaman.",
    },
    location: {
      en: "Tashkent, Uzbekistan",
      uz: "Toshkent, O‘zbekiston",
    },
    productionUrl: "https://jamshid-qahhorov-dev.vercel.app",
    timezone: "UTC+05:00",
    email: "qahhorovjamshid10@gmail.com",
    phone: "+998 88 300 47 95",
    phoneHref: "tel:+998883004795",
    githubUrl: "https://github.com/qahhorovjamshid10-svg",
    githubHandle: "qahhorovjamshid10-svg",
    linkedinUrl: "https://www.linkedin.com/in/jamshid-qahhorov-295950448",
    linkedinHandle: "jamshid-qahhorov",
    telegramUrl: "https://t.me/iflxczz",
    telegramHandle: "@iflxczz",
    cvPdfUrl: "/Jamshid_Qahhorov_CV.pdf",
    cvDownloadName: "Qahhorov_Jamshid_CV.pdf",
    professionalFocus: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "Firebase",
      "Git",
    ],
    marqueeTechnologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "Firebase",
      "Firestore",
      "PHP",
      "Laravel",
      "Vite",
      "PWA",
      "Technical SEO",
      "Telegram API",
      "Git & GitHub",
      "AI-Assisted Development",
    ],
  },

  navigation: [
    {
      id: "flagship",
      index: "01",
      label: { en: "ObhavoGo", uz: "ObhavoGo" },
      href: "/#flagship",
    },
    {
      id: "about",
      index: "02",
      label: { en: "About", uz: "Men haqimda" },
      href: "/#about",
    },
    {
      id: "projects",
      index: "03",
      label: { en: "Projects", uz: "Loyihalar" },
      href: "/#projects",
    },
    {
      id: "skills",
      index: "04",
      label: { en: "Skills", uz: "Ko‘nikmalar" },
      href: "/#skills",
    },
    {
      id: "experience",
      index: "05",
      label: { en: "Experience", uz: "Tajriba" },
      href: "/#experience",
    },
    {
      id: "education",
      index: "06",
      label: { en: "Education", uz: "Ta’lim" },
      href: "/#education",
    },
    {
      id: "contact",
      index: "07",
      label: { en: "Contact", uz: "Aloqa" },
      href: "/#contact",
    },
  ] satisfies NavItem[],

  flagship: {
    id: "obhavogo",
    slug: "obhavogo",
    title: "ObhavoGo — Weather Intelligence Platform",
    shortTitle: "ObhavoGo",
    role: {
      en: "Founder & Developer",
      uz: "Asoschi va Dasturchi",
    },
    status: {
      en: "Active Development",
      uz: "Faol Rivojlanishda",
    },
    type: {
      en: "Independent Product / Startup Project",
      uz: "Mustaqil Mahsulot / Startup Loyiha",
    },
    started: {
      en: "December 2026 — Present",
      uz: "Dekabr 2026 — Hozirgi kunga",
    },
    liveUrl: "https://obhavogo.uz",
    githubUrl: "https://github.com/qahhorovjamshid10-svg/obhavogo",
    caseStudyUrl: "/projects/obhavogo",
    logoPath: "/images/projects/obhavogo-logo.svg",
    desktopScreenshot: "/images/projects/obhavogo-desktop.png",
    mobileScreenshot: "/images/projects/obhavogo-mobile.png",
    overview: {
      en: "ObhavoGo is an independent weather intelligence platform built to deliver localized forecasts, atmospheric radar, air quality telemetry, and AI-powered climate guidance for users across Uzbekistan.",
      uz: "ObhavoGo — O‘zbekiston bo‘ylab foydalanuvchilarga mahalliy ob-havo prognozlari, atmosfera radari, havo sifati (AQI) va AI asosidagi maslahatlarni taqdim etuvchi mustaqil raqamli platforma.",
    },
    problem: {
      en: "Most weather apps offer generic city-level numbers without localized Uzbek district coverage, trilingual UX, air-quality context, or seamless Telegram access.",
      uz: "Aksariyat ob-havo ilovalari O‘zbekistonning tuman va qishloqlarini to‘liq qamrab olmaydi, uch tilli (UZ/RU/EN) interfeys, havo sifati (AQI) tahlili va Telegram integratsiyasini bir joyda taqdim etmaydi.",
    },
    solution: {
      en: "I architected and launched obhavogo.uz around a verified 310-location Uzbekistan catalog (cities, districts & regions), real-time Open-Meteo & AQI fusion, multi-layer radar, Gemini-powered ObhavoGO AI assistant, installable PWA, Telegram Mini App/bot webhook, and a 9-module Admin 2.0 operations console.",
      uz: "O‘zbekistonning rasmiy manbalarga asoslangan 310 ta hududiy katalogi, real-vaqt Open-Meteo va AQI integratsiyasi, ko‘p qatlamli radar, ObhavoGO AI yordamchisi, PWA, Telegram Mini App/bot va 9 bo‘limli Admin 2.0 boshqaruv paneliga ega yagona obhavogo.uz platformasini yaratdim.",
    },
    contribution: {
      en: [
        "Product vision, UI/UX design system, responsive dark/light glass interface, and trilingual (UZ/RU/EN) architecture.",
        "Built the verified 310-location Uzbekistan catalog normalized from SIAT/SOATO and GeoNames sources.",
        "Integrated GPS geolocation, Open-Meteo forecasts, air quality (AQI) fusion, multi-layer radar, and ObhavoGO AI assistant.",
        "Engineered PWA offline caching (Workbox), Telegram Mini App & signed webhook bot, and the Admin 2.0 console with Analytics 2.0.",
        "Implemented Technical SEO prerendering, canonical/hreflang architecture, automated test suites (26 test files), and keyless WIF Firestore security.",
      ],
      uz: [
        "Mahsulot konsepsiyasi, UI/UX dizayn tizimi, tungi/kunduzgi moslashuvchan interfeys va uch tilli (UZ/RU/EN) arxitektura.",
        "SIAT/SOATO va GeoNames manbalariga asoslangan 310 ta hududdan iborat O‘zbekiston geografik katalogini yaratdim.",
        "GPS geolokatsiya, Open-Meteo prognozlari, havo sifati (AQI) tahlili, interaktiv radar va ObhavoGO AI yordamchisini integratsiya qildim.",
        "Workbox asosida PWA, Telegram Mini App hamda himoyalangan webhook bot, shuningdek Analytics 2.0 li Admin 2.0 panelini ishlab chiqdim.",
        "Texnik SEO prerender, canonical/hreflang tizimi, 26 ta avtomatlashtirilgan test fayli va Firestore xavfsizlik qoidalarini joriy etdim.",
      ],
    },
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Firebase",
      "Firestore",
      "Open-Meteo API",
      "REST API",
      "Vercel",
      "PWA",
      "Telegram API",
      "GitHub",
    ],
    metrics: [
      {
        value: "310",
        label: { en: "Uzbekistan Locations", uz: "O‘zbekiston Hududi" },
        note: {
          en: "Regions, cities & districts catalog",
          uz: "Viloyat, shahar va tumanlar katalogi",
        },
      },
      {
        value: "3",
        label: { en: "Interface Languages", uz: "Interfeys Tili" },
        note: { en: "UZ · RU · EN", uz: "UZ · RU · EN" },
      },
      {
        value: "897",
        label: { en: "Live Sitemap URLs", uz: "Jonli Sitemap URL" },
        note: {
          en: "Verified on obhavogo.uz/sitemap.xml (5,616-route architecture)",
          uz: "obhavogo.uz/sitemap.xml (5,616 marshrut arxitekturasi)",
        },
      },
      {
        value: "26",
        label: { en: "Automated Test Files", uz: "Avtomatlashtirilgan Test" },
        note: {
          en: "Routes, weather, telemetry & security",
          uz: "Marshrut, ob-havo, telemetriya va xavfsizlik",
        },
      },
    ],
    metricsDisclaimer: {
      en: "Note: Live canonical sitemap URLs (897) are verified directly from obhavogo.uz/sitemap.xml and intentionally distinguished from the broader 5,616 generated SEO route architecture and Google-indexed count. No unverified user traffic or PageSpeed claims are displayed.",
      uz: "Izoh: Jonli sitemapdagi 897 ta canonical URL to‘g‘ridan-to‘g‘ri obhavogo.uz/sitemap.xml dan tasdiqlangan bo‘lib, u 5,616 ta generatsiya qilinadigan SEO marshrut arxitekturasi va Google indekslagan sahifalar sonidan aniq ajratilgan. Tasdiqlanmagan trafik yoki PageSpeed natijalari ko‘rsatilmagan.",
    },
    features: [
      {
        icon: "cloud",
        label: {
          en: "Localized Weather Forecasts",
          uz: "Mahalliy ob-havo prognozlari",
        },
        status: "live",
      },
      {
        icon: "map",
        label: { en: "GPS & Geolocation", uz: "GPS va geolokatsiya" },
        status: "live",
      },
      {
        icon: "gauge",
        label: {
          en: "Hourly & Daily Forecasts",
          uz: "Soatlik va kunlik prognozlar",
        },
        status: "live",
      },
      {
        icon: "radar",
        label: {
          en: "Interactive Weather Radar",
          uz: "Interaktiv ob-havo radari",
        },
        status: "live",
      },
      {
        icon: "activity",
        label: {
          en: "AQI Air Quality Fusion",
          uz: "AQI — havo sifati tahlili",
        },
        status: "live",
      },
      {
        icon: "sparkles",
        label: {
          en: "ObhavoGO AI Assistant",
          uz: "AI yordamchi",
        },
        status: "live",
      },
      {
        icon: "smartphone",
        label: {
          en: "Progressive Web App (PWA)",
          uz: "Progressive Web App (PWA)",
        },
        status: "live",
      },
      {
        icon: "send",
        label: {
          en: "Telegram Mini App & Bot",
          uz: "Telegram Mini App va bot",
        },
        status: "live",
      },
      {
        icon: "globe",
        label: {
          en: "Uzbek, Russian & English",
          uz: "O‘zbek, rus va ingliz tillari",
        },
        status: "live",
      },
      {
        icon: "layout",
        label: {
          en: "Admin 2.0 Console (9 modules)",
          uz: "Administrator paneli (Admin 2.0)",
        },
        status: "live",
      },
      {
        icon: "activity",
        label: {
          en: "Analytics & System Monitoring",
          uz: "Analitika va monitoring",
        },
        status: "live",
      },
      {
        icon: "search",
        label: {
          en: "Technical SEO Architecture",
          uz: "Technical SEO tizimi",
        },
        status: "live",
      },
      {
        icon: "cpu",
        label: {
          en: "Performance Optimization",
          uz: "Performance optimization",
        },
        status: "live",
      },
    ],
    technicalChallenges: [
      {
        title: {
          en: "Normalizing 310 Official Geographic Locations",
          uz: "310 ta Rasmiy Hudud Katalogini Normallashtirish",
        },
        detail: {
          en: "Mapped 14 regions, 110 cities, and 177 districts from SIAT/SOATO and GeoNames sources into a single typed catalog without duplicate forecast points.",
          uz: "SIAT/SOATO va GeoNames ma’lumotlarini birlashtirib, takrorlanmaydigan yagona 310 ta hududiy TypeScript katalogini shakllantirdim.",
        },
      },
      {
        title: {
          en: "Preview Isolation & Keyless Firestore Security",
          uz: "Preview Izolyatsiyasi va Firestore Xavfsizligi",
        },
        detail: {
          en: "Blocked production Firebase/Telegram/Gemini writes in preview environments and enforced strict named-database Firestore rules with keyless Workload Identity Federation (WIF).",
          uz: "Preview muhitlarda production xizmatlariga yozishni bloklab, Firestore Rules va kalitsiz WIF autentifikatsiyasi bilan xavfsiz izolyatsiya yaratdim.",
        },
      },
      {
        title: {
          en: "Trilingual Technical SEO & Clean Canonical URLs",
          uz: "Uch Tilli Texnik SEO va Canonical Marshrutlar",
        },
        detail: {
          en: "Built a static HTML prerendering pipeline generating localized H1, meta, self-canonicals, and hreflang across UZ/RU/EN while keeping private GPS routes noindex.",
          uz: "UZ/RU/EN sahifalari uchun statik HTML prerender, self-canonical va hreflang teglarini generatsiya qilib, shaxsiy GPS sahifalarini noindex ostida saqladim.",
        },
      },
      {
        title: {
          en: "PWA Precaching & Bundle Separation",
          uz: "PWA Kesh va Bundle Ajratish",
        },
        detail: {
          en: "Excluded heavy Admin 2.0 and Firebase vendor chunks from the public critical path and Workbox precache so regular visitors load only lightweight weather UI assets.",
          uz: "Og‘ir Admin 2.0 va Firebase modullarini asosiy sahifa hamda Workbox precache’dan ajratib, oddiy foydalanuvchilar uchun tez yuklanishni ta’minladim.",
        },
      },
    ],
    architectureLayers: [
      {
        code: "LAYER 01",
        title: {
          en: "Client UI, Localization & PWA Shell",
          uz: "Klient Interfeysi, Tillar va PWA Qatlami",
        },
        stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Workbox PWA"],
        description: {
          en: "Code-split Today, Hourly, Daily, Monthly, Radar, and AI pages with UZ/RU/EN localization, dark/light themes, and offline-capable Service Worker.",
          uz: "Bugun, Soatlik, Kunlik, Oylik, Radar va AI sahifalari, UZ/RU/EN tarjima, tungi/kunduzgi mavzu hamda oflayn Workbox Service Worker.",
        },
      },
      {
        code: "LAYER 02",
        title: {
          en: "Weather, Radar, AQI & AI API Layer",
          uz: "Ob-Havo, Radar, AQI va AI API Qatlami",
        },
        stack: ["Open-Meteo API", "REST API", "Radar Grid", "Gemini AI"],
        description: {
          en: "In-memory forecast caching and request deduplication paired with multi-layer radar tiles, air-quality fusion, and quota-guarded AI climate assistance.",
          uz: "So‘rovlarni birlashtirish va keshlash, ko‘p qatlamli radar, havo sifati (AQI) tahlili hamda limitli AI yordamchi.",
        },
      },
      {
        code: "LAYER 03",
        title: {
          en: "Admin 2.0, Telemetry & Telegram Integration",
          uz: "Admin 2.0, Telemetriya va Telegram Integratsiyasi",
        },
        stack: ["Firebase", "Firestore", "Telegram WebApp", "Signed Webhook"],
        description: {
          en: "9-module Admin 2.0 console covering Analytics 2.0, SEO Center, Alert Center, System Health, Telegram broadcasts, and immutable audit logs.",
          uz: "Analytics 2.0, SEO Center, Alert Center, System Health, Telegram xabarnomalar va audit jurnalini o‘z ichiga olgan 9 modulli boshqaruv paneli.",
        },
      },
      {
        code: "LAYER 04",
        title: {
          en: "Technical SEO Prerender Pipeline",
          uz: "Texnik SEO Prerender Tizimi",
        },
        stack: ["Node Build Scripts", "Sitemap XML", "hreflang", "Vercel Edge"],
        description: {
          en: "Generates localized regional landing HTML with canonical URLs, clean robots policy, and llms.txt discovery from a single geographic catalog.",
          uz: "Yagona hududiy katalogdan canonical URL, hreflang, sitemap.xml va robots.txt bilan lokalizatsiyalangan HTML sahifalarni yaratadi.",
        },
      },
    ],
    timeline: [
      {
        date: { en: "Early Dec 2026", uz: "Dekabr 2026 (Boshi)" },
        title: {
          en: "Core Weather Platform Launch",
          uz: "Asosiy Platforma Ishga Tushirildi",
        },
        detail: {
          en: "Built core forecasts, GPS geolocation, ambient weather audio, UZ/RU/EN localization, and Telegram Mini App foundation.",
          uz: "Asosiy prognozlar, GPS geolokatsiya, UZ/RU/EN tillari va Telegram Mini App asoslari yaratildi.",
        },
      },
      {
        date: { en: "Mid Dec 2026", uz: "Dekabr 2026 (O‘rtasi)" },
        title: {
          en: "310-Location Catalog & SEO 2.0",
          uz: "310 Hududiy Katalog va SEO 2.0",
        },
        detail: {
          en: "Integrated official SIAT/GeoNames data, multi-language static prerendering, AQI fusion, and multi-layer Radar 2.1.",
          uz: "Rasmiy SIAT/GeoNames katalogi, uch tilli statik prerender, AQI tahlili va Radar 2.1 joriy etildi.",
        },
      },
      {
        date: { en: "Dec 20, 2026", uz: "20-Dekabr 2026" },
        title: {
          en: "Admin 2.0 Production Release",
          uz: "Admin 2.0 Production Relizi",
        },
        detail: {
          en: "Shipped Admin 2.0.1 with Analytics 2.0, keyless WIF Firestore rules, signed Telegram webhook, and 897 live sitemap URLs on obhavogo.uz.",
          uz: "Analytics 2.0, xavfsiz Firestore qoidalari, himoyalangan Telegram webhook va 897 ta jonli sitemap URL bilan obhavogo.uz relizi chiqarildi.",
        },
      },
      {
        date: { en: "Ongoing", uz: "Davom Etmoqda" },
        title: {
          en: "Active Product Iteration",
          uz: "Faol Rivojlantirish",
        },
        detail: {
          en: "Monitoring search indexing, Core Web Vitals, regional forecast accuracy, and UX polish based on real user feedback.",
          uz: "Qidiruv indekslanishi, web unumdorligi, hududiy prognoz aniqligi va foydalanuvchi tajribasi doimiy yaxshilanmoqda.",
        },
      },
    ],
  } satisfies FlagshipProjectData,

  projects: [
    {
      id: "cellix",
      slug: "cellix",
      index: "01",
      featured: false,
      accentTheme: "cellix",
      title: "CELLIX — Cyberpunk Browser Game",
      shortTitle: "CELLIX",
      role: {
        en: "Independent Developer",
        uz: "Mustaqil Dasturchi",
      },
      period: {
        en: "August 2026 — October 2026",
        uz: "Avgust 2026 — Oktyabr 2026",
      },
      subtitle: {
        en: "2D Cyberpunk Action Roguelite Browser Platform",
        uz: "2D Cyberpunk Action Roguelite Brauzer O‘yin Platformasi",
      },
      category: {
        en: "Secondary Project · Browser Game",
        uz: "Qo‘shimcha Loyiha · Brauzer O‘yini",
      },
      year: "2026",
      status: {
        en: "Live Demo",
        uz: "Jonli Demo",
      },
      summary: {
        en: "A browser-based 2D Cyberpunk Action Roguelite game platform. Practical work covering gameplay mechanics, multiplayer, mutation drafting, global leaderboard, authentication, and responsive UI.",
        uz: "Brauzer orqali o‘ynaladigan 2D Cyberpunk Action Roguelite o‘yin platformasi. O‘yin mexanikasi, multiplayer, mutatsiya tizimi, global reyting, autentifikatsiya va responsive interfeys bo‘yicha amaliy loyiha.",
      },
      extendedOverview: {
        en: [
          "CELLIX is a browser-based cyberpunk roguelite and multiplayer arena platform where players control a digital cell, collect mutation cards across escalating enemy waves, unlock cybernetic skins in the Armory, and compete on the global leaderboard.",
          "The interface combines Next.js, React, TypeScript, and Tailwind CSS with Phaser 3 (HTML5 Canvas/WebGL), WebSocket communication, Prisma data modeling, and responsive desktop/mobile controls.",
        ],
        uz: [
          "CELLIX — foydalanuvchilarga brauzer orqali raqamli hujayra arenasida jang qilish, mutatsiya kartalarini yig‘ish, kibernetik skinlarni ochish va global reytingda bellashish imkonini beruvchi cyberpunk platformasidir.",
          "Interfeys qismi Next.js, React, TypeScript va Tailwind CSS yordamida qurilgan bo‘lib, Phaser 3 (HTML5 Canvas/WebGL), WebSocket aloqasi, Prisma ma’lumotlar modeli hamda kompyuter/mobil moslashuvchan boshqaruv bilan bog‘langan.",
        ],
      },
      liveUrl: "https://cellix.vercel.app",
      githubUrl: "https://github.com/qahhorovjamshid10-svg/cellix",
      caseStudyUrl: "/projects/cellix",
      accentHex: "#FF2E54",
      primaryStack: [
        "Next.js",
        "React",
        "TypeScript",
        "Phaser",
        "Prisma",
        "WebSocket",
        "Tailwind CSS",
      ],
      fullStack: [
        "Next.js",
        "React",
        "TypeScript",
        "Phaser",
        "Prisma",
        "WebSocket",
        "Tailwind CSS",
      ],
      highlights: [
        {
          icon: "gamepad",
          title: {
            en: "Arena Modes & Mutations",
            uz: "O‘yin Rejimlari va Mutatsiyalar",
          },
          detail: {
            en: "Classic, Survival, Daily Challenge, Practice, and Multiplayer with card synergies.",
            uz: "Classic, Survival, Daily Challenge, Practice va Multiplayer rejimlari.",
          },
        },
        {
          icon: "cpu",
          title: {
            en: "Phaser & WebSocket Loop",
            uz: "Phaser va WebSocket Aloqasi",
          },
          detail: {
            en: "Real-time 2D Canvas/WebGL combat with WebSocket synchronization and audio.",
            uz: "Real-vaqt rejimidagi 2D jang maydoni va WebSocket sinxronizatsiyasi.",
          },
        },
        {
          icon: "shield",
          title: {
            en: "Auth & Global Leaderboard",
            uz: "Autentifikatsiya va Reyting",
          },
          detail: {
            en: "Player profiles, progression saving, Armory skins, and Prisma-backed rankings.",
            uz: "Profil statistikasi, skinlar bozori va global reyting jadvali.",
          },
        },
      ],
      previewScreens: [
        {
          id: "hub",
          label: { en: "01 / Command Hub", uz: "01 / Asosiy Hub" },
          route: "cellix.vercel.app/",
          imagePath: "/images/projects/cellix-hub.svg",
          caption: {
            en: "Cyberpunk Command Hub with bilingual toggle (UZ/EN), Armory, Profile, Arena, and Leaderboard gateways.",
            uz: "Ikki tilli (UZ/EN) boshqaruv, Profil, Arena, Reyting va Skin bozorini birlashtirgan bosh sahifa.",
          },
        },
        {
          id: "arena",
          label: { en: "02 / Phaser Arena", uz: "02 / Jang Arenasi" },
          route: "cellix.vercel.app/game",
          imagePath: "/images/projects/cellix-arena.svg",
          caption: {
            en: "Phaser 3 combat arena featuring hazard zones, dash protection, and mutation card drafting.",
            uz: "Phaser 3 jang maydoni: xavfli zonalar, dash himoyasi va mutatsiya tanlash tizimi.",
          },
        },
        {
          id: "armory",
          label: { en: "03 / Cyber Armory", uz: "03 / Skin Do‘koni" },
          route: "cellix.vercel.app/skins",
          imagePath: "/images/projects/cellix-armory.svg",
          caption: {
            en: "In-game coin economy and unlockable cybernetic character skins.",
            uz: "O‘yin ichidagi tangalar evaziga ochiladigan kibernetik skinlar do‘koni.",
          },
        },
        {
          id: "telemetry",
          label: { en: "04 / Architecture", uz: "04 / Arxitektura" },
          route: "cellix.vercel.app/leaderboard",
          imagePath: "/images/projects/cellix-telemetry.svg",
          caption: {
            en: "Global leaderboard and REST API / WebSocket communication structure.",
            uz: "Global reyting va REST API / WebSocket aloqa tuzilishi.",
          },
        },
      ],
      architectureLayers: [
        {
          code: "LAYER 01",
          title: {
            en: "Interactive Frontend & UI Layer",
            uz: "Interaktiv Frontend va UI Qatlami",
          },
          stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
          description: {
            en: "Component architecture managing the Command Hub, Player Profile, Cyber Armory, Leaderboard, and UZ/EN localization.",
            uz: "Hub, O‘yinchi profili, Skin bo‘limi, Reyting jadvali va ikki tilli (UZ/EN) interfeys komponentlari.",
          },
        },
        {
          code: "LAYER 02",
          title: {
            en: "2D Game Engine & Audio",
            uz: "2D O‘yin Dvigateli va Audio",
          },
          stack: ["Phaser 3", "HTML5 Canvas/WebGL", "Web Audio API"],
          description: {
            en: "Phaser scenes for Classic, Survival, Practice, and Multiplayer with custom combat visuals and sound effects.",
            uz: "Classic, Survival, Practice va Multiplayer sahnalari hamda ovoz effektlari.",
          },
        },
        {
          code: "LAYER 03",
          title: {
            en: "Real-Time Communication & APIs",
            uz: "Real-Vaqt Aloqasi va API Integratsiyasi",
          },
          stack: ["WebSocket", "REST API", "Prisma"],
          description: {
            en: "WebSocket synchronization paired with API routes for auth, match scores, leaderboards, and Armory purchases.",
            uz: "WebSocket aloqasi hamda autentifikatsiya, natijalar, reyting va xaridlar uchun API marshrutlari.",
          },
        },
      ],
      gameModes: [
        {
          name: "Classic Arena",
          tag: "ENDLESS WAVES",
          description: {
            en: "Endless escalating arena combat progressing from standard cells to Elite enemies and bosses.",
            uz: "Cheksiz to‘lqinli arena rejimi: oddiy hujayralardan elite dushmanlar va boss jangigacha.",
          },
          highlights: {
            en: ["Dynamic wave scaling", "Boss encounters", "Hazard zones"],
            uz: ["Kuchayib boruvchi to‘lqinlar", "Boss janglari", "Xavfli zonalar"],
          },
        },
        {
          name: "Survival Protocol",
          tag: "10 WAVES",
          description: {
            en: "10 tactical waves with inter-wave mutation drafting and a final boss showdown.",
            uz: "10 ta tizimli to‘lqin, mutatsiya tanlash va yakuniy boss jangi.",
          },
          highlights: {
            en: ["10 structured waves", "Mutation card drafting", "XP & coin rewards"],
            uz: ["10 ta to‘lqin", "Mutatsiya kartalari", "XP va tanga mukofotlari"],
          },
        },
        {
          name: "Daily Challenge",
          tag: "MODIFIERS",
          description: {
            en: "Daily rotating combat modifiers and a dedicated daily leaderboard.",
            uz: "Har kuni yangilanuvchi maxsus modifikator va kundalik reyting jadvali.",
          },
          highlights: {
            en: ["Speed Demon & Chaos modifiers", "Daily leaderboard", "Score multipliers"],
            uz: ["Maxsus modifikatorlar", "Kundalik reyting", "Ball multiplikatori"],
          },
        },
        {
          name: "Multiplayer & Practice",
          tag: "REAL-TIME",
          description: {
            en: "WebSocket multiplayer arena alongside a Practice sandbox.",
            uz: "WebSocket orqali multiplayer rejimi va mashq qilish (Practice) muhiti.",
          },
          highlights: {
            en: ["WebSocket sync", "Multiplayer combat", "Practice sandbox"],
            uz: ["WebSocket aloqasi", "Ko‘p o‘yinchi rejimi", "Sinov muhiti"],
          },
        },
      ],
      mutationTiers: [
        {
          rarity: "Common",
          probability: "50%",
          accentColor: "#929292",
          examples: ["Hyper Speed (+15% Speed)", "Bio Shield (+20 HP)"],
        },
        {
          rarity: "Rare",
          probability: "30%",
          accentColor: "#38BDF8",
          examples: ["Acid Trail", "Multi Shot", "Life Steal"],
        },
        {
          rarity: "Epic",
          probability: "15%",
          accentColor: "#A855F7",
          examples: ["Plasma Storm", "Time Warp", "Shield Matrix"],
        },
        {
          rarity: "Legendary",
          probability: "5%",
          accentColor: "#DEC08A",
          examples: ["Cell Division", "God Mode", "Omega Beam"],
        },
      ],
      mutationCombos: [
        {
          name: "Inferno Protocol",
          recipe: "Fire Rate + Damage",
          effect: {
            en: "+25% Critical Strike Damage",
            uz: "+25% Critical zarar bonusi",
          },
        },
        {
          name: "Storm Core",
          recipe: "Speed + Multi Shot",
          effect: {
            en: "Chain Lightning Discharge on Hit",
            uz: "Zarba berilganda chaqmoq zanjiri effekti",
          },
        },
        {
          name: "Fortress Mode",
          recipe: "Shield + HP",
          effect: {
            en: "Continuous Bio-Armor Regeneration",
            uz: "Doimiy bio-qalqon regeneratsiyasi",
          },
        },
      ],
      securityHighlights: [
        {
          title: {
            en: "Session Run-Token Verification",
            uz: "O‘yin Sessiyasi Tekshiruvi",
          },
          detail: {
            en: "Each game session initializes with a run token (/api/game/run/start) for score validation.",
            uz: "Har bir o‘yin sessiyasi natijani tekshirish uchun run-token bilan boshlanadi.",
          },
        },
        {
          title: {
            en: "Player Authentication",
            uz: "Foydalanuvchi Autentifikatsiyasi",
          },
          detail: {
            en: "Supports instant anonymous play and registered accounts with progression saving.",
            uz: "Anonim o‘ynash yoki shaxsiy hisob orqali natijalarni saqlash imkoniyati.",
          },
        },
        {
          title: {
            en: "Bilingual & Responsive UI",
            uz: "Ikki Tilli va Responsiv Interfeys",
          },
          detail: {
            en: "Full Uzbek (UZ) and English (EN) interface with desktop and mobile controls.",
            uz: "O‘zbek va Ingliz tillarida to‘liq tarjima hamda moslashuvchan boshqaruv.",
          },
        },
      ],
      databaseModels: [
        {
          model: "Player & Progression",
          purpose: {
            en: "Tracks player profile, coin balance, skins, XP, and achievements.",
            uz: "Foydalanuvchi profili, tangalar, skinlar, XP va yutuqlar.",
          },
        },
        {
          model: "GameRun & Session",
          purpose: {
            en: "Manages active match sessions and stored statistics.",
            uz: "Faol o‘yin sessiyalari va saqlangan natijalar.",
          },
        },
        {
          model: "HighScore & DailyResult",
          purpose: {
            en: "Stores global leaderboard and daily challenge rankings.",
            uz: "Global reyting va kundalik natijalar.",
          },
        },
      ],
      apiEndpoints: [
        {
          method: "POST",
          path: "/api/auth/register · /api/auth/login",
          domain: "Auth",
          description: {
            en: "Player registration, login, and session management.",
            uz: "Ro‘yxatdan o‘tish va tizimga kirish so‘rovlari.",
          },
        },
        {
          method: "POST",
          path: "/api/game/run/start",
          domain: "Session",
          description: {
            en: "Initializes a new arena match session.",
            uz: "Yangi o‘yin sessiyasini boshlash.",
          },
        },
        {
          method: "POST",
          path: "/api/game/score",
          domain: "Score",
          description: {
            en: "Submits match score and updates player progression.",
            uz: "O‘yin natijasini saqlash va reytingni yangilash.",
          },
        },
        {
          method: "GET",
          path: "/api/game/leaderboard",
          domain: "Leaderboard",
          description: {
            en: "Fetches global and daily high score rankings.",
            uz: "Global va kundalik reyting jadvalini olish.",
          },
        },
        {
          method: "POST",
          path: "/api/economy/purchase",
          domain: "Armory",
          description: {
            en: "Unlocks character skins using earned coins.",
            uz: "Tangalar evaziga yangi skin xarid qilish.",
          },
        },
      ],
    },
    {
      id: "developer-portfolio",
      slug: "developer-portfolio",
      index: "02",
      featured: false,
      accentTheme: "gold",
      title: "Jamshid Qahhorov — Developer Portfolio",
      shortTitle: "Portfolio",
      role: {
        en: "Frontend Developer",
        uz: "Frontend Developer",
      },
      period: {
        en: "November 2026",
        uz: "Noyabr 2026",
      },
      subtitle: {
        en: "Bilingual Editorial Portfolio with Scroll Choreography & Telegram Contact API",
        uz: "Ikki Tilli Minimalistik Portfolio, Skroll Animatsiyalar va Telegram Integratsiya",
      },
      category: {
        en: "Personal Website · Frontend Craft",
        uz: "Shaxsiy Veb-Sayt · Frontend",
      },
      year: "2026",
      status: {
        en: "Production Live",
        uz: "Production’da",
      },
      summary: {
        en: "A bilingual personal portfolio showcasing technical skills, internship experience, and production products. Designed with dark editorial minimalism, scroll-driven animations, responsive layouts, self-hosted fonts, PDF CV viewing/downloading, and direct Telegram Bot message dispatch.",
        uz: "Texnik ko‘nikmalarim va amaliy loyihalarimni namoyish etuvchi ikki tilli shaxsiy portfolio platformasi. Premium minimalistik dizayn, responsive interfeys, interaktiv animatsiyalar, CV yuklash va Telegram orqali bog‘lanish imkoniyatlari mavjud.",
      },
      extendedOverview: {
        en: [
          "Crafted around the Atelier Noir 2027 visual direction with restrained champagne-gold accents, accessible contrast, and smooth reduced-motion-aware animations.",
        ],
        uz: [
          "Atelier Noir 2027 dizayn konsepsiyasi, shampan oltini aksentlari, qulay kontrast va reduced-motion qo‘llab-quvvatlovi bilan ishlab chiqilgan.",
        ],
      },
      liveUrl: "https://jamshid-qahhorov-dev.vercel.app",
      githubUrl: "https://github.com/qahhorovjamshid10-svg/portfolio",
      accentHex: "#DEC08A",
      primaryStack: ["Next.js", "React", "TypeScript", "GSAP", "Tailwind CSS"],
      fullStack: ["Next.js", "React", "TypeScript", "GSAP", "Tailwind CSS"],
      highlights: [
        {
          icon: "globe",
          title: {
            en: "Bilingual EN / UZ Interface",
            uz: "Ikki Tilli EN / UZ Interfeys",
          },
          detail: {
            en: "Instant client-side language switching synchronized with document lang.",
            uz: "Sayt bo‘ylab bir zumda Ingliz va O‘zbek tillariga o‘tish.",
          },
        },
        {
          icon: "sparkles",
          title: {
            en: "Premium Minimalist Motion",
            uz: "Minimalistik Animatsiyalar",
          },
          detail: {
            en: "Native CSS scroll-driven progress, GSAP parallax, and Motion reveals.",
            uz: "Skroll progress, GSAP parallax va silliq kirish animatsiyalari.",
          },
        },
        {
          icon: "send",
          title: {
            en: "CV & Telegram Integration",
            uz: "CV va Telegram Integratsiyasi",
          },
          detail: {
            en: "Direct PDF resume download/viewer and serverless Telegram contact endpoint.",
            uz: "PDF CV ko‘rish/yuklab olish va Telegram bot orqali xabar yuborish.",
          },
        },
      ],
      previewScreens: [],
    },
  ] satisfies ProjectData[],

  skills: [
    {
      id: "frontend",
      index: "01",
      title: {
        en: "Frontend",
        uz: "Frontend",
      },
      subtitle: {
        en: "Core technologies for building clean, accessible, and responsive web interfaces.",
        uz: "Toza, qulay va barcha qurilmalarga moslashuvchan web-interfeyslar yaratish texnologiyalari.",
      },
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Responsive Web Design",
      ],
    },
    {
      id: "integration-backend",
      index: "02",
      title: {
        en: "Integration & Backend",
        uz: "Integratsiya va Backend",
      },
      subtitle: {
        en: "Connecting frontend interfaces with APIs, cloud databases, and server workflows.",
        uz: "Frontend interfeyslarni API, bulutli ma’lumotlar bazasi va server tizimlari bilan bog‘lash.",
      },
      skills: [
        "REST API",
        "Firebase",
        "Firestore",
        "PHP",
        "Laravel",
        "Telegram API",
      ],
    },
    {
      id: "engineering-tools",
      index: "03",
      title: {
        en: "Engineering & Tools",
        uz: "Muhandislik va Vositalar",
      },
      subtitle: {
        en: "Everyday tooling for version control, deployment, search visibility, and reliability.",
        uz: "Versiya nazorati, deploy, qidiruv optimallashtirish va sifatni ta’minlash vositalari.",
      },
      skills: [
        "Git",
        "GitHub",
        "Vite",
        "Vercel",
        "PWA",
        "Technical SEO",
        "Web Performance",
        "Debugging",
      ],
    },
    {
      id: "ai-assisted",
      index: "04",
      title: {
        en: "AI-Assisted Development",
        uz: "AI Yordamida Ishlab Chiqish",
      },
      subtitle: {
        en: "Used as a productivity multiplier alongside core programming fundamentals—never as a substitute for them.",
        uz: "Asosiy dasturlash bilimlarining o‘rnini bosuvchi emas, balki ish samaradorligini oshiruvchi vosita sifatida qo‘llaniladi.",
      },
      skills: [
        "AI-assisted coding",
        "Rapid prototyping",
        "Code review",
        "Debugging",
        "Automated testing",
      ],
      note: {
        en: "Core code architecture, debugging decisions, and final quality verification are always owned and reviewed manually.",
        uz: "Kod arxitekturasi, xatoliklarni bartaraf etish va yakuniy sifat nazorati doimo mustaqil ravishda amalga oshiriladi.",
      },
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      id: "osg-internship",
      index: "01",
      kind: "internship",
      period: {
        en: "November 2026 — December 2026",
        uz: "Noyabr 2026 — Dekabr 2026",
      },
      role: {
        en: "Frontend Developer Intern",
        uz: "Frontend Developer Intern",
      },
      organization: {
        en: "OSG",
        uz: "OSG",
      },
      location: {
        en: "Tashkent, Uzbekistan",
        uz: "Toshkent, O‘zbekiston",
      },
      type: {
        en: "Company Internship",
        uz: "Kompaniyada Amaliyot",
      },
      summary: {
        en: "Gained hands-on experience as a Frontend Developer Intern at OSG, working with HTML, CSS, JavaScript, PHP, and Laravel. Focused on reading existing web project codebases, identifying software issues, and strengthening practical web development skills.",
        uz: "OSG kompaniyasida Frontend Developer Intern sifatida amaliy tajriba orttirdim. HTML, CSS, JavaScript, PHP va Laravel texnologiyalari bilan ishladim. Mavjud web-loyihalar kodini o‘rganish, dasturiy muammolarni aniqlash va web-dasturlash bo‘yicha amaliy ko‘nikmalarimni rivojlantirish bilan shug‘ullandim.",
      },
      highlights: {
        en: [
          "Worked directly with HTML, CSS, JavaScript, PHP, and Laravel inside real web projects.",
          "Reviewed existing production codebases to trace bugs and identify practical fixes.",
          "Strengthened day-to-day frontend engineering habits inside a collaborative environment.",
        ],
        uz: [
          "Real web-loyihalarda HTML, CSS, JavaScript, PHP va Laravel texnologiyalari bilan ishladim.",
          "Mavjud kod bazasini o‘rganish, xatoliklarni aniqlash va tuzatish jarayonlarida qatnashdim.",
          "Jamoaviy muhitda frontend dasturlash bo‘yicha amaliy ko‘nikmalarimni oshirdim.",
        ],
      },
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "Laravel"],
    },
    {
      id: "obhavogo-founder",
      index: "02",
      kind: "product",
      period: {
        en: "December 2026 — Present",
        uz: "Dekabr 2026 — Hozirgi kunga",
      },
      role: {
        en: "Founder & Developer — ObhavoGo",
        uz: "Asoschi va Dasturchi — ObhavoGo",
      },
      organization: {
        en: "ObhavoGo (obhavogo.uz) — Independent Product",
        uz: "ObhavoGo (obhavogo.uz) — Mustaqil Mahsulot",
      },
      location: {
        en: "Tashkent, Uzbekistan",
        uz: "Toshkent, O‘zbekiston",
      },
      type: {
        en: "Independent Product / Startup",
        uz: "Mustaqil Loyiha / Startup",
      },
      summary: {
        en: "Separately from commercial company employment, I independently founded and continue developing ObhavoGo.uz—a weather intelligence platform for 310 Uzbekistan locations featuring radar, AQI, AI assistant, PWA, Telegram Mini App, Admin 2.0, and Technical SEO.",
        uz: "Kompaniyadagi ish tajribasidan alohida ravishda, O‘zbekistonning 310 ta hududi uchun mo‘ljallangan ObhavoGo.uz mustaqil platformasiga asos soldim va uni rivojlantirib kelmoqdaman (radar, AQI, AI yordamchi, PWA, Telegram Mini App, Admin 2.0 va Texnik SEO).",
      },
      highlights: {
        en: [
          "End-to-end ownership: UI/UX, React/TypeScript frontend, Firebase/Firestore integration, and Vercel deployment.",
          "Engineered trilingual SEO prerendering (897 live sitemap URLs), automated tests, and monitoring tools.",
        ],
        uz: [
          "UI/UX, React/TypeScript frontend, Firebase/Firestore integratsiyasi va Vercel deploy’ni to‘liq boshqardim.",
          "Uch tilli texnik SEO (897 ta jonli sitemap URL), avtomatlashtirilgan testlar va monitoring tizimini yaratdim.",
        ],
      },
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Firebase",
        "Firestore",
        "Open-Meteo API",
        "PWA",
        "Telegram API",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: "vatan-university",
      index: "01",
      institution: "Vatan University",
      program: {
        en: "Bachelor's Degree — Software Engineering",
        uz: "Bakalavr — Dasturiy Injinering",
      },
      period: {
        en: "September 2025 — Present",
        uz: "Sentyabr 2025 — Hozirgi kunga",
      },
      status: {
        en: "2nd Year Student",
        uz: "2-kurs Talabasi",
      },
      description: {
        en: "Studying programming, algorithms, databases, and software development, applying foundational theory to independent web projects.",
        uz: "Dasturlash, algoritmlar, ma’lumotlar bazasi va dasturiy ta’minot ishlab chiqish bo‘yicha ta’lim olmoqdaman hamda bilimlarni amaliy web-loyihalarda qo‘llayman.",
      },
    },
    {
      id: "najot-talim",
      index: "02",
      institution: "Najot Ta'lim",
      program: {
        en: "Frontend Development — React.js",
        uz: "Frontend Development — React.js",
      },
      period: {
        en: "March 2026 — October 2026",
        uz: "Mart 2026 — Oktyabr 2026",
      },
      status: {
        en: "Completed Program",
        uz: "Tamomlangan",
      },
      description: {
        en: "Practical training covering HTML, CSS, JavaScript, React, responsive design, API integration, and Git/GitHub workflows.",
        uz: "HTML, CSS, JavaScript, React, responsive dizayn, API integratsiyasi va Git/GitHub bilan ishlash bo‘yicha amaliy ta’lim.",
      },
    },
    {
      id: "it-park",
      index: "03",
      institution: "IT Park — IT Center",
      program: {
        en: "Frontend Development Fundamentals",
        uz: "Frontend Development Fundamentals",
      },
      period: {
        en: "March 2022 — August 2022",
        uz: "Mart 2022 — Avgust 2022",
      },
      status: {
        en: "Foundational Program",
        uz: "Tamomlangan",
      },
      description: {
        en: "Foundations of HTML, CSS, and building web pages—establishing the base for modern frontend engineering.",
        uz: "HTML, CSS va web-dasturlash asoslari bo‘yicha boshlang‘ich ta’lim.",
      },
    },
  ] satisfies EducationItem[],

  languages: [
    {
      id: "uzbek",
      language: { en: "Uzbek", uz: "O‘zbek tili" },
      nativeName: "O‘zbek tili",
      levelCode: "NATIVE",
      levelLabel: { en: "Native", uz: "Ona tili" },
      note: {
        en: "Primary native language for everyday and technical team communication.",
        uz: "Kundalik va kasbiy muloqotda ona tili.",
      },
    },
    {
      id: "english",
      language: { en: "English", uz: "Ingliz tili" },
      nativeName: "English",
      levelCode: "A2",
      levelLabel: { en: "A2 — Elementary", uz: "A2 — Boshlang‘ich" },
      note: {
        en: "Reading technical documentation, UI terminology, and basic written communication.",
        uz: "Texnik hujjatlar va UI atamalarini o‘qish hamda bazaviy muloqot.",
      },
    },
    {
      id: "russian",
      language: { en: "Russian", uz: "Rus tili" },
      nativeName: "Русский язык",
      levelCode: "A2",
      levelLabel: { en: "A2 — Elementary", uz: "A2 — Boshlang‘ich" },
      note: {
        en: "Basic comprehension and everyday conversational communication.",
        uz: "Kundalik muloqot va asosiy tushunish darajasi.",
      },
    },
  ] satisfies LanguageItem[],
};
