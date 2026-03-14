import { Controller, type Control, type FieldErrors } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormField } from "@/components/ui";
import type { PromptSetFormValues, ChangeLevel } from "@/types";

const CHANGE_LEVELS: ChangeLevel[] = ["low", "medium", "high"];

interface ChangeLevelSectionProps {
  control: Control<PromptSetFormValues>;
  errors: FieldErrors<PromptSetFormValues>;
}

export function ChangeLevelSection({
  control,
  errors,
}: ChangeLevelSectionProps) {
  const { t } = useTranslation();
  const tStr = t as (key: string) => string;

  return (
    <section
      aria-labelledby="change-level-section-heading"
      className="space-y-4"
    >
      <h2
        id="change-level-section-heading"
        className="text-sm font-semibold uppercase tracking-wide text-gray-500 border-b border-gray-200 pb-2"
      >
        {t("changeLevel.title")}
      </h2>

      <FormField
        id="change-level"
        label={t("form.fields.change_level")}
        error={errors.change_level?.message}
        required
      >
        <Controller
          name="change_level"
          control={control}
          render={({ field }) => (
            <div
              role="radiogroup"
              aria-required
              className="flex flex-col gap-2"
            >
              {CHANGE_LEVELS.map((level) => {
                const optId = `change-level-${level}`;
                const descId = `change-level-${level}-desc`;
                const isSelected = field.value === level;
                return (
                  <label
                    key={level}
                    htmlFor={optId}
                    className={[
                      "flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors",
                      isSelected
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-gray-200 hover:border-gray-300 bg-white",
                    ].join(" ")}
                  >
                    <input
                      type="radio"
                      id={optId}
                      name={field.name}
                      value={level}
                      checked={isSelected}
                      onChange={() => field.onChange(level)}
                      onBlur={field.onBlur}
                      aria-describedby={descId}
                      className="mt-0.5 shrink-0 accent-indigo-600"
                    />
                    <div>
                      <span className="block text-sm font-medium text-gray-800">
                        {tStr(`form.options.change_level.${level}`)}
                      </span>
                      <span
                        id={descId}
                        className="block text-xs text-gray-500 mt-0.5"
                      >
                        {tStr(`changeLevel.${level}Description`)}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          )}
        />
      </FormField>
    </section>
  );
}
