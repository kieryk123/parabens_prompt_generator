import { useTranslation } from "react-i18next";
import { useToast } from "@/context/toast-context";
import { copyToClipboard } from "@/lib";
import type { ClipboardResult } from "@/lib";
import type { PromptJSON } from "@/types";

export function useClipboard() {
  const { t } = useTranslation();
  const { showToast } = useToast();

  const copy = async (json: PromptJSON): Promise<ClipboardResult> => {
    let serialized: string;
    try {
      serialized = JSON.stringify(json, null, 2);
    } catch {
      showToast(t("common.copyError"), "error");
      return { success: false, error: "SERIALIZATION_ERROR" };
    }
    const result = await copyToClipboard(serialized);
    if (result.success) {
      showToast(t("common.copySuccess"), "success");
    } else {
      showToast(t("common.copyError"), "error");
    }
    return result;
  };

  return { copy };
}
