import { ViolationNode } from "@/types/violations";
import { AlertCircle, CheckCircle, Code2, Target } from "lucide-react";

interface ViolationNodeDetailsProps {
  node: ViolationNode;
  index: number;
}

export function ViolationNodeDetails({ node, index }: ViolationNodeDetailsProps) {
  const failureMessages = [
    ...node.any.map((item) => item.message),
    ...node.all.map((item) => item.message),
    ...node.none.map((item) => item.message),
  ].filter(Boolean);

  return (
    <div className="border border-border/50 rounded-xl overflow-hidden bg-card/50 backdrop-blur-sm animate-fade-in">
      <div className="px-4 py-3 bg-muted/30 border-b border-border/50 flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-xs font-semibold text-primary">{index + 1}</span>
        </div>
        <span className="text-sm font-medium text-foreground">
          Affected Element
        </span>
      </div>

      <div className="p-4 space-y-5">
        {/* Target Selector */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Selector
            </span>
          </div>
          <div className="code-block">
            <code className="text-xs break-all text-foreground">{node.target[0]}</code>
          </div>
        </div>

        {/* HTML Source - Error State */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-severity-critical" />
            <span className="text-xs font-semibold text-severity-critical-foreground uppercase tracking-wider">
              Issue Example
            </span>
          </div>
          <div className="code-block-error">
            <code className="text-xs break-all">{node.html}</code>
          </div>
        </div>

        {/* Solution */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-xs font-semibold text-green-700 uppercase tracking-wider">
              Solution
            </span>
          </div>
          <div className="p-3 bg-green-50 border border-green-200/50 rounded-lg">
            <p className="text-sm text-green-800 leading-relaxed">{node.failureSummary}</p>
          </div>
        </div>

        {/* Detailed Messages */}
        {failureMessages.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Specific Issues
              </span>
            </div>
            <ul className="space-y-2 pl-1">
              {failureMessages.map((message, idx) => (
                <li
                  key={idx}
                  className="text-sm text-muted-foreground flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 mt-2 flex-shrink-0" />
                  <span>{message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
