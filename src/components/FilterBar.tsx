import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ImpactLevel } from "@/types/violations";
import { Filter } from "lucide-react";

interface FilterBarProps {
  selectedFilters: ImpactLevel[];
  onFilterChange: (filters: ImpactLevel[]) => void;
  counts: {
    minor: number;
    serious: number;
    critical: number;
  };
}

const filterOptions: { value: ImpactLevel; label: string; color: string; bgColor: string }[] = [
  { value: "critical", label: "Critical", color: "bg-severity-critical", bgColor: "hover:bg-severity-critical-bg" },
  { value: "serious", label: "Serious", color: "bg-severity-serious", bgColor: "hover:bg-severity-serious-bg" },
  { value: "minor", label: "Minor", color: "bg-severity-minor", bgColor: "hover:bg-severity-minor-bg" },
];

export function FilterBar({ selectedFilters, onFilterChange, counts }: FilterBarProps) {
  const toggleFilter = (filter: ImpactLevel) => {
    if (selectedFilters.includes(filter)) {
      onFilterChange(selectedFilters.filter((f) => f !== filter));
    } else {
      onFilterChange([...selectedFilters, filter]);
    }
  };

  const isAllSelected = selectedFilters.length === 0;

  return (
    <div className="flex flex-wrap items-center gap-3 p-4 bg-card rounded-xl border border-border/50 shadow-sm">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Filter className="w-4 h-4" />
        <span className="text-sm font-medium">Filter:</span>
      </div>
      
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={isAllSelected ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange([])}
          className={cn(
            "text-sm font-medium transition-all duration-200",
            isAllSelected 
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/25" 
              : "hover:bg-muted"
          )}
        >
          All
          <span className={cn(
            "ml-1.5 px-1.5 py-0.5 text-xs rounded-md",
            isAllSelected ? "bg-primary-foreground/20" : "bg-muted"
          )}>
            {counts.minor + counts.serious + counts.critical}
          </span>
        </Button>

        {filterOptions.map((option) => {
          const isSelected = selectedFilters.includes(option.value);
          const count = counts[option.value];

          return (
            <Button
              key={option.value}
              variant={isSelected ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter(option.value)}
              className={cn(
                "text-sm font-medium transition-all duration-200 gap-2",
                isSelected 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25" 
                  : option.bgColor
              )}
            >
              <span className={cn("w-2 h-2 rounded-full", option.color)} />
              {option.label}
              <span className={cn(
                "px-1.5 py-0.5 text-xs rounded-md",
                isSelected ? "bg-primary-foreground/20" : "bg-muted"
              )}>
                {count}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
