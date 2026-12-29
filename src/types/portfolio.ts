export type ProjectCategory =
  | "All"
  | "Full Stack"
  | "Real-Time & Systems"
  | "Frontend";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "devto" | "leetcode" | "email";
}

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface SiteConfig {
  name: string;
  initials: string;
  role: string;
  headline: string;
  pitch: string;
  availability: string;
  location: string;
  relocationNote: string;
  email: string;
  phone: string;
  resumeUrl: string;
  siteUrl: string;
  socials: SocialLink[];
  impactMetrics: ImpactMetric[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  scope: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  context: string;
  period: string;
  problem: string;
  engineeringDecision: string;
  outcome: string;
  stack: string[];
  architectureNotes: string[];
  featured: boolean;
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  domain: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface AwardItem {
  title: string;
  issuer: string;
  note?: string;
  kind: "award" | "certification";
}
