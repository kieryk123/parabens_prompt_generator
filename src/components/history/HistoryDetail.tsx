import { useTranslation } from "react-i18next";
import { JsonBlock, Button } from "@/components/ui";
import type { HistoryEntry, PromptJSON } from "@/types";

export interface HistoryDetailProps {
  entry: HistoryEntry;
  onBack: () => void;
  onOpenAsBase: (entry: HistoryEntry) => void;
  onCopyA: (prompt: PromptJSON) => void;
  onCopyB: (prompt: PromptJSON) => void;
}

export function HistoryDetail({
  entry,
  onBack,
  onOpenAsBase,
  onCopyA,
  onCopyB,
}: HistoryDetailProps) {
  const { t } = useTranslation();

  const formattedDate = new Date(entry.createdAt).toLocaleString([], {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("common.close")}
          className="text-gray-400 hover:text-gray-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded shrink-0"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 12H5m7-7-7 7 7 7"
            />
          </svg>
        </button>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">
            {entry.label}
          </p>
          <p className="text-xs text-gray-400">{formattedDate}</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        <Button variant="primary" size="sm" onClick={() => onOpenAsBase(entry)}>
          {t("history.openAsEdit")}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onCopyA(entry.promptA)}
          aria-label={`${t("results.copy")} A`}
        >
          {t("results.copy")} A
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onCopyB(entry.promptB)}
          aria-label={`${t("results.copy")} B`}
        >
          {t("results.copy")} B
        </Button>
      </div>

      <section aria-label={t("results.prompt_a")}>
        <h3 className="text-xs font-semibold text-gray-600 mb-1">
          {t("results.prompt_a")}
        </h3>
        <JsonBlock data={entry.promptA} />
      </section>

      <section aria-label={t("results.prompt_b")}>
        <h3 className="text-xs font-semibold text-gray-600 mb-1">
          {t("results.prompt_b")}
        </h3>
        <JsonBlock data={entry.promptB} />
      </section>
    </div>
  );
}
