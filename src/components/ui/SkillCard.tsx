import { SkillIcon } from "@/components/ui/SkillIcon";
import { cn } from "@/lib/utils";

interface SkillCardProps {
  name: string;
  className?: string;
}

export function SkillCard({ name, className }: SkillCardProps) {
  return (
    <div
      className={cn(
        "group flex h-[124px] w-[144px] shrink-0 select-none flex-col items-center justify-center gap-3 rounded-xl border border-hairline bg-surface px-3 py-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:bg-elevated hover:shadow-lg sm:w-[156px]",
        className,
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-elevated/80 transition-colors duration-200 group-hover:border-accent/35">
        <SkillIcon name={name} />
      </div>
      <span className="line-clamp-2 text-xs font-medium leading-snug text-secondary transition-colors duration-200 group-hover:text-primary">
        {name}
      </span>
    </div>
  );
}
