import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui";
import { useGenerationResults, useDirtyState, useFormReadiness } from "@/hooks";

export function ReadinessIndicator() {
  const { t } = useTranslation();
  const { generationResult, isStale } = useGenerationResults();
  const { isDirty } = useDirtyState();
  const { requiredCount, completedCount } = useFormReadiness();

  let variant: "neutral" | "info" | "warning" | "success";
  let label: string;

  if (isStale) {
    // Stale result always takes priority to warn the user.
    variant = "warning";
    label = t("readiness.stale");
  } else if (requiredCount > 0) {
    // Form readiness is instrumented — use field completion data.
    if (completedCount === requiredCount) {
      variant = "success";
      label = t("readiness.complete");
    } else if (completedCount > 0) {
      variant = "info";
      label = t("readiness.partial");
    } else {
      variant = "neutral";
      label = t("readiness.notStarted");
    }
  } else if (!generationResult) {
    // No form readiness data yet — fall back to dirty/result state.
    if (isDirty) {
      variant = "info";
      label = t("readiness.filling");
    } else {
      variant = "neutral";
      label = t("readiness.noResults");
    }
  } else {
    variant = "success";
    label = t("readiness.ready");
  }

  return (
    <span aria-live="polite" aria-atomic="true">
      <Badge variant={variant}>{label}</Badge>
    </span>
  );
}
