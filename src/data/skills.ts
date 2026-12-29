import type { SkillGroup } from "@/types/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: "Frontend Engineering",
    description:
      "SSR/ISR web applications, complex stateful workflows, and accessible responsive interfaces.",
    items: [
      "React.js",
      "Next.js (SSR/ISR)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Responsive Design",
    ],
  },
  {
    domain: "Backend & APIs",
    description:
      "Modular REST services, role-based access control, and payment gateway integrations.",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "RESTful APIs",
      "Prisma ORM",
      "JWT / OAuth Authentication",
    ],
  },
  {
    domain: "Databases & Caching",
    description:
      "Normalized relational modeling, query tuning, and low-latency caching.",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Relational Schema Design",
      "Query Optimization",
      "Database Indexing",
    ],
  },
  {
    domain: "Real-Time & Messaging",
    description:
      "Bi-directional event streams and scalable push notification pipelines.",
    items: [
      "Socket.IO",
      "Firebase Cloud Messaging (FCM)",
      "Web Push Notifications",
    ],
  },
  {
    domain: "DevOps & Tooling",
    description:
      "Automated release pipelines, containerized environments, and agile delivery.",
    items: [
      "Git",
      "GitHub Actions / CI/CD Pipelines",
      "Docker",
      "Jira",
      "Figma",
      "Agile / Scrum",
    ],
  },
];
