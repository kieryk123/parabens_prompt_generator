import { useTranslation } from "react-i18next";
import { useGenerationResults } from "@/hooks";
import { Badge } from "@/components/ui";
import { PromptResultCard } from "./PromptResultCard";
import { QuickActions } from "./QuickActions";

export function ResultsView() {
  const { t, i18n } = useTranslation();
  const { generationResult, isStale } = useGenerationResults();

  if (!generationResult) {
    return (
      <div
        className="flex items-center justify-center p-12 text-sm text-gray-400 bg-white rounded-lg border border-dashed border-gray-200"
        aria-live="polite"
      >
        <p>{t("results.empty")}</p>
      </div>
    );
  }

  const { promptA, promptB, generatedAt } = generationResult;

  const formattedTime = new Date(generatedAt).toLocaleTimeString(
    i18n.language,
    {
      hour: "2-digit",
      minute: "2-digit",
    },
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        <h2 className="text-base font-semibold text-gray-900">
          {t("results.title")}
        </h2>
        {/* Persistent aria-live region so screen readers announce stale state changes */}
        <span aria-live="polite" aria-atomic="true">
          {isStale && <Badge variant="warning">{t("results.stale")}</Badge>}
        </span>
        <span className="text-xs text-gray-400 ml-auto">
          {t("results.generatedAt", { time: formattedTime })}
        </span>
      </div>

      <QuickActions result={generationResult} />

      <div className="grid gap-4 md:grid-cols-2">
        <PromptResultCard title={t("results.prompt_a")} prompt={promptA} />
        <PromptResultCard title={t("results.prompt_b")} prompt={promptB} />
      </div>
    </div>
  );
}
