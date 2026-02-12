import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconClassName?: string;
  className?: string;
  delay?: number;
}

export function StatsCard({ title, value, icon: Icon, iconClassName, className, delay = 0 }: StatsCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col gap-2 p-5 bg-card rounded-xl border border-border/50",
        "shadow-sm hover:shadow-lg hover:shadow-primary/5",
        "transition-all duration-300 ease-out hover:-translate-y-1",
        "overflow-hidden",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <div className={cn(
          "p-2 rounded-lg bg-muted/50 group-hover:bg-primary/10 transition-colors duration-300",
        )}>
          <Icon className={cn("w-5 h-5 transition-transform duration-300 group-hover:scale-110", iconClassName)} />
        </div>
      </div>
      <span className="relative text-3xl font-bold text-foreground tracking-tight">{value}</span>
    </div>
  );
}
