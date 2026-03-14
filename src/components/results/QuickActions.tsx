import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui";
import { useClipboard } from "@/hooks";
import type { GenerationResult } from "@/context";

export interface QuickActionsProps {
  result: GenerationResult;
}

export function QuickActions({ result }: QuickActionsProps) {
  const { t } = useTranslation();
  const { copy } = useClipboard();

  const promptALabel = t("results.prompt_a");
  const promptBLabel = t("results.prompt_b");

  return (
    <div className="flex gap-3 flex-wrap">
      <Button
        variant="primary"
        size="md"
        onClick={() => copy(result.promptA)}
        aria-label={`${t("results.copy")} ${promptALabel}`}
      >
        {t("results.copy")} {promptALabel}
      </Button>
      <Button
        variant="secondary"
        size="md"
        onClick={() => copy(result.promptB)}
        aria-label={`${t("results.copy")} ${promptBLabel}`}
      >
        {t("results.copy")} {promptBLabel}
      </Button>
    </div>
  );
}
