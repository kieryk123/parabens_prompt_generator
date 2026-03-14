import { useRef, useImperativeHandle, useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { DictionaryOption } from "@/data";
import { useFormFieldIds } from "../../context/form-field-context";

export interface RadioGroupHandle {
  focus(): void;
}

export interface RadioGroupProps {
  id: string;
  name: string;
  options: DictionaryOption[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  ref?: React.Ref<RadioGroupHandle>;
}

export function RadioGroup({
  id,
  name,
  options,
  value,
  onChange,
  onBlur,
  error,
  required,
  disabled,
  "aria-labelledby": ariaLabelledByProp,
  "aria-describedby": ariaDescribedByProp,
  ref,
}: RadioGroupProps) {
  const { t } = useTranslation();
  const tStr = t as (key: string) => string;

  const firstInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    focus() {
      firstInputRef.current?.focus();
    },
  }));

  const fieldIds = useFormFieldIds();
  const isInsideFormField = fieldIds !== null;
  const standaloneErrorId = `${id}-error`;
  const ariaLabelledBy = ariaLabelledByProp ?? fieldIds?.labelId;
  const ariaDescribedBy =
    [
      ariaDescribedByProp,
      fieldIds?.descId,
      fieldIds?.errId,
      !isInsideFormField && error ? standaloneErrorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const register = fieldIds?.registerLabelClickHandler ?? null;

  useEffect(() => {
    if (!register) return;
    register(() => {
      const container = containerRef.current;
      if (!container) return;
      const checked = container.querySelector<HTMLInputElement>(
        'input[type="radio"]:checked',
      );
      const first = container.querySelector<HTMLInputElement>(
        'input[type="radio"]:not([disabled])',
      );
      (checked ?? first)?.focus();
    });
    return () => {
      register(null);
    };
  }, [register]);

  return (
    <div
      role="radiogroup"
      id={id}
      ref={containerRef}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      aria-required={required}
      aria-invalid={!!error}
      className="flex flex-col gap-1"
    >
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {options.map((option, index) => {
          const optionId = `${id}-opt-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                ref={index === 0 ? firstInputRef : undefined}
                type="radio"
                id={optionId}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                onBlur={onBlur}
                required={required}
                disabled={disabled}
                className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
              />
              <span className="text-sm text-gray-700">
                {tStr(option.labelKey)}
              </span>
            </label>
          );
        })}
      </div>
      {!isInsideFormField && error && (
        <p id={standaloneErrorId} role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
