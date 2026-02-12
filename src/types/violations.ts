export type ImpactLevel = "minor" | "serious" | "critical";

export interface ViolationNode {
  target: string[];
  html: string;
  failureSummary: string;
  any: Array<{
    id: string;
    message: string;
  }>;
  all: Array<{
    id: string;
    message: string;
  }>;
  none: Array<{
    id: string;
    message: string;
  }>;
}

export interface Violation {
  id: string;
  impact: ImpactLevel;
  description: string;
  help: string;
  helpUrl: string;
  nodes: ViolationNode[];
}

export interface PageScanResult {
  url: string;
  status: "complete" | "pending" | "error";
  error: string | null;
  violations: Violation[];
}
