import { Controller, type Control, type FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormField, RadioGroup } from "@/components/ui";
import type { DictionaryOption } from "@/data";
import type { PromptSetFormValues } from "@/types";

const SELFIE_HOLDER_OPTIONS: DictionaryOption[] = [
  { value: "subject_1", labelKey: "form.options.selfie_holder.subject_1" },
  { value: "subject_2", labelKey: "form.options.selfie_holder.subject_2" },
];

interface SelfieHolderSelectorProps {
  control: Control<PromptSetFormValues>;
  errors: FieldErrors<PromptSetFormValues>;
}

export function SelfieHolderSelector({
  control,
  errors,
}: SelfieHolderSelectorProps) {
  const { t } = useTranslation();

  return (
    <div className="rounded-lg bg-indigo-50 border border-indigo-100 p-4">
      <FormField
        id="selfie-holder"
        label={t("form.fields.selfie_holder")}
        error={errors.selfie_holder?.message}
        required
      >
        <Controller
          name="selfie_holder"
          control={control}
          render={({ field }) => (
            <RadioGroup
              id="selfie-holder"
              name={field.name}
              options={SELFIE_HOLDER_OPTIONS}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.selfie_holder?.message}
              required
            />
          )}
        />
      </FormField>
    </div>
  );
}
