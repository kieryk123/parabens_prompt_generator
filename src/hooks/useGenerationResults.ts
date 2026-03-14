import { useAppStateContext } from "@/context/AppStateContext";

export function useGenerationResults() {
  const {
    generationResult,
    isStale,
    setGenerationResult,
    markAsStale,
    clearResults,
  } = useAppStateContext();

  return {
    generationResult,
    isStale,
    setGenerationResult,
    markAsStale,
    clearResults,
  };
}
