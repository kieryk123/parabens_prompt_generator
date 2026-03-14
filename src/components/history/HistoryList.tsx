import { useTranslation } from "react-i18next";
import type { HistoryEntry, PromptJSON } from "@/types";
import { HistoryListItem } from "./HistoryListItem";
import { HistoryEmptyState } from "./HistoryEmptyState";

export interface HistoryListProps {
  entries: HistoryEntry[];
  onSelectEntry: (id: string) => void;
  onOpenAsBase: (entry: HistoryEntry) => void;
  onCopyA: (prompt: PromptJSON) => void;
  onCopyB: (prompt: PromptJSON) => void;
  onDeleteEntry: (id: string) => void;
}

export function HistoryList({
  entries,
  onSelectEntry,
  onOpenAsBase,
  onCopyA,
  onCopyB,
  onDeleteEntry,
}: HistoryListProps) {
  const { t } = useTranslation();

  if (entries.length === 0) {
    return <HistoryEmptyState />;
  }

  return (
    <ol className="space-y-2" aria-label={t("history.title")}>
      {entries.map((entry) => (
        <li key={entry.id}>
          <HistoryListItem
            entry={entry}
            onSelect={onSelectEntry}
            onOpenAsBase={onOpenAsBase}
            onCopyA={onCopyA}
            onCopyB={onCopyB}
            onDelete={onDeleteEntry}
          />
        </li>
      ))}
    </ol>
  );
}
