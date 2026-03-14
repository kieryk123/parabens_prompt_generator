import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Modal } from "@/components/ui";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ReadinessIndicator } from "./ReadinessIndicator";
import { useDirtyState, useGenerationResults } from "@/hooks";

interface ToolbarProps {
  onNewSet?: () => void;
}

export function Toolbar({ onNewSet }: ToolbarProps) {
  const { t } = useTranslation();
  const { isDirty } = useDirtyState();
  const { clearResults } = useGenerationResults();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleNewSetClick = () => {
    if (isDirty) {
      setConfirmOpen(true);
    } else {
      executeNewSet();
    }
  };

  const executeNewSet = () => {
    clearResults();
    onNewSet?.();
    setConfirmOpen(false);
  };

  return (
    <>
      <header
        role="banner"
        className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 shrink-0"
      >
        <div className="flex-1 min-w-0">
          <span className="text-base font-semibold text-gray-900 truncate block">
            {t("app.title")}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <ReadinessIndicator />
          <Button variant="secondary" size="sm" onClick={handleNewSetClick}>
            {t("common.newSet")}
          </Button>
          <LanguageSwitcher />
        </div>
      </header>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={t("unsavedChanges.title")}
      >
        <p className="text-sm text-gray-600 mb-4">
          {t("unsavedChanges.message")}
        </p>
        <div className="flex justify-end gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setConfirmOpen(false)}
          >
            {t("unsavedChanges.goBack")}
          </Button>
          <Button variant="primary" size="sm" onClick={executeNewSet}>
            {t("unsavedChanges.discard")}
          </Button>
        </div>
      </Modal>
    </>
  );
}
