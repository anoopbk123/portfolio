import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "erp-payment-wallet-architecture",
    title: "Enterprise B2B ERP & NGenius Payment Architecture",
    subtitle:
      "Multi-module ERP, RBAC workflows, and resilient payment splitting in production",
    category: "Full Stack",
    context: "Production System · Cookee Apps LLP",
    period: "2025 – 2026",
    problem:
      "Enterprise B2B portals required strict role-based isolation across multi-module workflows and reliable checkout across wallet balances, cash-on-delivery, and hosted online card payments without token expiration or duplicate-charge failures.",
    engineeringDecision:
      "Modeled normalized PostgreSQL schemas and RBAC permissions via Prisma ORM, paired with an NGenius (Network International) gateway integration featuring OAuth token caching, AUTH-to-capture/cancel/refund state machines, and an internal wallet with smart payment splitting and redirect retry handling.",
    outcome:
      "Supported 7+ production enterprise B2B ERP platforms, financial transaction portals, and admin analytics dashboards with consistent transactional integrity.",
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma ORM",
      "Redux",
      "NGenius Gateway",
    ],
    architectureNotes: [
      "Normalized relational schemas and Prisma migrations structured for multi-module business workflows and strict RBAC enforcement.",
      "OAuth token caching layer for NGenius API calls to avoid redundant auth round-trips during checkout peaks.",
      "Smart payment splitter coordinating internal wallet deductions, COD eligibility, and hosted-payment gateway redirects with idempotent retry handling.",
      "High-density data tables, multi-step forms, optimistic UI updates, and error boundaries translated from Figma wireframes.",
    ],
    featured: true,
  },
  {
    slug: "realtime-activity-fcm-engine",
    title: "Real-Time Activity Streams & FCM Notification Pipeline",
    subtitle:
      "Low-latency Socket.IO gateways paired with chunked multicast push delivery",
    category: "Real-Time & Systems",
    context: "Production System · Cookee Apps LLP",
    period: "2025 – 2026",
    problem:
      "Active ERP and project teams needed instant in-app activity updates as well as reliable mobile/web push notifications across large device-token lists without hitting provider batch limits or keeping stale tokens.",
    engineeringDecision:
      "Built dedicated Socket.IO gateways for live project activity streams and paired them with Firebase Cloud Messaging (FCM) using chunked multicast delivery and automated device-token lifecycle management.",
    outcome:
      "Delivered real-time operational visibility across active user sessions while maintaining clean, reliable push notification delivery at scale.",
    stack: [
      "Node.js",
      "NestJS",
      "Socket.IO",
      "Firebase (FCM)",
      "Redis",
      "TypeScript",
    ],
    architectureNotes: [
      "Event-driven Socket.IO gateway rooms scoped to project and role boundaries for targeted live updates.",
      "Chunked FCM multicast sender respecting batch limits and pruning invalid or expired device tokens automatically.",
      "Decoupled notification dispatch from core HTTP request cycles to keep API response times predictable.",
    ],
    featured: true,
  },
  {
    slug: "nextjs-ssr-redis-optimization",
    title: "Next.js SSR & Redis API Latency Optimization",
    subtitle:
      "Full-stack performance engineering and automated CI/CD release pipelines",
    category: "Full Stack",
    context: "Production System · Cookee Apps LLP",
    period: "2025 – 2026",
    problem:
      "Customer-facing portals and high-traffic admin APIs experienced slower initial page loads, N+1 query bottlenecks, and manual deployment overhead across staging and production.",
    engineeringDecision:
      "Introduced Redis caching layers, indexed high-traffic SQL queries, eliminated N+1 database operations, enabled Next.js SSR with dynamic metadata and code splitting, and automated releases with GitHub Actions.",
    outcome:
      "Reduced average REST API response latency by ~40%, cut initial page load times by ~30%, and reduced deployment turnaround time by ~35%.",
    stack: [
      "Next.js (SSR)",
      "Redis",
      "PostgreSQL",
      "Prisma ORM",
      "GitHub Actions",
      "Docker",
    ],
    architectureNotes: [
      "Read-through Redis caching for frequently accessed reference and dashboard aggregates with explicit invalidation.",
      "Query profiling and composite indexing on high-traffic PostgreSQL tables to eliminate N+1 Prisma/SQL patterns.",
      "Automated GitHub Actions CI/CD workflows validating builds and deploying cleanly to staging and production.",
    ],
    featured: true,
  },
  {
    slug: "shope-ease",
    title: "Shope-Ease — Full-Stack E-Commerce Platform",
    subtitle:
      "Role-based storefront and inventory management with persistent Redux cart state",
    category: "Full Stack",
    context: "Personal Full-Stack Project",
    period: "2024",
    problem:
      "Needed a complete end-to-end e-commerce workflow supporting both customer product discovery/checkout and administrative inventory control with validated server state.",
    engineeringDecision:
      "Built a decoupled React.js + Redux frontend backed by Express.js and MongoDB REST APIs with role-based admin routes, secure user authentication, and server-side request validation.",
    outcome:
      "Delivered persistent cart and order state management alongside a role-based admin dashboard for adding, editing, and managing product inventory.",
    stack: [
      "React.js",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
    architectureNotes: [
      "Customer storefront with product filtering, search, persistent cart state, and order placement.",
      "Role-based admin dashboard for full CRUD inventory management.",
      "RESTful backend endpoints enforcing authentication and server-side payload validation.",
    ],
    featured: true,
  },
  {
    slug: "online-chat-spam-detection",
    title: "Online Chatting Website with Spam Message Detection",
    subtitle:
      "Web-based messaging platform integrated with real-time ML spam classification",
    category: "Real-Time & Systems",
    context: "MCA Final Year Project",
    period: "2023",
    problem:
      "Open web messaging platforms are vulnerable to unsolicited spam messages that degrade user trust and clutter conversations.",
    engineeringDecision:
      "Built a web-based messaging application and integrated an automated machine learning spam detection pipeline to classify incoming messages and alert users in real time.",
    outcome:
      "Enabled users to connect and exchange messages while automatically flagging suspicious messages before they disrupt conversations.",
    stack: ["JavaScript", "Web Messaging", "Python / ML Classification"],
    architectureNotes: [
      "Friend connection and direct messaging workflow designed for responsive browser usage.",
      "Automated ML classification step evaluating message content and surfacing real-time user alerts.",
    ],
    featured: false,
  },
  {
    slug: "mca-department-portal",
    title: "MCA Department Website",
    subtitle:
      "Centralized academic portal for student profiles, events, and announcements",
    category: "Frontend",
    context: "Academic Mini Project",
    period: "2022",
    problem:
      "Department announcements, events, and student profile information were fragmented across informal channels.",
    engineeringDecision:
      "Designed and built a centralized department web portal allowing MCA students to create and manage profiles while showcasing department events and notices.",
    outcome:
      "Provided a structured, accessible hub for department announcements and student directory management.",
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    architectureNotes: [
      "Student profile creation and management workflows.",
      "Dedicated department events and announcements showcase.",
    ],
    featured: false,
  },
];
