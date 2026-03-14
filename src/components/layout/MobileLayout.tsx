import { useState } from "react";
import type { ReactNode } from "react";
import { MobileTabs } from "./MobileTabs";
import { GeneratorRulesPanel } from "@/components/form";
import type { MobileTab } from "./MobileTabs";
import { useGenerationResults } from "@/hooks";
import { useFormReadiness } from "@/hooks";

interface MobileLayoutProps {
  formSlot?: ReactNode;
  resultsSlot?: ReactNode;
  historySlot?: ReactNode;
}

export function MobileLayout({
  formSlot,
  resultsSlot,
  historySlot,
}: MobileLayoutProps) {
  const [activeTab, setActiveTab] = useState<MobileTab>("form");
  const { generationResult } = useGenerationResults();
  const { resetNonce } = useFormReadiness();

  // Auto-switch to Results tab when a new prompt set is generated.
  // Uses the "update state in render" pattern to avoid effects.
  const [prevGeneratedAt, setPrevGeneratedAt] = useState(
    generationResult?.generatedAt ?? null,
  );
  const currentGeneratedAt = generationResult?.generatedAt ?? null;
  if (currentGeneratedAt !== prevGeneratedAt) {
    setPrevGeneratedAt(currentGeneratedAt);
    if (currentGeneratedAt !== null) {
      setActiveTab("results");
    }
  }

  // Auto-switch to Form tab when form is reset or loaded from history.
  const [prevResetNonce, setPrevResetNonce] = useState(resetNonce);
  if (prevResetNonce !== resetNonce) {
    setPrevResetNonce(resetNonce);
    setActiveTab("form");
  }

  return (
    <div className="flex flex-col h-full">
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 overflow-y-auto min-h-0"
      >
        <div
          role="tabpanel"
          id="tabpanel-form"
          aria-labelledby="tab-form"
          hidden={activeTab !== "form"}
        >
          {formSlot}
          <div className="px-4 pb-4">
            <GeneratorRulesPanel />
          </div>
        </div>
        <div
          role="tabpanel"
          id="tabpanel-results"
          aria-labelledby="tab-results"
          hidden={activeTab !== "results"}
        >
          {resultsSlot}
        </div>
        <div
          role="tabpanel"
          id="tabpanel-history"
          aria-labelledby="tab-history"
          hidden={activeTab !== "history"}
        >
          {historySlot}
        </div>
      </main>
      <MobileTabs activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
