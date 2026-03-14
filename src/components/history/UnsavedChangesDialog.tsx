import { useTranslation } from "react-i18next";
import { Modal, Button } from "@/components/ui";

export interface UnsavedChangesDialogProps {
  open: boolean;
  onDiscard: () => void;
  onCancel: () => void;
}

export function UnsavedChangesDialog({
  open,
  onDiscard,
  onCancel,
}: UnsavedChangesDialogProps) {
  const { t } = useTranslation();

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={t("unsavedChanges.title")}
      closeOnBackdrop={false}
    >
      <p className="text-sm text-gray-600 mb-4">
        {t("unsavedChanges.message")}
      </p>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" size="sm" onClick={onCancel}>
          {t("unsavedChanges.goBack")}
        </Button>
        <Button variant="primary" size="sm" onClick={onDiscard}>
          {t("unsavedChanges.discard")}
        </Button>
      </div>
    </Modal>
  );
}
