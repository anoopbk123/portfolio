import type { SiteConfig } from "@/types/portfolio";

export const SITE_CONFIG: SiteConfig = {
  name: "Anoop B K",
  initials: "ABK",
  role: "Full Stack Software Developer",
  headline: "Building scalable web platforms, APIs, and ERP systems.",
  pitch:
    "Full Stack Developer with 2+ years of hands-on experience shipping production React, Next.js, TypeScript, Node.js, NestJS, and PostgreSQL applications—from responsive UI to Redis-cached APIs and automated CI/CD.",
  availability: "Open to Remote, Hybrid & On-Site Roles",
  location: "Kerala, India",
  relocationNote: "Open to Relocation",
  email: "anoopkavalakkal@gmail.com",
  phone: "+91 89431 01607",
  resumeUrl: "/Anoop_Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anoopbk.dev",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/anoop-bk",
      handle: "github.com/anoop-bk",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/anoop-bk",
      handle: "linkedin.com/in/anoop-bk",
      platform: "linkedin",
    },
    {
      label: "Dev.to",
      href: "https://dev.to/anoopbk",
      handle: "dev.to/anoopbk",
      platform: "devto",
    },
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/anoopbk123",
      handle: "leetcode.com/u/anoopbk123",
      platform: "leetcode",
    },
  ],
  impactMetrics: [
    {
      value: "2+ Years",
      label: "Production Engineering",
      detail: "End-to-end delivery across frontend, backend, and CI/CD",
    },
    {
      value: "7+ Systems",
      label: "Enterprise Platforms",
      detail: "B2B ERPs, financial transaction portals & admin dashboards",
    },
    {
      value: "~40%",
      label: "API Latency Reduction",
      detail: "Redis caching layers, SQL indexing & N+1 elimination",
    },
    {
      value: "2× Award",
      label: "Employee of the Month",
      detail: "Recognized at Cookee Apps LLP for delivery & ownership",
    },
  ],
};
