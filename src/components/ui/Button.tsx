import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-contrast hover:bg-accent-hover shadow-sm font-semibold",
  secondary:
    "border border-hairline bg-surface text-primary hover:border-hairline-strong hover:bg-elevated font-medium",
  ghost:
    "text-secondary hover:text-primary hover:bg-elevated/60 font-medium",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-[36px] px-3.5 text-sm",
  md: "min-h-[44px] px-5 text-sm",
  lg: "min-h-[48px] px-6 text-base",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    />
  );
}

interface AnchorButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function AnchorButton({
  variant = "secondary",
  size = "md",
  className,
  ...props
}: AnchorButtonProps) {
  return (
    <a className={buttonClasses(variant, size, className)} {...props} />
  );
}
