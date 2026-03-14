import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useHistoryContext } from "@/context/HistoryContext";
import { useClipboard, useDirtyState } from "@/hooks";
import { useAppStateContext } from "@/context";
import { useToast } from "@/context/toast-context";
import { Modal, Button } from "@/components/ui";
import { HistoryList } from "./HistoryList";
import { HistoryDetail } from "./HistoryDetail";
import { UnsavedChangesDialog } from "./UnsavedChangesDialog";
import type { HistoryEntry, PromptJSON } from "@/types";

export function HistoryPanel() {
  const { t } = useTranslation();
  const { entries, deleteEntry } = useHistoryContext();
  const { copy } = useClipboard();
  const { isDirty } = useDirtyState();
  const { requestFormLoad } = useAppStateContext();
  const { showToast } = useToast();

  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [pendingLoadEntry, setPendingLoadEntry] = useState<HistoryEntry | null>(
    null,
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const selectedEntry =
    selectedEntryId != null
      ? (entries.find((e) => e.id === selectedEntryId) ?? null)
      : null;

  const handleOpenAsBase = (entry: HistoryEntry) => {
    if (isDirty) {
      setPendingLoadEntry(entry);
    } else {
      requestFormLoad(entry.formData);
      setSelectedEntryId(null);
    }
  };

  const handleDiscardAndLoad = () => {
    if (pendingLoadEntry) {
      requestFormLoad(pendingLoadEntry.formData);
      setSelectedEntryId(null);
    }
    setPendingLoadEntry(null);
  };

  const handleDeleteConfirm = () => {
    if (confirmDeleteId) {
      const result = deleteEntry(confirmDeleteId);
      if (!result.success) {
        showToast(t("history.deleteError"), "error");
      }
      if (selectedEntryId === confirmDeleteId) {
        setSelectedEntryId(null);
      }
    }
    setConfirmDeleteId(null);
  };

  const handleCopy = (prompt: PromptJSON) => {
    copy(prompt);
  };

  return (
    <div className="h-full flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto p-3">
        {selectedEntry != null ? (
          <HistoryDetail
            entry={selectedEntry}
            onBack={() => setSelectedEntryId(null)}
            onOpenAsBase={handleOpenAsBase}
            onCopyA={handleCopy}
            onCopyB={handleCopy}
          />
        ) : (
          <HistoryList
            entries={entries}
            onSelectEntry={setSelectedEntryId}
            onOpenAsBase={handleOpenAsBase}
            onCopyA={handleCopy}
            onCopyB={handleCopy}
            onDeleteEntry={setConfirmDeleteId}
          />
        )}
      </div>

      <UnsavedChangesDialog
        open={pendingLoadEntry != null}
        onDiscard={handleDiscardAndLoad}
        onCancel={() => setPendingLoadEntry(null)}
      />

      <Modal
        open={confirmDeleteId != null}
        onClose={() => setConfirmDeleteId(null)}
        title={t("history.deleteEntry")}
      >
        <p className="text-sm text-gray-600 mb-4">
          {t("history.confirmDelete")}
        </p>
        <div className="flex justify-end gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setConfirmDeleteId(null)}
          >
            {t("common.cancel")}
          </Button>
          <Button variant="primary" size="sm" onClick={handleDeleteConfirm}>
            {t("history.delete")}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
