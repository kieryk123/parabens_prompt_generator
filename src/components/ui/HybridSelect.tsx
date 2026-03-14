import { useState, useEffect, useRef, useImperativeHandle } from "react";
import { useTranslation } from "react-i18next";
import type { DictionaryOption } from "@/data";
import { useFormFieldIds } from "../../context/form-field-context";

const CUSTOM_SENTINEL = "__custom__";

function isCustomValue(value: string, options: DictionaryOption[]): boolean {
  return value !== "" && !options.some((o) => o.value === value);
}

export interface HybridSelectHandle {
  focus(): void;
}

export interface HybridSelectProps {
  id: string;
  name: string;
  options: DictionaryOption[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  ref?: React.Ref<HybridSelectHandle>;
}

export function HybridSelect({
  id,
  name,
  options,
  value,
  onChange,
  onBlur,
  error,
  required,
  disabled,
  placeholder,
  ref,
}: HybridSelectProps) {
  const { t } = useTranslation();
  const tStr = t as (key: string) => string;

  const [isCustom, setIsCustom] = useState(() => isCustomValue(value, options));
  const [prevValue, setPrevValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  useImperativeHandle(ref, () => ({
    focus() {
      if (isCustom) {
        inputRef.current?.focus();
      } else {
        selectRef.current?.focus();
      }
    },
  }));

  // Sync isCustom whenever the controlled value changes externally.
  if (prevValue !== value) {
    setPrevValue(value);
    setIsCustom(isCustomValue(value, options));
  }

  useEffect(() => {
    if (isCustom) {
      inputRef.current?.focus();
    }
  }, [isCustom]);

  const fieldIds = useFormFieldIds();
  const isInsideFormField = fieldIds !== null;
  const ariaDescribedBy = fieldIds
    ? [fieldIds.descId, fieldIds.errId].filter(Boolean).join(" ") || undefined
    : undefined;

  const baseClasses = [
    "block w-full rounded-md border px-3 py-2 text-sm text-gray-900",
    "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
    error ? "border-red-500 bg-red-50" : "border-gray-300 bg-white",
  ].join(" ");

  if (isCustom) {
    return (
      <div className="flex flex-col gap-1">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            id={id}
            name={name}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            placeholder={placeholder ?? t("form.placeholders.custom_input")}
            required={required}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={ariaDescribedBy}
            className={[baseClasses, "flex-1"].join(" ")}
          />
          <button
            type="button"
            onClick={() => {
              setIsCustom(false);
              onChange("");
            }}
            className="px-3 py-2 text-sm text-indigo-600 hover:text-indigo-800 border border-indigo-300 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 whitespace-nowrap"
            aria-label={t("common.close")}
            title={t("common.close")}
          >
            &#8617;
          </button>
        </div>
        {!isInsideFormField && error && (
          <p role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <select
        ref={selectRef}
        id={id}
        name={name}
        value={value}
        onChange={(e) => {
          if (e.target.value === CUSTOM_SENTINEL) {
            setIsCustom(true);
            onChange("");
          } else {
            onChange(e.target.value);
          }
        }}
        onBlur={onBlur}
        required={required}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={ariaDescribedBy}
        className={baseClasses}
      >
        <option value="">—</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {tStr(o.labelKey)}
          </option>
        ))}
        <option value={CUSTOM_SENTINEL}>
          + {t("form.placeholders.custom_input")}
        </option>
      </select>
      {!isInsideFormField && error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
