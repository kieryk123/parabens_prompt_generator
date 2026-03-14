import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Toolbar } from "./Toolbar";
import { LocalDataNotice } from "./LocalDataNotice";
import { DesktopLayout } from "./DesktopLayout";
import { MobileLayout } from "./MobileLayout";
import { FallbackFormPlaceholder } from "./FallbackFormPlaceholder";
import { useFormReadiness } from "@/hooks";
import { useDirtyState } from "@/hooks";

const DESKTOP_BREAKPOINT = "(min-width: 768px)";
const FALLBACK_REQUIRED = 3;

export interface AppShellProps {
  formSlot?: ReactNode;
  resultsSlot?: ReactNode;
  historySlot?: ReactNode;
  onNewSet?: () => void;
}

export function AppShell({
  formSlot,
  resultsSlot,
  historySlot,
  onNewSet,
}: AppShellProps) {
  const { t } = useTranslation();
  const { setFormReadiness, resetNonce } = useFormReadiness();
  const { setDirty } = useDirtyState();
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia(DESKTOP_BREAKPOINT).matches,
  );
  const [fallbackChecked, setFallbackChecked] = useState<
    [boolean, boolean, boolean]
  >([false, false, false]);
  // Derive-state-during-render pattern: reset checklist when resetNonce advances
  const [prevResetNonce, setPrevResetNonce] = useState(resetNonce);
  if (prevResetNonce !== resetNonce) {
    setPrevResetNonce(resetNonce);
    setFallbackChecked([false, false, false]);
  }

  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_BREAKPOINT);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Publish fallback readiness + dirty only when no real form is mounted
  useEffect(() => {
    if (formSlot != null) {
      // Real form manages its own readiness and dirty state — do nothing
      return;
    }
    const completedCount = fallbackChecked.filter(Boolean).length;
    setFormReadiness(FALLBACK_REQUIRED, completedCount);
    setDirty(completedCount > 0);
  }, [formSlot, fallbackChecked, setFormReadiness, setDirty]);

  const toggleFallback = (i: number) => {
    setFallbackChecked((prev) => {
      const next = [...prev] as [boolean, boolean, boolean];
      next[i] = !next[i];
      return next;
    });
  };

  const placeholder = (text: string) => (
    <div className="flex items-center justify-center p-8 text-sm text-gray-400">
      {text}
    </div>
  );

  const form = formSlot ?? (
    <FallbackFormPlaceholder
      checked={fallbackChecked}
      onToggle={toggleFallback}
    />
  );
  const results = resultsSlot ?? placeholder(t("results.empty"));
  const history = historySlot ?? placeholder(t("history.emptyState"));

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-2 focus:left-2 focus:bg-white focus:text-indigo-600 focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg focus:border focus:border-indigo-300 focus:outline-none"
      >
        {t("common.skipToContent")}
      </a>
      <Toolbar onNewSet={onNewSet} />
      <LocalDataNotice />
      <div className="flex-1 overflow-hidden">
        {isDesktop ? (
          <DesktopLayout
            formSlot={form}
            resultsSlot={results}
            historySlot={history}
          />
        ) : (
          <MobileLayout
            formSlot={form}
            resultsSlot={results}
            historySlot={history}
          />
        )}
      </div>
    </div>
  );
}
