import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  index?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({
  id,
  index,
  title,
  subtitle,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 max-w-2xl", className)}>
      {index ? (
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
          {index}
        </p>
      ) : null}
      <h2
        id={id}
        className={cn(
          "text-2xl font-semibold tracking-tight text-primary sm:text-3xl",
          index && "mt-2",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-prose text-base text-secondary">{subtitle}</p>
      ) : null}
    </div>
  );
}
