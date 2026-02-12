import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Violation } from "@/types/violations";
import { SeverityBadge } from "./SeverityBadge";
import { ViolationNodeDetails } from "./ViolationNodeDetails";
import { ExternalLink, AlertTriangle, AlertCircle, Info } from "lucide-react";

interface ViolationAccordionProps {
  violations: Violation[];
}

const getSeverityIcon = (impact: string) => {
  switch (impact) {
    case "critical":
      return <AlertTriangle className="w-5 h-5 text-severity-critical" />;
    case "serious":
      return <AlertCircle className="w-5 h-5 text-severity-serious" />;
    case "minor":
      return <Info className="w-5 h-5 text-severity-minor" />;
    default:
      return <Info className="w-5 h-5 text-muted-foreground" />;
  }
};

export function ViolationAccordion({ violations }: ViolationAccordionProps) {
  if (violations.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
          <Info className="w-8 h-8 text-muted-foreground/50" />
        </div>
        <p className="text-lg font-medium">No violations found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <Accordion type="multiple" className="space-y-3">
      {violations.map((violation, index) => (
        <AccordionItem
          key={violation.id}
          value={violation.id}
          className="border border-border/50 rounded-xl bg-card overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-muted/30 transition-colors data-[state=open]:bg-muted/20">
            <div className="flex items-start gap-4 text-left flex-1">
              <div className="mt-0.5 p-2 rounded-lg bg-muted/50">
                {getSeverityIcon(violation.impact)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <h3 className="font-semibold text-foreground text-base">
                    {violation.help}
                  </h3>
                  <SeverityBadge severity={violation.impact} />
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {violation.description}
                </p>
                <div className="flex items-center gap-3 mt-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-muted rounded-md text-muted-foreground font-medium">
                    {violation.nodes.length} element{violation.nodes.length !== 1 ? 's' : ''}
                  </span>
                  <span className="font-mono text-primary/70 bg-primary/5 px-2 py-1 rounded-md">
                    {violation.id}
                  </span>
                </div>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-5">
            <div className="pt-3 space-y-5 border-t border-border/50">
              {/* Help Link */}
              <a
                href={violation.helpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium transition-colors group"
              >
                <span>Learn more about this rule</span>
                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              {/* Affected Nodes */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <span className="w-1 h-4 bg-primary rounded-full" />
                  Affected Elements ({violation.nodes.length})
                </h4>
                <div className="space-y-3">
                  {violation.nodes.map((node, nodeIndex) => (
                    <ViolationNodeDetails key={nodeIndex} node={node} index={nodeIndex} />
                  ))}
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
