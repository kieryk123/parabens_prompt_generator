import type { TextareaHTMLAttributes } from "react";
import { useFormFieldIds } from "../../context/form-field-context";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  ref?: React.Ref<HTMLTextAreaElement>;
  error?: string;
}

export function TextArea({
  error,
  className = "",
  ref,
  "aria-describedby": ariaDescribedByProp,
  ...props
}: TextAreaProps) {
  const fieldIds = useFormFieldIds();
  const isInsideFormField = fieldIds !== null;
  const contextDescribedBy = fieldIds
    ? [fieldIds.descId, fieldIds.errId].filter(Boolean).join(" ") || undefined
    : undefined;
  const ariaDescribedBy =
    [ariaDescribedByProp, contextDescribedBy].filter(Boolean).join(" ") ||
    undefined;

  const baseClasses = [
    "block w-full rounded-md border px-3 py-2 text-sm text-gray-900",
    "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
    "resize-y min-h-[80px]",
    error ? "border-red-500 bg-red-50" : "border-gray-300 bg-white",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1">
      <textarea
        ref={ref}
        {...props}
        aria-invalid={!!error}
        aria-describedby={ariaDescribedBy}
        className={baseClasses}
      />
      {!isInsideFormField && error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
