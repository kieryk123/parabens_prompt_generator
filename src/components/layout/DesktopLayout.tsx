import { useState } from "react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { GeneratorRulesPanel } from "@/components/form";

interface DesktopLayoutProps {
  formSlot?: ReactNode;
  resultsSlot?: ReactNode;
  historySlot?: ReactNode;
}

export function DesktopLayout({
  formSlot,
  resultsSlot,
  historySlot,
}: DesktopLayoutProps) {
  const { t } = useTranslation();
  const [historyOpen, setHistoryOpen] = useState(true);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Main scrollable area: form + results */}
      <main
        id="main-content"
        className="flex-1 overflow-y-auto min-w-0"
        tabIndex={-1}
      >
        <div className="max-w-3xl mx-auto px-6 py-6 space-y-8">
          <section aria-label={t("nav.form")}>{formSlot}</section>
          <GeneratorRulesPanel />
          <section id="results" aria-label={t("nav.results")}>
            {resultsSlot}
          </section>
        </div>
      </main>

      {/* History sidebar with toggle strip */}
      <div className="flex shrink-0">
        <button
          type="button"
          onClick={() => setHistoryOpen((prev) => !prev)}
          aria-expanded={historyOpen}
          aria-controls="history-panel"
          aria-label={historyOpen ? t("common.close") : t("history.title")}
          className={[
            "w-6 flex items-center justify-center border-l border-gray-200",
            "bg-gray-50 hover:bg-gray-100 transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500",
          ].join(" ")}
        >
          <svg
            className={[
              "h-4 w-4 text-gray-400 transition-transform",
              historyOpen ? "" : "rotate-180",
            ]
              .filter(Boolean)
              .join(" ")}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {historyOpen && (
          <aside
            id="history-panel"
            aria-label={t("history.title")}
            className="w-72 border-l border-gray-200 bg-white flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-gray-200 shrink-0">
              <h2 className="text-sm font-semibold text-gray-700">
                {t("history.title")}
              </h2>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">{historySlot}</div>
          </aside>
        )}
      </div>
    </div>
  );
}
