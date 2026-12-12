export const site = {
  name: "Jayson Caburatan",
  title: "Full-Stack Software Engineer",
  intro:
    "I design, build, and ship full-stack web platforms and AI-powered SaaS products, from architecture to production.",
  email: "caburatanjayson92@gmail.com",
  github: "https://github.com/jmontierde",
  linkedin: "https://www.linkedin.com/in/jayson-caburatan/",
  resume: "/jayson-caburatan-resume.pdf",
  portrait: "/portrait.jpg",
  location: "Philippines",
  timezone: "Asia/Manila",
} as const;

export const navItems = [
  { id: "work", label: "Work" },
  { id: "decisions", label: "Decisions" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type Shot = { src: string; alt: string; width: number; height: number };

export type Preview =
  | { layout: "desktop"; main: Shot }
  | { layout: "combo"; main: Shot; phone: Shot }
  | { layout: "phones"; phones: Shot[] };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  domains: string[];
  description: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  preview: Preview;
};

export const projects: Project[] = [
  {
    slug: "sellora",
    title: "Sellora",
    tagline: "AI-Powered eCommerce SaaS",
    domains: ["AI Copywriting", "Storefront Chatbot", "Merchant Analytics"],
    description:
      "An eCommerce SaaS where merchants launch and run a store from one dashboard: catalog, orders, customers, and live analytics, with AI-generated product copy and a storefront chatbot built on LLM APIs.",
    stack: ["Next.js", "Convex", "Clerk Auth", "Tailwind CSS", "OpenAI API"],
    liveUrl: "https://sellora-app.vercel.app/",
    repoUrl: "https://github.com/jmontierde/sellora",
    preview: {
      layout: "desktop",
      main: {
        src: "/work/sellora/cover.jpg",
        alt: "Sellora merchant dashboard with revenue, orders, and top products",
        width: 1600,
        height: 911,
      },
    },
  },
  {
    slug: "worklyst",
    title: "Worklyst",
    tagline: "Multi-Tenant SaaS Workspace Platform",
    domains: ["Role-Based Access", "Audit History", "Stripe Billing"],
    description:
      "A multi-tenant workspace platform with per-organization workspaces, role-based access control, audit history, and Stripe subscriptions driven by webhooks, tested with Vitest and Playwright.",
    stack: ["Next.js", "Convex", "Clerk Auth", "Stripe", "Vitest", "Playwright"],
    liveUrl: "https://worklyst-six.vercel.app/",
    repoUrl: "https://github.com/jmontierde/worklyst",
    preview: {
      layout: "desktop",
      main: {
        src: "/work/worklyst/dashboard.jpg",
        alt: "Worklyst organization dashboard with project progress and task health",
        width: 1600,
        height: 1229,
      },
    },
  },
  {
    slug: "spendwise",
    title: "SpendWise",
    tagline: "AI Finance Tracker",
    domains: ["Budgeting", "AI Spending Insights", "Web + Mobile"],
    description:
      "A finance tracker for expense management and budgeting, with AI-generated insights that explain where the money went. The web and mobile clients share one reactive backend.",
    stack: ["React", "Redux", "Convex", "Clerk Auth"],
    liveUrl: "https://spend-wise-web-rho.vercel.app/",
    repoUrl: "https://github.com/jmontierde/spend-wise",
    preview: {
      layout: "combo",
      main: {
        src: "/work/spendwise/web.jpg",
        alt: "SpendWise web dashboard with monthly spend and budget tracking",
        width: 1600,
        height: 912,
      },
      phone: {
        src: "/work/spendwise/dashboard.jpg",
        alt: "SpendWise mobile dashboard showing monthly spend and recent expenses",
        width: 1400,
        height: 3043,
      },
    },
  },
  {
    slug: "chargy",
    title: "Chargy",
    tagline: "EV Charging Mobile App",
    domains: ["Maps", "QR Sessions", "Charging History"],
    description:
      "A mobile app for finding nearby EV chargers and starting a session. Stations show power, connector, price, and free docks; a charge starts from the QR on the plug, and history tracks cost, energy, and CO2.",
    stack: ["React Native", "Expo", "Convex", "Mapbox"],
    preview: {
      layout: "phones",
      phones: [
        { src: "/work/chargy/stations.jpg", alt: "Chargy station list sorted by distance", width: 471, height: 1024 },
        { src: "/work/chargy/map.jpg", alt: "Chargy station detail with live dock status", width: 471, height: 1024 },
        { src: "/work/chargy/history.jpg", alt: "Chargy charging history with monthly spend and energy", width: 471, height: 1024 },
      ],
    },
  },
  {
    slug: "sentiai",
    title: "SentiAI",
    tagline: "AI Companion for Supportive Conversation",
    domains: ["Conversational AI", "Chat History", "Model Selection"],
    description:
      "A companion for supportive conversation, a calm place to reflect and name what you feel. Conversation history and model selection live in the same interface, on the OpenAI API.",
    stack: ["Next.js", "TypeScript", "OpenAI API", "Tailwind CSS"],
    liveUrl: "https://senti-app-teal.vercel.app/",
    preview: {
      layout: "desktop",
      main: {
        src: "/work/sentiai/conversation.jpg",
        alt: "SentiAI conversation screen",
        width: 1200,
        height: 683,
      },
    },
  },
  {
    slug: "delicia",
    title: "Delicia",
    tagline: "Recipe Discovery App",
    domains: ["Content Browsing", "Step-by-Step Cooking"],
    description:
      "A recipe app for discovering dishes and following them through to the plate, built around a clear browse-and-cook flow.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://delicia-recipes.vercel.app/",
    repoUrl: "https://github.com/jmontierde/delicia-recipes",
    preview: {
      layout: "desktop",
      main: {
        src: "/work/delicia/cover.jpg",
        alt: "Delicia homepage with a food photograph and headline",
        width: 1600,
        height: 809,
      },
    },
  },
  {
    slug: "vaping-sidewalk",
    title: "Vaping Sidewalk",
    tagline: "eCommerce Storefront",
    domains: ["Catalog", "Checkout", "REST API"],
    description:
      "An online shop for browsing the catalog and checking out: a React storefront backed by a Node.js and Express API with MongoDB for catalog data.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://vapingsidewalk-client.onrender.com/",
    preview: {
      layout: "desktop",
      main: {
        src: "/work/vaping/cover.jpg",
        alt: "Vaping Sidewalk storefront homepage",
        width: 1600,
        height: 809,
      },
    },
  },
];

export type Decision = {
  project: string;
  context: string;
  passed: string;
  chosen: string;
  diagram: "tenancy" | "billing" | "realtime";
  explanation: string;
  pills: string[];
};

export const decisions: Decision[] = [
  {
    project: "Worklyst",
    context: "Multi-tenant workspace platform with per-organization projects, tasks, members, and billing",
    passed: "Per-tenant databases",
    chosen: "Org-scoped Convex multi-tenancy",
    diagram: "tenancy",
    explanation:
      "Chose org-scoped isolation in one Convex deployment. Every query and mutation resolves the active Clerk Organization and checks the member's role first, and sensitive changes write to an audit log. One schema and one deploy keep operations simple and iteration fast.",
    pills: ["Convex", "Clerk Organizations", "RBAC", "Audit logs"],
  },
  {
    project: "Worklyst",
    context: "Stripe subscriptions that gate each organization's workspace plan",
    passed: "Manual billing sync",
    chosen: "Stripe webhooks + idempotent state",
    diagram: "billing",
    explanation:
      "Chose webhook-driven subscription state. Stripe events update the organization's plan, and handlers are idempotent, so retried or duplicate events never apply twice. Vitest and Playwright cover the billing logic and flows instead of someone reconciling plans by hand.",
    pills: ["Stripe", "Webhooks", "Idempotency", "Vitest", "Playwright"],
  },
  {
    project: "Sellora",
    context: "AI eCommerce SaaS with live orders, catalog, and analytics",
    passed: "REST + polling",
    chosen: "Convex real-time reactive queries",
    diagram: "realtime",
    explanation:
      "Chose Convex reactive queries. The merchant dashboard subscribes to orders, products, and analytics and updates the moment data changes, with no polling intervals or manual cache invalidation to maintain.",
    pills: ["Convex", "Next.js", "Reactive queries", "Clerk Auth"],
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  dates: string;
  current?: boolean;
  overview: string;
  points: string[];
  stack: string[];
  previews?: { label: string; video: string; description: string; url?: string }[];
};

export const experiences: Experience[] = [
  {
    role: "Assistant Lead AI Software Engineer",
    company: "Alpha Supreme Services",
    location: "Remote, SF Bay Area, CA",
    dates: "May 2026 to Present",
    current: true,
    overview:
      "Leading a remote engineering team across architecture, development standards, code review, and end-to-end delivery of web application features.",
    points: [
      "Lead and mentor the development team through task planning, code reviews, hiring, and onboarding.",
      "Drive AI-assisted development (Claude Code, Codex, Cursor) with human review of every change before merge, speeding up team feature delivery by ~30%.",
      "Design and maintain scalable web application architecture and set team development standards for clean, reviewable code.",
      "Partner with stakeholders to plan, build, and ship web application features end to end, from requirements to production.",
    ],
    stack: ["Next.js", "TypeScript", "Convex", "Tailwind CSS", "shadcn/ui", "Claude Code", "Cursor"],
    previews: [
      {
        label: "Alpha Supreme Services",
        video: "/demos/ass-demo.mp4",
        description: "Onboarding, payroll, compliance, and workforce operations platform, all in one place.",
        url: "https://ass.services/",
      },
    ],
  },
  {
    role: "AI Software Engineer",
    company: "AFS (Accelerated Fleet Services)",
    location: "Remote, Dallas, TX",
    dates: "Sep 2025 to Feb 2026",
    overview: "Frontend lead on a fleet management platform, and builder of its Voice AI Copilot mobile app.",
    points: [
      "Built a Voice AI Copilot mobile app in React Native with voice AI integration, optimized with Zustand and React Query.",
      "Led frontend development of a fleet management platform with Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui.",
      "Delivered service order, inventory, and technician features integrated with Node.js, Express.js, and PostgreSQL APIs.",
      "Used AI-assisted workflows (Cursor, Claude Code) to speed up debugging and boilerplate, shipping 4+ features per sprint.",
    ],
    stack: ["React Native", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Zustand", "React Query", "Node.js", "Express", "PostgreSQL"],
    previews: [
      {
        label: "AFS Fleet",
        video: "/demos/afsfleet-demo.mp4",
        description: "Fleet management platform for service orders, inventory, and technician work.",
      },
    ],
  },
  {
    role: "Frontend Developer",
    company: "Tito Solutions",
    location: "Remote",
    dates: "Jan 2025 to Apr 2026",
    overview: "Frontend work on TaxMaverick, a production tax advisory SaaS, plus React Native mobile development across the team.",
    points: [
      "Maintained and enhanced TaxMaverick, a production tax advisory SaaS used by 1,200+ tax professionals, built with Next.js, TypeScript, and Supabase.",
      "Migrated the live UI from Material UI to Tailwind CSS and shadcn/ui screen by screen, cutting page load times by ~25%.",
      "Helped fix slow database queries (over-fetching, missing indexes, per-row queries) and added query checks to code reviews.",
      "Contributed to Agile sprint planning, production deployments, and React Native mobile development across the team.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui", "Material UI", "React Native"],
    previews: [
      {
        label: "TaxMaverick",
        video: "/demos/taxmaverick-demo.mp4",
        description: "AI-powered tax advisory platform for tax firm owners.",
        url: "https://taxmaverick.ai/",
      },
      {
        label: "GaniTable",
        video: "/demos/ganitable-demo.mp4",
        description: "Storefronts and preorder event platform for home chefs.",
        url: "https://ganitable.com/",
      },
    ],
  },
  {
    role: "Software Developer",
    company: "Freelance",
    location: "Remote",
    dates: "May 2022 to Dec 2024",
    overview: "Enterprise HRIS, Point-of-Sale, and ESS applications for business clients.",
    points: [
      "Developed and maintained enterprise HRIS, Point-of-Sale (POS), and ESS applications for business clients.",
      "Shipped production fixes and features, including POS transaction data work, with Sequelize, MySQL, and Material UI.",
      "Improved system performance and user experience by acting on real-time client feedback.",
    ],
    stack: ["React", "Node.js", "Sequelize", "MySQL", "Material UI"],
    previews: [
      {
        label: "Rafael Catering",
        video: "/demos/rafael-catering-demo.mp4",
        description: "Kitchen operations and food-safety portal with HACCP logs, fridge checks, procedures, and forms.",
        url: "https://rafael-catering-web.vercel.app/",
      },
    ],
  },
  {
    role: "SAP ABAP Developer Intern",
    company: "Accenture Philippines",
    location: "Philippines",
    dates: "Internship",
    overview: "Supported the development and maintenance of SAP programs written in ABAP.",
    points: [],
    stack: ["SAP ABAP"],
  },
];

export const skillGroups = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  {
    label: "Frontend & Mobile",
    items: [
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "React Native (Expo)",
      "Redux",
      "Zustand",
      "React Query",
      "Tailwind CSS",
      "shadcn/ui",
      "Material UI",
    ],
  },
  { label: "Backend & Databases", items: ["Node.js", "Supabase", "Convex"] },
] as const;
