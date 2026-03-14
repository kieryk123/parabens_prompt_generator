import { useTranslation } from "react-i18next";

export interface FallbackFormPlaceholderProps {
  checked: [boolean, boolean, boolean];
  onToggle: (index: number) => void;
}

export function FallbackFormPlaceholder({
  checked,
  onToggle,
}: FallbackFormPlaceholderProps) {
  const { t } = useTranslation();

  const items = [
    t("form.sections.scene"),
    t("form.sections.subject1"),
    t("form.sections.subject2"),
  ];

  return (
    <div className="p-6 space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
        {t("nav.form")}
      </p>
      <ul className="space-y-3">
        {items.map((label, i) => (
          <li key={label} className="flex items-center gap-3">
            <input
              id={`placeholder-check-${i}`}
              type="checkbox"
              checked={checked[i]}
              onChange={() => onToggle(i)}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
            <label
              htmlFor={`placeholder-check-${i}`}
              className="text-sm text-gray-700 cursor-pointer select-none"
            >
              {label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
