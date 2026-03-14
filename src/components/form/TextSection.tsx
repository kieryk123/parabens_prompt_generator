import { useEffect } from "react";
import {
  Controller,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormSetValue,
} from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormField, HybridSelect, TextArea } from "@/components/ui";
import { textCarrier as textCarrierOptions } from "@/data";
import { BARE_CHEST_VALUES } from "@/data";
import type { PromptSetFormValues } from "@/types";

interface TextSectionProps {
  control: Control<PromptSetFormValues>;
  errors: FieldErrors<PromptSetFormValues>;
  setValue: UseFormSetValue<PromptSetFormValues>;
}

export function TextSection({ control, errors, setValue }: TextSectionProps) {
  const { t } = useTranslation();

  const [upperClothing1, upperClothing2, currentCarrier] = useWatch({
    control,
    name: [
      "subject_1.upper_clothing",
      "subject_2.upper_clothing",
      "text.text_carrier",
    ],
  });

  const isUpperClothingBlocked =
    (BARE_CHEST_VALUES as readonly string[]).includes(upperClothing1 ?? "") ||
    (BARE_CHEST_VALUES as readonly string[]).includes(upperClothing2 ?? "");

  // Auto-clear text_carrier when the "upper clothing" option becomes unavailable
  useEffect(() => {
    if (isUpperClothingBlocked && currentCarrier === "upper clothing") {
      setValue("text.text_carrier", "", { shouldValidate: true });
    }
  }, [isUpperClothingBlocked, currentCarrier, setValue]);

  const filteredCarrierOptions = isUpperClothingBlocked
    ? textCarrierOptions.filter((opt) => opt.value !== "upper clothing")
    : textCarrierOptions;

  return (
    <section aria-labelledby="text-section-heading" className="space-y-4">
      <h2
        id="text-section-heading"
        className="text-sm font-semibold uppercase tracking-wide text-gray-500 border-b border-gray-200 pb-2"
      >
        {t("form.sections.text")}
      </h2>

      {isUpperClothingBlocked && (
        <p
          role="status"
          className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-3 py-2"
        >
          {t("validation.textCarrierBlocked")}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="text-personalized-text"
          label={t("form.fields.personalized_text")}
          error={errors.text?.personalized_text?.message}
        >
          <Controller
            name="text.personalized_text"
            control={control}
            render={({ field }) => (
              <TextArea
                id="text-personalized-text"
                name={field.name}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder={t("form.placeholders.personalized_text")}
                error={errors.text?.personalized_text?.message}
              />
            )}
          />
        </FormField>

        <FormField
          id="text-text-carrier"
          label={t("form.fields.text_carrier")}
          error={errors.text?.text_carrier?.message}
        >
          <Controller
            name="text.text_carrier"
            control={control}
            render={({ field }) => (
              <HybridSelect
                id="text-text-carrier"
                name={field.name}
                options={filteredCarrierOptions}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.text?.text_carrier?.message}
              />
            )}
          />
        </FormField>
      </div>
    </section>
  );
}
