import { useTranslation } from "react-i18next";
import { Disclosure } from "@/components/ui";

const RULE_KEYS = [
  "photorealism",
  "selfieMode",
  "invisibleCamera",
  "negativePrompt",
  "emptyFieldsOmitted",
  "outputLanguage",
] as const;

type RuleKey = (typeof RULE_KEYS)[number];

export function GeneratorRulesPanel() {
  const { t } = useTranslation();

  return (
    <Disclosure title={t("generatorRules.title")}>
      <ul className="mt-2 space-y-1" aria-label={t("generatorRules.title")}>
        {RULE_KEYS.map((key: RuleKey) => (
          <li
            key={key}
            className="flex items-start gap-2 text-sm text-gray-600"
          >
            <span
              className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
              aria-hidden="true"
            >
              •
            </span>
            {t(`generatorRules.${key}`)}
          </li>
        ))}
      </ul>
    </Disclosure>
  );
}
