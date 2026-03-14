import { useAppStateContext } from "@/context/AppStateContext";

export function useDirtyState() {
  const { isDirty, setDirty } = useAppStateContext();

  const markDirty = () => setDirty(true);
  const markPristine = () => setDirty(false);

  return { isDirty, markDirty, markPristine, setDirty };
}
