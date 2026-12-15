export const CONTACT_EMAIL = "bhusalshiva010@gmail.com";

export const HERO = {
  eyebrow: "Software engineer · Full-stack & mobile developer",
  headline: "Hey, I'm Shiva Bhusal.",
  support: "I turn ideas into useful digital products.",
  description:
    "I'm a software developer from Kathmandu, Nepal, focused on building modern web applications, mobile experiences and scalable backend systems. From designing interfaces to developing APIs and deploying production-ready applications, I enjoy working across the entire product development lifecycle.",
  meta: ["Kathmandu, Nepal", "Freelance / remote collaboration"],
};

export const ABOUT_HOME = {
  eyebrow: "About",
  title: "A developer who enjoys building things that matter.",
  paragraphs: [
    "I'm a software developer with a background in Computer Science and Information Technology, interested in building practical digital solutions that solve real problems.",
    "My experience spans frontend development, backend engineering, mobile application development, UI/UX design and content management systems, across business websites, e-commerce platforms, mobile apps, admin dashboards and SaaS products.",
    "I enjoy understanding how a product works as a whole, not just writing code: architecture, user experience, database structure, performance and maintainability. Whether it's a small business website or a complex application, my goal is to build something reliable, intuitive and genuinely useful.",
  ],
  note: "Away from the keyboard I play guitar, explore music production and experiment with original ideas.",
};

export type SkillGroup = {
  title: string;
  primary: string[];
  support: string[];
};

// "primary" = the stack I build with day to day; "support" = supporting skills.
export const EXPERTISE: SkillGroup[] = [
  { title: "Frontend", primary: ["Next.js", "React.js", "TypeScript"], support: ["JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend", primary: ["Node.js", "NestJS"], support: ["Express.js", "PHP", "REST APIs", "Authentication & authorization"] },
  { title: "Mobile", primary: ["Flutter", "Dart"], support: ["React Native", "Firebase", "Riverpod"] },
  { title: "Database", primary: ["MongoDB", "PostgreSQL"], support: ["MySQL"] },
  { title: "CMS & E-commerce", primary: ["WordPress", "WooCommerce"], support: [] },
  { title: "Design", primary: ["Figma", "UI/UX design"], support: ["Responsive design", "Prototyping"] },
  { title: "Tools & infrastructure", primary: ["Git & GitHub", "Docker"], support: ["Firebase", "Cloudflare", "Render", "Vercel"] },
];

export const EXPERIENCE = [
  {
    period: "May 2025 – Present",
    role: "WordPress Developer",
    org: "Professional work",
    text: "Building and maintaining WordPress and WooCommerce websites, implementing Figma designs as responsive pages and integrating APIs.",
  },
  {
    period: "Mar 2025 – May 2025",
    role: "WordPress Developer Intern",
    org: "DropHills",
    text: "Internship focused on WordPress development: turning designs into working, responsive sites.",
  },
  {
    period: "Ongoing",
    role: "Freelance web & mobile development",
    org: "Independent",
    text: "Client websites and apps from requirements through deployment and maintenance, including work delivered through Upwork.",
  },
  {
    period: "Ongoing",
    role: "Independent product development",
    org: "Own products",
    text: "Designing and building products end to end, such as Taskify and Mad Miners, across web, mobile and backend.",
  },
];

export const EXPERIENCE_FOCUS = [
  "Client communication",
  "Understanding business requirements",
  "UI implementation from Figma",
  "Responsive websites",
  "API integration",
  "Mobile apps",
  "Deployment & maintenance",
];

export const SERVICES = [
  { title: "Full-stack web development", text: "Modern web applications, dashboards, SaaS platforms and business websites." },
  { title: "Mobile app development", text: "Cross-platform Android and iOS apps with Flutter and React Native." },
  { title: "Backend & API development", text: "REST APIs, authentication, database architecture and backend systems." },
  { title: "WordPress & e-commerce", text: "Custom WordPress sites, WooCommerce stores and business websites." },
  { title: "UI/UX implementation", text: "Figma designs turned into responsive, functional interfaces." },
  { title: "Product development", text: "From idea, planning and architecture through development and deployment." },
];

export const PROCESS = [
  { n: "01", title: "Understand", text: "The problem, requirements, users and business objectives." },
  { n: "02", title: "Plan & design", text: "Architecture, database structure, user flows and interface design." },
  { n: "03", title: "Build", text: "Frontend, backend, mobile apps and integrations." },
  { n: "04", title: "Refine & deliver", text: "Test, optimise, deploy and keep improving the product." },
];

// Products without public screenshots or verified feature lists yet.
export const MORE_PRODUCTS = [
  { title: "HisabKitab", category: "Finance / business management product" },
  { title: "YatraOS", category: "Bus transportation & counter management SaaS" },
];

export const CONTACT_LINKS = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "GitHub", value: "github.com/aviihs", href: "https://github.com/aviihs" },
  { label: "LinkedIn", value: "shiva-bhusal", href: "https://www.linkedin.com/in/shiva-bhusal-9409152a6/" },
  { label: "Upwork", value: "Upwork profile", href: "https://www.upwork.com/freelancers/~0180edf192f8c7cba8" },
];
