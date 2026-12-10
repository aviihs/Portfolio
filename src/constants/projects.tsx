import { FaBolt, FaHeartbeat, FaMotorcycle } from "react-icons/fa";
import type { ProjectLogoData } from "../components/Projects/ProjectLogo";
import loanlodgeLogo from "../Assets/Projects/logos/loanlodge.png";
import madminersLogo from "../Assets/Projects/logos/madminers.png";
import restroLogo from "../Assets/Projects/logos/restro.png";
import taskifyLogo from "../Assets/Projects/logos/taskify.png";
import restro from "../Assets/Projects/restro.jpg";
import bike from "../Assets/Projects/bike.png";
import blog from "../Assets/Projects/blog.png";
import chatify from "../Assets/Projects/chatify.png";
import emotion from "../Assets/Projects/emotion.png";
import leaf from "../Assets/Projects/leaf.png";
import loanlodge from "../Assets/Projects/loanlodge.jpg";
import madminers from "../Assets/Projects/madminers.jpg";
import taskify from "../Assets/Projects/taskify.jpg";
import theeran from "../Assets/Projects/theeran.jpg";

export const PROJECT_STATS = [
  ["10+", "Projects shipped"],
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
    accent: "amber" as const,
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
    accent: "violet" as const,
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
    accent: "mint" as const,
    imgPath: theeran,
    browser: true,
    status: "Live",
    title: "Theeran Store",
    logo: { kind: "text", text: "T", from: "#2f8f66", to: "#14452f" } as ProjectLogoData,
    description:
      "An online store with a members-only catalogue: prices and products unlock after a customer signs up and verifies their email. Includes account area, order history and card payments.",
    highlights: [
      "Email-verified customer access to the catalogue",
      "WooCommerce checkout with myPOS card payments",
      "Clean, responsive account and login experience",
    ],
    tags: ["WordPress", "WooCommerce", "E-commerce", "Payments"],
    url: "https://theeran.store",
    urlLabel: "theeran.store",
    ghLink: "#",
    designLink: "#",
  },
  {
    accent: "mint" as const,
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
      "Mobile experience built with Flutter",
    ],
    tags: ["Flutter", "POS", "SaaS", "Restaurant tech"],
    url: "https://www.restronp.com",
    urlLabel: "restronp.com",
    ghLink: "#",
    demoLink: "#",
    designLink: "#",
  },
  {
    accent: "mint" as const,
    imgPath: emotion,
    title: "Swasthya Sewa",
    logo: { kind: "icon", icon: FaHeartbeat, from: "#2dd4bf", to: "#0f766e" } as ProjectLogoData,
    description:
      "A healthcare-focused Flutter application concept that brings essential health services into a clearer, more approachable mobile experience.",
    tags: ["Flutter", "Dart", "HealthTech"],
    ghLink: "#",
    demoLink: "#",
    designLink: "#",
  },
  {
    accent: "mint" as const,
    imgPath: blog,
    title: "Portfolio & Journal",
    logo: { kind: "text", text: "Sb.", from: "#C770F0", to: "#6d3bd9" } as ProjectLogoData,
    description:
      "This Next.js portfolio combines project storytelling, a WordPress-powered blog, SEO-friendly pages, and a visual system designed to feel personal without losing clarity.",
    tags: ["Next.js", "WordPress", "GraphQL", "SEO"],
    ghLink: "https://github.com/aviihs/Portfolio",
    demoLink: "https://bhusalshiva.com.np",
    designLink: "#",
  },
  {
    accent: "amber" as const,
    imgPath: bike,
    title: "Bike Management System",
    logo: { kind: "icon", icon: FaMotorcycle, from: "#F7C873", to: "#e2761b" } as ProjectLogoData,
    description:
      "A practical Core PHP and MySQL admin system with CRUD workflows, authentication, database operations, and production-style data management.",
    tags: ["Core PHP", "MySQL", "Admin panel", "CRUD"],
    ghLink: "https://github.com/aviihs/php/tree/main/bikeManagementSystem",
    demoLink: "https://bikemanagement.free.nf/",
    designLink: "#",
  },
  {
    accent: "violet" as const,
    imgPath: leaf,
    title: "WebSocket Chat",
    logo: { kind: "icon", icon: FaBolt, from: "#8b7bff", to: "#4338ca" } as ProjectLogoData,
    description:
      "A real-time communication experiment exploring bidirectional updates, live message flow, and responsive client-server interactions.",
    tags: ["WebSocket", "Node.js", "Real-time"],
    ghLink: "#",
    demoLink: "#",
    designLink: "#",
  },
];

export const MUSIC_PROJECT = {
  accent: "amber" as const,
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
