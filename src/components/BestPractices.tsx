import { CheckCircle, XCircle, Sparkles } from "lucide-react";

const doList = [
  "Use semantic HTML elements (button, link, form, nav)",
  "Add alt text to all meaningful images",
  "Ensure proper heading hierarchy (h1, h2, h3...)",
  "Use ARIA labels for interactive elements",
  "Test with keyboard navigation",
];

const dontList = [
  "Don't use role=\"presentation\" on interactive elements",
  "Don't leave form inputs without labels",
  "Don't use divs for buttons or links",
  "Don't rely on color alone to convey meaning",
  "Don't skip heading levels",
];

export function BestPractices() {
  return (
    <div className="bg-card border border-border/50 rounded-xl p-6 shadow-sm animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-lg font-semibold text-foreground">
          Best Practices Summary
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Do's */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-full bg-green-100">
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <h3 className="font-semibold text-foreground">Do's</h3>
          </div>
          <ul className="space-y-3">
            {doList.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm text-muted-foreground p-3 rounded-lg bg-green-50/50 border border-green-100/50 hover:bg-green-50 transition-colors"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Don'ts */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-full bg-red-100">
              <XCircle className="w-4 h-4 text-severity-critical" />
            </div>
            <h3 className="font-semibold text-foreground">Don'ts</h3>
          </div>
          <ul className="space-y-3">
            {dontList.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm text-muted-foreground p-3 rounded-lg bg-red-50/50 border border-red-100/50 hover:bg-red-50 transition-colors"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <XCircle className="w-4 h-4 text-severity-critical mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
