import { cn } from "@/lib/utils";
import { ImpactLevel } from "@/types/violations";

interface SeverityBadgeProps {
  severity: ImpactLevel;
  className?: string;
}

const severityConfig = {
  minor: {
    label: "Minor",
    className: "bg-severity-minor-bg text-severity-minor-foreground border-severity-minor/20 shadow-severity-minor/10",
    dotClassName: "bg-severity-minor",
  },
  serious: {
    label: "Serious",
    className: "bg-severity-serious-bg text-severity-serious-foreground border-severity-serious/20 shadow-severity-serious/10",
    dotClassName: "bg-severity-serious",
  },
  critical: {
    label: "Critical",
    className: "bg-severity-critical-bg text-severity-critical-foreground border-severity-critical/20 shadow-severity-critical/10",
    dotClassName: "bg-severity-critical",
  },
};

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  const config = severityConfig[severity];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border shadow-sm",
        "transition-all duration-200 hover:scale-105",
        config.className,
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", config.dotClassName)} />
      {config.label}
    </span>
  );
}
