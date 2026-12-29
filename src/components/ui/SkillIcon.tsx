import {
  siBootstrap,
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siFirebase,
  siGit,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJira,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siRedux,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import {
  ArrowLeftRight,
  BellRing,
  Cpu,
  Gauge,
  KeyRound,
  ListTree,
  MonitorSmartphone,
  Network,
  Repeat,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SkillIconProps {
  name: string;
  className?: string;
}

interface BrandMeta {
  icon: SimpleIcon;
  colorClass: string;
}

const BRAND_ICONS: Record<string, BrandMeta> = {
  "React.js": { icon: siReact, colorClass: "text-[#61DAFB]" },
  "Next.js": { icon: siNextdotjs, colorClass: "text-primary" },
  TypeScript: { icon: siTypescript, colorClass: "text-[#3178C6]" },
  "JavaScript (ES6+)": { icon: siJavascript, colorClass: "text-[#EAB308]" },
  Redux: { icon: siRedux, colorClass: "text-[#8B5CF6]" },
  "Tailwind CSS": { icon: siTailwindcss, colorClass: "text-[#06B6D4]" },
  HTML5: { icon: siHtml5, colorClass: "text-[#E34F26]" },
  CSS3: { icon: siCss, colorClass: "text-[#3B82F6]" },
  Bootstrap: { icon: siBootstrap, colorClass: "text-[#9333EA]" },
  Figma: { icon: siFigma, colorClass: "text-[#F24E1E]" },
  "Node.js": { icon: siNodedotjs, colorClass: "text-[#5FA04E]" },
  NestJS: { icon: siNestjs, colorClass: "text-[#E0234E]" },
  "Express.js": { icon: siExpress, colorClass: "text-primary" },
  "Prisma ORM": { icon: siPrisma, colorClass: "text-[#14B8A6]" },
  "Socket.IO": { icon: siSocketdotio, colorClass: "text-primary" },
  "Firebase Cloud Messaging (FCM)": {
    icon: siFirebase,
    colorClass: "text-[#F59E0B]",
  },
  PostgreSQL: { icon: siPostgresql, colorClass: "text-[#60A5FA]" },
  MySQL: { icon: siMysql, colorClass: "text-[#0EA5E9]" },
  MongoDB: { icon: siMongodb, colorClass: "text-[#47A248]" },
  Redis: { icon: siRedis, colorClass: "text-[#FF4438]" },
  Git: { icon: siGit, colorClass: "text-[#F05032]" },
  "GitHub Actions / CI/CD Pipelines": {
    icon: siGithubactions,
    colorClass: "text-[#3B82F6]",
  },
  Docker: { icon: siDocker, colorClass: "text-[#2496ED]" },
  Jira: { icon: siJira, colorClass: "text-[#2684FF]" },
};

const CONCEPT_ICONS = {
  "Responsive Design": { Icon: MonitorSmartphone, colorClass: "text-sky-500" },
  "RESTful APIs": { Icon: ArrowLeftRight, colorClass: "text-emerald-500" },
  "JWT / OAuth Authentication": { Icon: KeyRound, colorClass: "text-amber-500" },
  "Web Push Notifications": { Icon: BellRing, colorClass: "text-rose-500" },
  "Relational Schema Design": { Icon: Network, colorClass: "text-indigo-400" },
  "Query Optimization": { Icon: Gauge, colorClass: "text-teal-500" },
  "Database Indexing": { Icon: ListTree, colorClass: "text-violet-400" },
  "Agile / Scrum": { Icon: Repeat, colorClass: "text-cyan-500" },
} as const;

export function SkillIcon({ name, className }: SkillIconProps) {
  const brand = BRAND_ICONS[name];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={cn(
          "h-5 w-5 transition-transform duration-200 group-hover:scale-110",
          brand.colorClass,
          className,
        )}
        aria-hidden="true"
      >
        <path d={brand.icon.path} />
      </svg>
    );
  }

  const concept = CONCEPT_ICONS[name as keyof typeof CONCEPT_ICONS];
  const ConceptIcon = concept?.Icon ?? Cpu;
  const conceptColor = concept?.colorClass ?? "text-accent";

  return (
    <ConceptIcon
      className={cn(
        "h-5 w-5 transition-transform duration-200 group-hover:scale-110",
        conceptColor,
        className,
      )}
      aria-hidden="true"
    />
  );
}
