export {
  generatePromptPair,
  generateEntryLabel,
  stripEmptyFields,
} from "./generator";

export type { WriteResult } from "./storage";
export {
  getHistory,
  addEntry,
  deleteEntry,
  getLanguagePreference,
  setLanguagePreference,
} from "./storage";

export type { ClipboardResult } from "./clipboard";
export { copyToClipboard } from "./clipboard";
