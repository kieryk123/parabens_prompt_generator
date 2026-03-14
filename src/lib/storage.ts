import type { HistoryEntry } from "@/types";
import { MAX_HISTORY_ENTRIES } from "@/data/constants";

const HISTORY_KEY = "parabens_history";
const LANG_KEY = "parabens_lang";

export interface WriteResult {
  success: boolean;
  error?: string;
}

export function getHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as HistoryEntry[];
  } catch {
    return [];
  }
}

export function addEntry(entry: HistoryEntry): WriteResult {
  try {
    const current = getHistory();
    const updated = [entry, ...current].slice(0, MAX_HISTORY_ENTRIES);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return { success: true };
  } catch {
    return { success: false, error: "STORAGE_WRITE_ERROR" };
  }
}

export function deleteEntry(id: string): WriteResult {
  try {
    const current = getHistory();
    const updated = current.filter((e) => e.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return { success: true };
  } catch {
    return { success: false, error: "STORAGE_WRITE_ERROR" };
  }
}

type Language = "pl" | "pt";
const VALID_LANGUAGES: ReadonlySet<string> = new Set(["pl", "pt"]);

export function getLanguagePreference(): Language {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored && VALID_LANGUAGES.has(stored)) return stored as Language;
    return "pl";
  } catch {
    return "pl";
  }
}

export function setLanguagePreference(lang: Language): WriteResult {
  try {
    localStorage.setItem(LANG_KEY, lang);
    return { success: true };
  } catch {
    return { success: false, error: "STORAGE_WRITE_ERROR" };
  }
}
