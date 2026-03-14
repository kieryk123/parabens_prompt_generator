import { useTranslation } from "react-i18next";

export function HistoryEmptyState() {
  const { t } = useTranslation();

  return (
    <div
      className="flex items-center justify-center py-12 text-sm text-gray-400"
      aria-live="polite"
    >
      <p>{t("history.emptyState")}</p>
    </div>
  );
}
