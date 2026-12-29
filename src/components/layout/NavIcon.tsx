import {
  Building2,
  Cpu,
  FolderKanban,
  GraduationCap,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavIconProps {
  sectionId: string;
  className?: string;
}

const ICON_MAP = {
  experience: Building2,
  projects: FolderKanban,
  skills: Cpu,
  education: GraduationCap,
  contact: Mail,
} as const;

export function NavIcon({ sectionId, className }: NavIconProps) {
  const Icon =
    ICON_MAP[sectionId as keyof typeof ICON_MAP] ?? Building2;

  return <Icon className={cn("h-4 w-4 shrink-0", className)} aria-hidden="true" />;
}
