/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { PromptJSON, PromptSetFormData } from "@/types";

export interface GenerationResult {
  promptA: PromptJSON;
  promptB: PromptJSON;
  generatedAt: string;
}

export interface AppStateContextValue {
  generationResult: GenerationResult | null;
  isStale: boolean;
  isDirty: boolean;
  setGenerationResult: (result: GenerationResult) => void;
  markAsStale: () => void;
  clearResults: () => void;
  setDirty: (dirty: boolean) => void;
  /** Number of required form fields (0 when form readiness is not yet instrumented). */
  requiredCount: number;
  /** Number of completed required form fields. */
  completedCount: number;
  setFormReadiness: (requiredCount: number, completedCount: number) => void;
  resetFormReadiness: () => void;
  /** Monotonically increasing nonce. Increments on each requestFormReset call. */
  resetNonce: number;
  /** Signal a full form reset: increments resetNonce and clears form readiness. */
  requestFormReset: () => void;
  /** Load form from a history entry: stores data, then increments resetNonce. */
  requestFormLoad: (data: PromptSetFormData) => void;
  /** Consume and clear the pending form data set by requestFormLoad. */
  consumePendingFormData: () => PromptSetFormData | null;
}

export const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [generationResult, setGenerationResultState] =
    useState<GenerationResult | null>(null);
  const [isStale, setIsStale] = useState(false);
  const [isDirty, setIsDirtyState] = useState(false);
  const [requiredCount, setRequiredCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [resetNonce, setResetNonce] = useState(0);
  const pendingFormDataRef = useRef<PromptSetFormData | null>(null);

  const setGenerationResult = (result: GenerationResult) => {
    setGenerationResultState(result);
    setIsStale(false);
    setIsDirtyState(false);
  };

  const markAsStale = () => {
    if (generationResult !== null) {
      setIsStale(true);
    }
  };

  const clearResults = () => {
    setGenerationResultState(null);
    setIsStale(false);
  };

  const setDirty = (dirty: boolean) => {
    setIsDirtyState(dirty);
    if (dirty && generationResult !== null) {
      setIsStale(true);
    }
  };

  const setFormReadiness = useCallback((req: number, comp: number) => {
    setRequiredCount(req);
    setCompletedCount(comp);
  }, []);

  const resetFormReadiness = useCallback(() => {
    setRequiredCount(0);
    setCompletedCount(0);
  }, []);

  const requestFormReset = useCallback(() => {
    setResetNonce((n) => n + 1);
    setRequiredCount(0);
    setCompletedCount(0);
  }, []);

  const requestFormLoad = useCallback((data: PromptSetFormData) => {
    pendingFormDataRef.current = data;
    setGenerationResultState(null);
    setIsStale(false);
    setResetNonce((n) => n + 1);
    setRequiredCount(0);
    setCompletedCount(0);
  }, []);

  const consumePendingFormData = useCallback((): PromptSetFormData | null => {
    const data = pendingFormDataRef.current;
    pendingFormDataRef.current = null;
    return data;
  }, []);

  return (
    <AppStateContext.Provider
      value={{
        generationResult,
        isStale,
        isDirty,
        setGenerationResult,
        markAsStale,
        clearResults,
        setDirty,
        requiredCount,
        completedCount,
        setFormReadiness,
        resetFormReadiness,
        resetNonce,
        requestFormReset,
        requestFormLoad,
        consumePendingFormData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppStateContext(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx)
    throw new Error("useAppStateContext must be used within AppStateProvider");
  return ctx;
}
