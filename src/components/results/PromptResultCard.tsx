import { useTranslation } from "react-i18next";
import { JsonBlock, Button } from "@/components/ui";
import { useClipboard } from "@/hooks";
import type { PromptJSON } from "@/types";

export interface PromptResultCardProps {
  title: string;
  prompt: PromptJSON;
}

export function PromptResultCard({ title, prompt }: PromptResultCardProps) {
  const { t } = useTranslation();
  const { copy } = useClipboard();

  return (
    <section
      className="bg-white rounded-lg border border-gray-200 overflow-hidden"
      aria-label={title}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => copy(prompt)}
          aria-label={`${t("results.copy")} ${title}`}
        >
          {t("results.copy")}
        </Button>
      </div>
      <div className="p-4">
        <JsonBlock data={prompt} />
      </div>
    </section>
  );
}
