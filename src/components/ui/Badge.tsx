import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors",
        variant === "default" &&
          "border border-hairline bg-elevated/70 text-secondary",
        variant === "accent" &&
          "border border-accent/25 bg-accent-soft text-accent",
        variant === "outline" && "border border-hairline text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
