import { useTranslation } from "react-i18next";

export type MobileTab = "form" | "results" | "history";

interface MobileTabsProps {
  activeTab: MobileTab;
  onTabChange: (tab: MobileTab) => void;
}

export function MobileTabs({ activeTab, onTabChange }: MobileTabsProps) {
  const { t } = useTranslation();

  const tabs: { id: MobileTab; label: string }[] = [
    { id: "form", label: t("nav.form") },
    { id: "results", label: t("nav.results") },
    { id: "history", label: t("nav.history") },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="bg-white border-t border-gray-200 shrink-0"
    >
      <div role="tablist" aria-orientation="horizontal" className="flex">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={activeTab === id}
            aria-controls={`tabpanel-${id}`}
            onClick={() => onTabChange(id)}
            className={[
              "flex-1 py-3 px-2 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500",
              activeTab === id
                ? "text-indigo-600 border-t-2 border-indigo-600 -mt-px"
                : "text-gray-500 hover:text-gray-700",
            ].join(" ")}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
