/// <reference types="vitest/globals" />
// @vitest-environment jsdom
import { describe, it, expect, beforeAll } from "vitest";
import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import { AppStateContext } from "@/context/AppStateContext";
import type {
  AppStateContextValue,
  GenerationResult,
} from "@/context/AppStateContext";
import { MobileLayout } from "./MobileLayout";

// Minimal i18n setup for tests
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

function renderMobile(ctx: AppStateContextValue) {
  return render(
    <I18nextProvider i18n={i18n}>
      <AppStateContext.Provider value={ctx}>
        <MobileLayout
          formSlot={<div data-testid="form-slot">Form</div>}
          resultsSlot={<div data-testid="results-slot">Results</div>}
          historySlot={<div data-testid="history-slot">History</div>}
        />
      </AppStateContext.Provider>
    </I18nextProvider>,
  );
}

const MOCK_RESULT: GenerationResult = {
  promptA: {} as never,
  promptB: {} as never,
  generatedAt: new Date("2026-01-01T12:00:00Z").toISOString(),
};

describe("MobileLayout — skip-link target", () => {
  it("exposes #main-content on the mobile main element", () => {
    renderMobile(makeContextValue());
    expect(document.getElementById("main-content")).not.toBeNull();
  });
});

describe("MobileLayout — tab switching", () => {
  it("starts on the form tab with form panel visible", () => {
    renderMobile(makeContextValue());
    const formPanel = screen.getByRole("tabpanel", { name: /Formularz/i });
    expect(formPanel).not.toHaveAttribute("hidden");
  });

  it("auto-switches to results when generationResult appears", () => {
    const { rerender } = renderMobile(
      makeContextValue({ generationResult: null }),
    );

    rerender(
      <I18nextProvider i18n={i18n}>
        <AppStateContext.Provider
          value={makeContextValue({ generationResult: MOCK_RESULT })}
        >
          <MobileLayout
            formSlot={<div data-testid="form-slot">Form</div>}
            resultsSlot={<div data-testid="results-slot">Results</div>}
            historySlot={<div data-testid="history-slot">History</div>}
          />
        </AppStateContext.Provider>
      </I18nextProvider>,
    );

    const resultsPanel = screen.getByRole("tabpanel", { name: /Wyniki/i });
    expect(resultsPanel).not.toHaveAttribute("hidden");
    // form panel is hidden — query by id since ARIA name isn't computed for hidden elements
    const formPanel = document.getElementById("tabpanel-form");
    expect(formPanel).toHaveAttribute("hidden");
  });

  it("auto-switches back to form when resetNonce advances", () => {
    // Step 1: Initial render with no result — form tab is active
    const { rerender } = renderMobile(
      makeContextValue({ generationResult: null }),
    );
    expect(document.getElementById("tabpanel-form")).not.toHaveAttribute(
      "hidden",
    );

    // Step 2: Generation result appears — component auto-switches to results tab
    rerender(
      <I18nextProvider i18n={i18n}>
        <AppStateContext.Provider
          value={makeContextValue({ generationResult: MOCK_RESULT })}
        >
          <MobileLayout
            formSlot={<div data-testid="form-slot">Form</div>}
            resultsSlot={<div data-testid="results-slot">Results</div>}
            historySlot={<div data-testid="history-slot">History</div>}
          />
        </AppStateContext.Provider>
      </I18nextProvider>,
    );
    expect(document.getElementById("tabpanel-results")).not.toHaveAttribute(
      "hidden",
    );
    expect(document.getElementById("tabpanel-form")).toHaveAttribute("hidden");

    // Step 3: resetNonce advances — component auto-switches back to form tab
    rerender(
      <I18nextProvider i18n={i18n}>
        <AppStateContext.Provider
          value={makeContextValue({
            generationResult: MOCK_RESULT,
            resetNonce: 1,
          })}
        >
          <MobileLayout
            formSlot={<div data-testid="form-slot">Form</div>}
            resultsSlot={<div data-testid="results-slot">Results</div>}
            historySlot={<div data-testid="history-slot">History</div>}
          />
        </AppStateContext.Provider>
      </I18nextProvider>,
    );
    const formPanel = screen.getByRole("tabpanel", { name: /Formularz/i });
    expect(formPanel).not.toHaveAttribute("hidden");
  });
});
