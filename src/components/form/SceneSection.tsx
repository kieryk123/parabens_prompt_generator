import { Controller, type Control, type FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormField, HybridSelect, RadioGroup, TextArea } from "@/components/ui";
import {
  location as locationOptions,
  framing as framingOptions,
  lighting as lightingOptions,
} from "@/data";
import type { DictionaryOption } from "@/data";
import type { PromptSetFormValues } from "@/types";

const ASPECT_RATIO_OPTIONS: DictionaryOption[] = [
  { value: "9:16", labelKey: "form.options.aspect_ratio.9:16" },
  { value: "16:9", labelKey: "form.options.aspect_ratio.16:9" },
];

interface SceneSectionProps {
  control: Control<PromptSetFormValues>;
  errors: FieldErrors<PromptSetFormValues>;
}

export function SceneSection({ control, errors }: SceneSectionProps) {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="scene-section-heading" className="space-y-4">
      <h2
        id="scene-section-heading"
        className="text-sm font-semibold uppercase tracking-wide text-gray-500 border-b border-gray-200 pb-2"
      >
        {t("form.sections.scene")}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="scene-location"
          label={t("form.fields.location")}
          error={errors.scene?.location?.message}
          required
        >
          <Controller
            name="scene.location"
            control={control}
            render={({ field }) => (
              <HybridSelect
                id="scene-location"
                name={field.name}
                options={locationOptions}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.scene?.location?.message}
                required
              />
            )}
          />
        </FormField>

        <FormField
          id="scene-framing"
          label={t("form.fields.framing")}
          error={errors.scene?.framing?.message}
          required
        >
          <Controller
            name="scene.framing"
            control={control}
            render={({ field }) => (
              <HybridSelect
                id="scene-framing"
                name={field.name}
                options={framingOptions}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.scene?.framing?.message}
                required
              />
            )}
          />
        </FormField>

        <FormField
          id="scene-lighting"
          label={t("form.fields.lighting")}
          error={errors.scene?.lighting?.message}
          required
        >
          <Controller
            name="scene.lighting"
            control={control}
            render={({ field }) => (
              <HybridSelect
                id="scene-lighting"
                name={field.name}
                options={lightingOptions}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.scene?.lighting?.message}
                required
              />
            )}
          />
        </FormField>

        <FormField
          id="scene-aspect-ratio"
          label={t("form.fields.aspect_ratio")}
          error={errors.scene?.aspect_ratio?.message}
          required
        >
          <Controller
            name="scene.aspect_ratio"
            control={control}
            render={({ field }) => (
              <RadioGroup
                id="scene-aspect-ratio"
                name={field.name}
                options={ASPECT_RATIO_OPTIONS}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.scene?.aspect_ratio?.message}
                required
              />
            )}
          />
        </FormField>
      </div>

      <FormField
        id="scene-custom-instructions"
        label={t("form.fields.custom_instructions")}
        error={errors.scene?.custom_instructions?.message}
      >
        <Controller
          name="scene.custom_instructions"
          control={control}
          render={({ field }) => (
            <TextArea
              id="scene-custom-instructions"
              name={field.name}
              value={field.value ?? ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.scene?.custom_instructions?.message}
            />
          )}
        />
      </FormField>
    </section>
  );
}
