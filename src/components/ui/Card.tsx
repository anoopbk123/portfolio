import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({
  children,
  className,
  interactive = false,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-hairline bg-surface p-6 transition-colors duration-200",
        interactive && "hover:border-hairline-strong hover:bg-elevated/50",
        className,
      )}
    >
      {children}
    </div>
  );
}
