import { useState } from "react";
import { useTranslation } from "react-i18next";

export function LocalDataNotice() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="note"
      className="bg-blue-50 border-b border-blue-100 px-4 py-2 flex items-center justify-between shrink-0"
    >
      <span className="text-xs text-blue-700">
        {t("common.localDataNotice")}
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label={t("common.close")}
        className="ml-4 text-blue-400 hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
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
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}
