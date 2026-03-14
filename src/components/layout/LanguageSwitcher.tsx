import { useLanguage } from "@/hooks";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Select language"
      className="flex items-center"
    >
      <button
        type="button"
        onClick={() => setLanguage("pl")}
        aria-pressed={language === "pl"}
        aria-label="Polski"
        className={[
          "px-2 py-1 text-xs font-semibold border rounded-l-md transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-indigo-500",
          language === "pl"
            ? "bg-indigo-600 text-white border-indigo-600"
            : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50",
        ].join(" ")}
      >
        PL
      </button>
      <button
        type="button"
        onClick={() => setLanguage("pt")}
        aria-pressed={language === "pt"}
        aria-label="Português"
        className={[
          "px-2 py-1 text-xs font-semibold border border-l-0 rounded-r-md transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-indigo-500",
          language === "pt"
            ? "bg-indigo-600 text-white border-indigo-600"
            : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50",
        ].join(" ")}
      >
        PT
      </button>
    </div>
  );
}
