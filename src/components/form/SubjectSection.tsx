import { useState } from "react";
import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormTrigger,
} from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormField, HybridSelect, RadioGroup } from "@/components/ui";
import {
  ethnicity as ethnicityOptions,
  skinTone as skinToneOptions,
  height as heightOptions,
  build as buildOptions,
  pose as poseOptions,
  hairColor as hairColorOptions,
  hairLength as hairLengthOptions,
  hairStyle as hairStyleOptions,
  eyeColor as eyeColorOptions,
  upperClothing as upperClothingOptions,
  lowerClothing as lowerClothingOptions,
  prop as propOptions,
  type DictionaryOption,
} from "@/data";
import { BARE_CHEST_VALUES } from "@/data";
import type { PromptSetFormValues } from "@/types";

const GENDER_OPTIONS: DictionaryOption[] = [
  { value: "female", labelKey: "form.options.gender.female" },
  { value: "male", labelKey: "form.options.gender.male" },
];

export interface SubjectSectionProps {
  subjectKey: "subject_1" | "subject_2";
  subjectNumber: 1 | 2;
  control: Control<PromptSetFormValues>;
  errors: FieldErrors<PromptSetFormValues>;
  trigger: UseFormTrigger<PromptSetFormValues>;
  defaultOpen?: boolean;
}

export function SubjectSection({
  subjectKey,
  subjectNumber,
  control,
  errors,
  trigger,
  defaultOpen = false,
}: SubjectSectionProps) {
  const { t } = useTranslation();
  const [isMobileExpanded, setIsMobileExpanded] = useState(defaultOpen);
  const panelId = `subject-panel-${subjectKey}`;

  const subjectErrors = errors[subjectKey];
  const fid = (field: string) => `${subjectKey}-${field}`;

  return (
    <section
      aria-labelledby={`${subjectKey}-heading`}
      className="rounded-lg border border-gray-200 overflow-hidden"
    >
      {/* Section header with mobile accordion toggle */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
        <h2
          id={`${subjectKey}-heading`}
          className="text-sm font-semibold uppercase tracking-wide text-gray-600"
        >
          {t(`form.sections.subject${subjectNumber}`)}
        </h2>
        <button
          type="button"
          onClick={() => setIsMobileExpanded((prev) => !prev)}
          aria-expanded={isMobileExpanded}
          aria-controls={panelId}
          className="sm:hidden p-1 rounded text-gray-500 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <svg
            className={[
              "h-4 w-4 transition-transform",
              isMobileExpanded ? "rotate-180" : "",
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
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {/* Field panel: always visible on sm+; toggled on mobile */}
      <div
        id={panelId}
        className={`space-y-4 p-4${!isMobileExpanded ? " hidden sm:block" : ""}`}
      >
        {/* Gender */}
        <FormField
          id={fid("gender")}
          label={t("form.fields.gender")}
          error={subjectErrors?.gender?.message}
          required
        >
          <Controller
            name={`${subjectKey}.gender`}
            control={control}
            render={({ field }) => (
              <RadioGroup
                id={fid("gender")}
                name={field.name}
                options={GENDER_OPTIONS}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={subjectErrors?.gender?.message}
                required
              />
            )}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Age */}
          <FormField
            id={fid("age")}
            label={t("form.fields.age")}
            error={subjectErrors?.age?.message}
            required
          >
            <Controller
              name={`${subjectKey}.age`}
              control={control}
              render={({ field }) => (
                <input
                  id={fid("age")}
                  type="text"
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder={t("form.placeholders.age")}
                  required
                  aria-invalid={!!subjectErrors?.age}
                  className={[
                    "block w-full rounded-md border px-3 py-2 text-sm text-gray-900",
                    "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
                    subjectErrors?.age
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300 bg-white",
                  ].join(" ")}
                />
              )}
            />
          </FormField>

          {/* Ethnicity */}
          <FormField
            id={fid("ethnicity")}
            label={t("form.fields.ethnicity")}
            error={subjectErrors?.ethnicity?.message}
            required
          >
            <Controller
              name={`${subjectKey}.ethnicity`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("ethnicity")}
                  name={field.name}
                  options={ethnicityOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.ethnicity?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Skin tone */}
          <FormField
            id={fid("skin_tone")}
            label={t("form.fields.skin_tone")}
            error={subjectErrors?.skin_tone?.message}
            required
          >
            <Controller
              name={`${subjectKey}.skin_tone`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("skin_tone")}
                  name={field.name}
                  options={skinToneOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.skin_tone?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Height */}
          <FormField
            id={fid("height")}
            label={t("form.fields.height")}
            error={subjectErrors?.height?.message}
            required
          >
            <Controller
              name={`${subjectKey}.height`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("height")}
                  name={field.name}
                  options={heightOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.height?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Build */}
          <FormField
            id={fid("build")}
            label={t("form.fields.build")}
            error={subjectErrors?.build?.message}
            required
          >
            <Controller
              name={`${subjectKey}.build`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("build")}
                  name={field.name}
                  options={buildOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.build?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Pose */}
          <FormField
            id={fid("pose")}
            label={t("form.fields.pose")}
            error={subjectErrors?.pose?.message}
            required
          >
            <Controller
              name={`${subjectKey}.pose`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("pose")}
                  name={field.name}
                  options={poseOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.pose?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Hair Color */}
          <FormField
            id={fid("hair_color")}
            label={t("form.fields.hair_color")}
            error={subjectErrors?.hair_color?.message}
            required
          >
            <Controller
              name={`${subjectKey}.hair_color`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("hair_color")}
                  name={field.name}
                  options={hairColorOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.hair_color?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Hair Length */}
          <FormField
            id={fid("hair_length")}
            label={t("form.fields.hair_length")}
            error={subjectErrors?.hair_length?.message}
            required
          >
            <Controller
              name={`${subjectKey}.hair_length`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("hair_length")}
                  name={field.name}
                  options={hairLengthOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.hair_length?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Hair Type / Style */}
          <FormField
            id={fid("hair_type_or_style")}
            label={t("form.fields.hair_type_or_style")}
            error={subjectErrors?.hair_type_or_style?.message}
            required
          >
            <Controller
              name={`${subjectKey}.hair_type_or_style`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("hair_type_or_style")}
                  name={field.name}
                  options={hairStyleOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.hair_type_or_style?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Eyes */}
          <FormField
            id={fid("eyes")}
            label={t("form.fields.eyes")}
            error={subjectErrors?.eyes?.message}
            required
          >
            <Controller
              name={`${subjectKey}.eyes`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("eyes")}
                  name={field.name}
                  options={eyeColorOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.eyes?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Upper Clothing — triggers text_carrier revalidation on bare chest selection */}
          <FormField
            id={fid("upper_clothing")}
            label={t("form.fields.upper_clothing")}
            error={subjectErrors?.upper_clothing?.message}
            required
          >
            <Controller
              name={`${subjectKey}.upper_clothing`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("upper_clothing")}
                  name={field.name}
                  options={upperClothingOptions}
                  value={field.value}
                  onChange={(val) => {
                    field.onChange(val);
                    if (
                      (BARE_CHEST_VALUES as readonly string[]).includes(val)
                    ) {
                      trigger("text.text_carrier");
                    }
                  }}
                  onBlur={field.onBlur}
                  error={subjectErrors?.upper_clothing?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Lower Clothing */}
          <FormField
            id={fid("lower_clothing")}
            label={t("form.fields.lower_clothing")}
            error={subjectErrors?.lower_clothing?.message}
            required
          >
            <Controller
              name={`${subjectKey}.lower_clothing`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("lower_clothing")}
                  name={field.name}
                  options={lowerClothingOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.lower_clothing?.message}
                  required
                />
              )}
            />
          </FormField>

          {/* Prop (optional) */}
          <FormField
            id={fid("prop")}
            label={t("form.fields.prop")}
            error={subjectErrors?.prop?.message}
          >
            <Controller
              name={`${subjectKey}.prop`}
              control={control}
              render={({ field }) => (
                <HybridSelect
                  id={fid("prop")}
                  name={field.name}
                  options={propOptions}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={subjectErrors?.prop?.message}
                />
              )}
            />
          </FormField>
        </div>
      </div>
    </section>
  );
}
