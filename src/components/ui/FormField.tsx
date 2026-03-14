import { type ReactNode, useState, useCallback, useRef } from "react";
import { FormFieldContext } from "../../context/form-field-context";

export interface FormFieldProps {
  id: string;
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  description,
  error,
  required,
  children,
}: FormFieldProps) {
  const labelId = `${id}-label`;
  const descId = description ? `${id}-desc` : undefined;
  const errId = error ? `${id}-err` : undefined;

  const [hasLabelClickHandler, setHasLabelClickHandler] = useState(false);
  const labelClickHandlerRef = useRef<(() => void) | null>(null);

  const registerLabelClickHandler = useCallback(
    (handler: (() => void) | null) => {
      labelClickHandlerRef.current = handler;
      setHasLabelClickHandler(handler !== null);
    },
    [],
  );

  return (
    <FormFieldContext.Provider
      value={{ labelId, descId, errId, registerLabelClickHandler }}
    >
      <div className="flex flex-col gap-1">
        <label
          id={labelId}
          htmlFor={hasLabelClickHandler ? undefined : id}
          onClick={
            hasLabelClickHandler
              ? (e) => {
                  e.preventDefault();
                  labelClickHandlerRef.current?.();
                }
              : undefined
          }
          className="text-sm font-medium text-gray-700"
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-1 text-red-500">
              *
            </span>
          )}
        </label>
        {descId && (
          <span id={descId} className="text-xs text-gray-500">
            {description}
          </span>
        )}
        {children}
        {error && (
          <p id={errId} role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}
      </div>
    </FormFieldContext.Provider>
  );
}
