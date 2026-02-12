import { useState, useMemo } from "react";
import { AlertTriangle, FileCheck, Layers, Shield, ExternalLink, Accessibility } from "lucide-react";
import { mockScanData } from "@/data/mockViolations";
import { ImpactLevel } from "@/types/violations";
import { StatsCard } from "@/components/StatsCard";
import { FilterBar } from "@/components/FilterBar";
import { ViolationAccordion } from "@/components/ViolationAccordion";
import { BestPractices } from "@/components/BestPractices";

const Index = () => {
  const [selectedFilters, setSelectedFilters] = useState<ImpactLevel[]>([]);

  const allViolations = useMemo(() => {
    return mockScanData.flatMap((page) => page.violations);
  }, []);

  const counts = useMemo(() => {
    return allViolations.reduce(
      (acc, violation) => {
        acc[violation.impact]++;
        return acc;
      },
      { minor: 0, serious: 0, critical: 0 } as Record<ImpactLevel, number>
    );
  }, [allViolations]);

  const filteredViolations = useMemo(() => {
    if (selectedFilters.length === 0) {
      return allViolations;
    }
    return allViolations.filter((v) => selectedFilters.includes(v.impact));
  }, [allViolations, selectedFilters]);

  const totalNodes = useMemo(() => {
    return allViolations.reduce((acc, v) => acc + v.nodes.length, 0);
  }, [allViolations]);

  const scannedUrl = mockScanData[0]?.url || "Unknown";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-card/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10 animate-fade-in">
              <Accessibility className="w-6 h-6 text-primary" />
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '50ms' }}>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                ADA Compliance Guidelines
              </h1>
              <p className="text-sm text-muted-foreground hidden sm:block">
                Essential accessibility violations and how to fix them
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Scanned URL */}
        <div className="mb-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="inline-flex items-center gap-2 text-sm px-4 py-2 bg-card rounded-full border border-border/50 shadow-sm">
            <span className="text-muted-foreground">Scanned:</span>
            <a
              href={scannedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              {scannedUrl}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="animate-fade-in" style={{ animationDelay: '150ms' }}>
            <StatsCard
              title="Total Violations"
              value={allViolations.length}
              icon={AlertTriangle}
              iconClassName="text-severity-critical"
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
            <StatsCard
              title="Affected Elements"
              value={totalNodes}
              icon={FileCheck}
              iconClassName="text-severity-serious"
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '250ms' }}>
            <StatsCard
              title="Pages Scanned"
              value={mockScanData.length}
              icon={Layers}
              iconClassName="text-primary"
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <StatsCard
              title="Severity Levels"
              value="3"
              icon={Shield}
              iconClassName="text-muted-foreground"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-6 animate-fade-in" style={{ animationDelay: '350ms' }}>
          <FilterBar
            selectedFilters={selectedFilters}
            onFilterChange={setSelectedFilters}
            counts={counts}
          />
        </div>

        {/* Violations List */}
        <div className="mb-10">
          <ViolationAccordion violations={filteredViolations} />
        </div>

        {/* Best Practices */}
        <BestPractices />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-12 bg-card/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by{" "}
            <a
              href="https://www.deque.com/axe/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              axe-core
            </a>{" "}
            accessibility testing engine
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
