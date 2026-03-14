/// <reference types="vitest/globals" />
// @vitest-environment jsdom
import { describe, it, expect, beforeAll } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import { AppStateContext } from "@/context/AppStateContext";
import type {
  AppStateContextValue,
  GenerationResult,
} from "@/context/AppStateContext";
import { ToastContext } from "@/context/toast-context";
import type { ToastContextValue } from "@/context/toast-context";
import { ResultsView } from "./ResultsView";

const noop = () => {};
const toastCtx: ToastContextValue = { showToast: noop };

beforeAll(async () => {
  await i18n.changeLanguage("pl");
});

function makeContextValue(
  overrides: Partial<AppStateContextValue> = {},
): AppStateContextValue {
  return {
    generationResult: null,
    isStale: false,
    isDirty: false,
    setGenerationResult: () => {},
    markAsStale: () => {},
    clearResults: () => {},
    setDirty: () => {},
    requiredCount: 0,
    completedCount: 0,
    setFormReadiness: () => {},
    resetFormReadiness: () => {},
    resetNonce: 0,
    requestFormReset: () => {},
    requestFormLoad: () => {},
    consumePendingFormData: () => null,
    ...overrides,
  };
}

function renderResults(ctx: AppStateContextValue) {
  return render(
    <I18nextProvider i18n={i18n}>
      <ToastContext.Provider value={toastCtx}>
        <AppStateContext.Provider value={ctx}>
          <ResultsView />
        </AppStateContext.Provider>
      </ToastContext.Provider>
    </I18nextProvider>,
  );
}

const MOCK_RESULT: GenerationResult = {
  promptA: {} as never,
  promptB: {} as never,
  generatedAt: new Date("2026-01-01T12:00:00Z").toISOString(),
};

describe("ResultsView — empty state", () => {
  it("renders empty-state message when there is no result", () => {
    renderResults(makeContextValue({ generationResult: null }));
    expect(screen.getByText(/Wypełnij formularz/i)).toBeInTheDocument();
  });

  it("empty state has aria-live polite for screen reader announcements", () => {
    renderResults(makeContextValue({ generationResult: null }));
    const liveRegion = screen
      .getByText(/Wypełnij formularz/i)
      .closest("[aria-live]");
    expect(liveRegion).toHaveAttribute("aria-live", "polite");
  });
});

describe("ResultsView — with result", () => {
  it("shows the results title when a result exists", () => {
    renderResults(makeContextValue({ generationResult: MOCK_RESULT }));
    expect(screen.getByText("Wygenerowane prompty")).toBeInTheDocument();
  });

  it("does not show stale badge when result is fresh", () => {
    renderResults(
      makeContextValue({ generationResult: MOCK_RESULT, isStale: false }),
    );
    expect(screen.queryByText(/Wyniki nieaktualne/i)).not.toBeInTheDocument();
  });

  it("shows stale badge when isStale is true", () => {
    renderResults(
      makeContextValue({ generationResult: MOCK_RESULT, isStale: true }),
    );
    expect(screen.getByText(/Wyniki nieaktualne/i)).toBeInTheDocument();
  });

  it("stale badge is inside an aria-live polite region", () => {
    renderResults(
      makeContextValue({ generationResult: MOCK_RESULT, isStale: true }),
    );
    const badge = screen.getByText(/Wyniki nieaktualne/i);
    const liveRegion = badge.closest("[aria-live]");
    expect(liveRegion).toHaveAttribute("aria-live", "polite");
    expect(liveRegion).toHaveAttribute("aria-atomic", "true");
  });

  it("formats timestamp using active i18n language (pl), not browser default", () => {
    renderResults(makeContextValue({ generationResult: MOCK_RESULT }));
    // Derive the expected time from the same locale used by the component
    const expected = new Date(MOCK_RESULT.generatedAt).toLocaleTimeString(
      "pl",
      {
        hour: "2-digit",
        minute: "2-digit",
      },
    );
    expect(
      screen.getByText(new RegExp(expected.replace(":", ":"), "i")),
    ).toBeInTheDocument();
  });

  it("formats timestamp with pt locale when language is pt", async () => {
    await i18n.changeLanguage("pt");
    renderResults(makeContextValue({ generationResult: MOCK_RESULT }));
    const expected = new Date(MOCK_RESULT.generatedAt).toLocaleTimeString(
      "pt",
      {
        hour: "2-digit",
        minute: "2-digit",
      },
    );
    expect(
      screen.getByText(new RegExp(expected.replace(":", ":"), "i")),
    ).toBeInTheDocument();
    // Restore for other tests
    await act(() => i18n.changeLanguage("pl"));
  });
});
