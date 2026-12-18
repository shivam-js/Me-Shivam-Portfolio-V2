import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchitectureStep } from "@/lib/data";

export function ArchitectureDiagram({ steps }: { steps: ArchitectureStep[] }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="eyebrow">System Architecture Flow</p>
        <span className="font-mono text-[11px] text-muted">
          {steps.length} stages
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-2">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex flex-col items-stretch md:flex-row md:items-center"
          >
            <div className="flex-1 rounded-lg border border-border bg-canvas p-4 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-medium text-accent">
                  0{index + 1}
                </span>
              </div>
              <h4 className="mt-2 text-sm font-semibold tracking-tight text-ink">
                {step.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {step.detail}
              </p>
            </div>

            {index < steps.length - 1 && (
              <>
                <ArrowDown className="mx-auto my-1.5 h-4 w-4 shrink-0 text-muted md:hidden" />
                <ArrowRight className="mx-1 hidden h-4 w-4 shrink-0 text-muted md:block" />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
