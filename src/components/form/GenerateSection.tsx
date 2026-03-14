import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui";

export interface SectionReadiness {
  label: string;
  isComplete: boolean;
}

interface GenerateSectionProps {
  isReady: boolean;
  isFormValid: boolean;
  isSubmitting: boolean;
  sectionReadiness: SectionReadiness[];
}

export function GenerateSection({
  isReady,
  isFormValid,
  isSubmitting,
  sectionReadiness,
}: GenerateSectionProps) {
  const { t } = useTranslation();

  const incompleteSections = sectionReadiness
    .filter((s) => !s.isComplete)
    .map((s) => s.label);

  return (
    <section aria-label={t("form.actions.generate")} className="space-y-2 pt-2">
      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting || !isReady || !isFormValid}
        aria-busy={isSubmitting}
        className="w-full"
      >
        {t("form.actions.generate")}
      </Button>

      {!isReady && incompleteSections.length > 0 && (
        <p
          role="status"
          aria-live="polite"
          className="text-xs text-gray-500 text-center"
        >
          {t("validation.notReady")}
          {" — "}
          {incompleteSections.join(", ")}
        </p>
      )}

      {isReady && isFormValid && (
        <p
          role="status"
          aria-live="polite"
          className="text-xs text-emerald-600 text-center"
        >
          {t("readiness.complete")}
        </p>
      )}
    </section>
  );
}
