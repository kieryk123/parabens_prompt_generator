import type { PromptSetFormData } from "./form";
import type { PromptJSON } from "./prompt";

export interface HistoryEntry {
  id: string;
  createdAt: string; // ISO 8601
  formData: PromptSetFormData;
  promptA: PromptJSON;
  promptB: PromptJSON;
  label: string;
}
