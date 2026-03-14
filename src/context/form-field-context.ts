import { createContext, useContext } from "react";

export interface FormFieldIds {
  labelId: string;
  descId: string | undefined;
  errId: string | undefined;
  registerLabelClickHandler: (handler: (() => void) | null) => void;
}

export const FormFieldContext = createContext<FormFieldIds | null>(null);

export function useFormFieldIds(): FormFieldIds | null {
  return useContext(FormFieldContext);
}
