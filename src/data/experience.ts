import type { ExperienceItem } from "@/types/portfolio";

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "cookee-apps",
    company: "Cookee Apps LLP",
    role: "Software Developer",
    period: "Feb 2025 – Dec 2026",
    type: "Full-Time · Production Systems & Team Lead",
    scope:
      "Architected and delivered end-to-end full-stack features across 7+ production enterprise B2B ERP platforms, financial transaction portals, and admin analytics dashboards, while taking on team-lead responsibilities.",
    highlights: [
      "Designed normalized relational database schemas, role-based access control (RBAC) models, and migrations via Prisma ORM on PostgreSQL to support multi-module business workflows.",
      "Reduced average REST API response latency by ~40% by implementing Redis caching layers, indexing high-traffic SQL queries, and eliminating N+1 database operations.",
      "Implemented Server-Side Rendering (SSR), dynamic metadata, and code splitting in Next.js, improving SEO visibility and reducing initial page load times by ~30% across customer-facing platforms.",
      "Built complex stateful UI workflows—role-based dashboards, multi-step forms, and high-density data tables—using Redux, custom reusable hooks, optimistic UI updates, loading skeletons, and error boundaries.",
      "Integrated NGenius (Network International) payment gateway with OAuth token caching, AUTH-to-capture, cancel, and refund flows, alongside an internal wallet supporting smart payment splitting across wallet, COD, and online payments with hosted-payment redirect handling and retries.",
      "Implemented real-time project activity streams and notifications using Socket.IO gateways alongside Firebase Cloud Messaging (FCM) with chunked multicast delivery and full device-token lifecycle management.",
      "Built and maintained automated GitHub Actions CI/CD pipelines for staging and production environments, cutting deployment turnaround time by ~35% and reducing manual release errors.",
      "Coordinated sprint planning, assigned tasks, conducted peer code reviews, and mentored junior developers to ensure on-time client delivery.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Socket.IO",
      "Firebase (FCM)",
      "GitHub Actions",
    ],
  },
  {
    id: "sutherland",
    company: "Sutherland Global Services Pvt. Ltd.",
    role: "Associate CS Internet",
    period: "Jul 2024 – Jan 2025",
    type: "Full-Time · Client & Workflow Operations",
    scope:
      "Applied structured problem-solving and troubleshooting to resolve software-related queries and application workflow issues for clients.",
    highlights: [
      "Diagnosed software-related queries and application workflow issues systematically to minimize turnaround time.",
      "Communicated practical technical solutions clearly to clients while collaborating with internal teams to improve resolution efficiency.",
    ],
    stack: ["Troubleshooting", "Workflow Analysis", "Cross-Team Collaboration"],
  },
  {
    id: "softroniics",
    company: "Softroniics",
    role: "MERN Full Stack Developer Intern",
    period: "Oct 2023 – Apr 2024",
    type: "Internship · Full Stack Web",
    scope:
      "Collaborated with senior developers on REST API integration, debugging, and responsive UI development across full-stack web applications.",
    highlights: [
      "Integrated RESTful backend APIs with React.js frontend views and handled client-side state and error states.",
      "Debugged application issues and built responsive UI layouts alongside senior engineers.",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
  },
];
