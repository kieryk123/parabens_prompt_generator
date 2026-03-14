import { useAppStateContext } from "@/context/AppStateContext";

export function useFormReadiness() {
  const {
    requiredCount,
    completedCount,
    setFormReadiness,
    resetFormReadiness,
    resetNonce,
    requestFormReset,
    consumePendingFormData,
  } = useAppStateContext();

  return {
    requiredCount,
    completedCount,
    setFormReadiness,
    resetFormReadiness,
    resetNonce,
    requestFormReset,
    consumePendingFormData,
  };
}
