import type { ProjectLogoData } from "../components/Projects/ProjectLogo";
import loanlodgeLogo from "../Assets/Projects/logos/loanlodge.png";
import madminersLogo from "../Assets/Projects/logos/madminers.png";
import theeranLogo from "../Assets/Projects/logos/theeran.png";
import restroLogo from "../Assets/Projects/logos/restro.png";
import taskifyLogo from "../Assets/Projects/logos/taskify.png";
import hisabkitabLogo from "../Assets/Projects/logos/hisabkitab.png";
import yatraosLogo from "../Assets/Projects/logos/yatraos.png";
import hisabkitab from "../Assets/Projects/hisabkitab.jpg";
import yatraos from "../Assets/Projects/yatraos.jpg";
import restro from "../Assets/Projects/restro.jpg";
import loanlodge from "../Assets/Projects/loanlodge.jpg";
import madminers from "../Assets/Projects/madminers.jpg";
import taskify from "../Assets/Projects/taskify.jpg";
import theeran from "../Assets/Projects/theeran.jpg";

export const PROJECT_STATS = [
  ["8", "Projects built"],
  ["Web + mobile + Figma", "Product surfaces"],
  ["Client + personal", "Real-world builds"],
];

export const FEATURED_PROJECT = {
  title: "Taskify",
  logo: { kind: "image", src: taskifyLogo, padded: true } as ProjectLogoData,
  eyebrow: "Product · Mobile + Web + API",
  image: taskify,
  imageAlt: "Taskify landing page showing the mobile app with projects and tasks",
  url: "https://taskify.bhusalshiva.com.np",
  urlLabel: "taskify.bhusalshiva.com.np",
  description:
    "A task and project management product for teams: plan projects, assign tasks, chat in real time and get reminded before deadlines. I designed and built every layer, from the Flutter app on Google Play to the API behind it and the web app.",
  highlights: [
    "Flutter Android app, live on Google Play",
    "NestJS + MongoDB API with Socket.IO real-time chat",
    "Next.js web app and marketing site",
    "Push notifications and deadline reminders via Firebase",
  ],
  tags: ["Flutter", "NestJS", "MongoDB", "Socket.IO", "Next.js", "Firebase"],
  demoLink: "https://taskify.bhusalshiva.com.np",
  playLink:
    "https://play.google.com/store/apps/details?id=com.taskifynepal.app",
  ghLink: "#",
  designLink: "#",
};

export const PROJECT_ITEMS = [
  {
    accent: "warn" as const,
    imgPath: madminers,
    browser: true,
    status: "Live on Google Play",
    title: "Mad Miners",
    logo: { kind: "image", src: madminersLogo } as ProjectLogoData,
    description:
      "A real-time multiplayer mining game: up to 12 miners dig through the same mine, dodge hidden volcanoes, TNT and lava, and race to break the treasure first. The server is authoritative, so the map and hazards can't be cheated, and bots fill empty seats.",
    highlights: [
      "Flutter + Flame client for Android, iOS and desktop",
      "Dart game server over WebSocket with PostgreSQL",
      "Free to play, offline mode, no ads",
    ],
    tags: ["Flutter", "Flame", "Dart", "WebSocket", "PostgreSQL"],
    url: "https://madminers.bhusalshiva.com.np",
    urlLabel: "madminers.bhusalshiva.com.np",
    playLink: "https://play.google.com/store/apps/details?id=com.madminers.game",
    ghLink: "#",
    designLink: "#",
  },
  {
    accent: "brand" as const,
    imgPath: loanlodge,
    browser: true,
    status: "Client work · Live",
    title: "Loan Lodge",
    logo: { kind: "image", src: loanlodgeLogo, padded: true } as ProjectLogoData,
    description:
      "Website for a Melbourne mortgage brokerage, built for a client through Upwork. A fast lead-capture flow sits front and centre, with service pages, a borrowing calculator and a clear path to booking a call.",
    highlights: [
      "Lead form with Australian mobile validation",
      "Service pages, borrowing calculator and learning hub",
      "Built for speed and local search visibility",
    ],
    tags: ["WordPress", "Lead generation", "SEO", "Upwork"],
    url: "https://loanlodge.com.au",
    urlLabel: "loanlodge.com.au",
    ghLink: "#",
    designLink: "#",
  },
  {
    accent: "accent" as const,
    imgPath: theeran,
    browser: true,
    status: "Live · Web + iOS + Android",
    title: "Theeran Store",
    logo: { kind: "image", src: theeranLogo, padded: true } as ProjectLogoData,
    description:
      "An online grocery store with category browsing, product search, promotions and weekly discounts. The catalogue and prices unlock for verified customers, with account area, order history and card payments.",
    highlights: [
      "Search, categories, promotions and weekly discounts",
      "Email-verified customer access to the catalogue",
      "WooCommerce checkout with myPOS card payments",
      "Theeran Supermarche mobile app on Google Play and the App Store",
    ],
    tags: ["WordPress", "WooCommerce", "Grocery", "Mobile app"],
    url: "https://theeran.store",
    urlLabel: "theeran.store",
    playLink: "https://play.google.com/store/apps/details?id=com.theeran.myapp",
    appStoreLink: "https://apps.apple.com/us/app/theeran-supermarche/id6790250826",
    ghLink: "#",
    designLink: "#",
  },
  {
    accent: "accent" as const,
    imgPath: restro,
    browser: true,
    status: "Live",
    title: "Restro Nepal",
    logo: { kind: "image", src: restroLogo, padded: true } as ProjectLogoData,
    description:
      "Cloud restaurant management and POS billing software for Nepal. Restaurants run menus, orders, KOT/BOT, tables, inventory, staff, payments and reports from one dashboard, on the web, a tablet or a phone.",
    highlights: [
      "Dine-in, takeaway and delivery order flows",
      "QR menus, KOT/BOT printing and table management",
      "Companion mobile app available alongside the web dashboard",
    ],
    tags: ["POS", "SaaS", "Restaurant tech", "Mobile app"],
    url: "https://www.restronp.com",
    urlLabel: "restronp.com",
    ghLink: "#",
    demoLink: "#",
    designLink: "#",
  },
  {
    accent: "accent" as const,
    imgPath: hisabkitab,
    browser: true,
    status: "Live",
    title: "Hisab Kitab",
    logo: { kind: "image", src: hisabkitabLogo, padded: true } as ProjectLogoData,
    description:
      "Cloud-based POS, inventory and billing software for Nepali businesses. Manage customers, suppliers and products, run sales, purchases and returns, track cash, bank and expenses, and issue invoices across branches and staff.",
    highlights: [
      "POS, inventory, billing and invoicing in one place",
      "Multiple branches with staff roles and permissions",
      "Barcode printing and scanning, bulk Excel/CSV import",
      "Reports, HR (attendance, leave, payroll) and an online store",
    ],
    tags: ["POS", "Inventory", "Billing", "SaaS"],
    url: "https://www.hisab-kitab.app",
    urlLabel: "hisab-kitab.app",
    playLink: "https://play.google.com/store/apps/details?id=com.zylux.hisabkitab",
    ghLink: "#",
    designLink: "#",
  },
  {
    accent: "brand" as const,
    imgPath: yatraos,
    browser: true,
    status: "Preview · Pilot opening soon",
    title: "YatraOS",
    logo: { kind: "image", src: yatraosLogo } as ProjectLogoData,
    description:
      "Bus booking and counter management for Nepal's bus operators and the people who travel with them. Travellers compare buses and pick the exact seat; operators get a counter screen with live seat sync across counters.",
    highlights: [
      "Route search and seat layout without needing an account",
      "Live seat sync so a seat can't be sold twice",
      "Operator manifests, daily sales and occupancy reports",
    ],
    tags: ["SaaS", "Transport", "Booking"],
    url: "https://yatraos.bhusalshiva.com.np",
    urlLabel: "yatraos.bhusalshiva.com.np",
    ghLink: "#",
    designLink: "#",
  },
];

export const MUSIC_PROJECT = {
  accent: "warn" as const,
  videoLink: "https://www.youtube.com/embed/KwApRqUZDGc",
  title: "Nyano Jhari",
  description:
    "An original Nepali song and a reminder that creative work does not stop at code. Music is where I experiment with mood, melody, and storytelling.",
  demoLink: "https://www.youtube.com/watch?v=KwApRqUZDGc",
};

export const PROJECT_COPY = {
  eyebrow: "Selected work",
  titleLead: "Projects built with",
  titleAccent: "purpose and polish.",
  description:
    "Live products, client websites and experiments, from the API and database to the app store listing. Click any project to open it.",
  featuredLabel: "Featured product",
  viewLive: "Open Taskify",
  sourceCode: "Source code",
  designFile: "Figma",
  musicTitleLead: "A different kind of",
  musicTitleAccent: "project",
  musicDescription:
    "Alongside development, music gives me another way to explore ideas, emotion, and creative expression.",
};
