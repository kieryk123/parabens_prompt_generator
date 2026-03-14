import { useState } from "react";
import {
  getHistory,
  addEntry as storageAddEntry,
  deleteEntry as storageDeleteEntry,
} from "@/lib";
import { generateEntryLabel } from "@/lib";
import type { WriteResult } from "@/lib";
import type { HistoryEntry } from "@/types";
import type { PromptSetFormData } from "@/types";
import type { PromptJSON } from "@/types";

export function useHistory() {
  const [entries, setEntries] = useState<HistoryEntry[]>(() => getHistory());

  const refresh = () => {
    setEntries(getHistory());
  };

  const addEntry = (
    formData: PromptSetFormData,
    promptA: PromptJSON,
    promptB: PromptJSON,
  ): WriteResult => {
    const entry: HistoryEntry = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      formData,
      promptA,
      promptB,
      label: generateEntryLabel(formData),
    };
    const result = storageAddEntry(entry);
    if (result.success) {
      setEntries(getHistory());
    }
    return result;
  };

  const deleteEntry = (id: string): WriteResult => {
    const result = storageDeleteEntry(id);
    if (result.success) {
      setEntries(getHistory());
    }
    return result;
  };

  const getEntry = (id: string): HistoryEntry | null => {
    return entries.find((e) => e.id === id) ?? null;
  };

  return { entries, addEntry, deleteEntry, getEntry, refresh };
}
