import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui";
import type { HistoryEntry, PromptJSON } from "@/types";

export interface HistoryListItemProps {
  entry: HistoryEntry;
  onSelect: (id: string) => void;
  onOpenAsBase: (entry: HistoryEntry) => void;
  onCopyA: (prompt: PromptJSON) => void;
  onCopyB: (prompt: PromptJSON) => void;
  onDelete: (id: string) => void;
}

export function HistoryListItem({
  entry,
  onSelect,
  onOpenAsBase,
  onCopyA,
  onCopyB,
  onDelete,
}: HistoryListItemProps) {
  const { t } = useTranslation();

  const formattedDate = new Date(entry.createdAt).toLocaleString([], {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <article className="bg-white border border-gray-200 rounded-md overflow-hidden">
      <button
        type="button"
        className={[
          "w-full text-left px-3 py-2 hover:bg-gray-50 transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500",
        ].join(" ")}
        onClick={() => onSelect(entry.id)}
        aria-label={`${entry.label} — ${formattedDate}`}
      >
        <p className="text-sm font-medium text-gray-900 truncate">
          {entry.label}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">{formattedDate}</p>
      </button>
      <div className="px-2 py-1.5 border-t border-gray-100 flex items-center gap-1 flex-wrap">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onOpenAsBase(entry)}
          aria-label={`${t("history.openAsEdit")}: ${entry.label}`}
        >
          {t("history.openAsEdit")}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onCopyA(entry.promptA)}
          aria-label={`${t("results.copy")} A: ${entry.label}`}
        >
          {t("results.copy")} A
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onCopyB(entry.promptB)}
          aria-label={`${t("results.copy")} B: ${entry.label}`}
        >
          {t("results.copy")} B
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(entry.id)}
          aria-label={`${t("history.deleteEntry")}: ${entry.label}`}
          className="text-red-600 hover:bg-red-50 ml-auto"
        >
          {t("history.delete")}
        </Button>
      </div>
    </article>
  );
}
