/// <reference types="vitest/globals" />
import { describe, it, expect, vi, beforeAll, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import type { ReactNode } from "react";
import i18n from "@/i18n";
import { LanguageProvider } from "@/context/LanguageContext";
import {
  AppStateProvider,
  useAppStateContext,
} from "@/context/AppStateContext";
import type { GenerationResult } from "@/context/AppStateContext";
import { ToastProvider } from "@/components/ui/Toast";
import { AppShell } from "./AppShell";
import { ResultsView } from "@/components/results";

beforeAll(async () => {
  await i18n.changeLanguage("pl");
});

/** Spy on window.matchMedia and make it report desktop or mobile. */
function spyMatchMedia(isDesktop: boolean) {
  return vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
    matches: query === "(min-width: 768px)" ? isDesktop : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn() as unknown as (event: Event) => boolean,
  }));
}

afterEach(() => {
  vi.restoreAllMocks();
});

/** Full provider tree mirroring main.tsx (without HistoryProvider — not needed here). */
function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <AppStateProvider>
        <ToastProvider>
          <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
        </ToastProvider>
      </AppStateProvider>
    </LanguageProvider>
  );
}

// ---------------------------------------------------------------------------
// Skip-link target tests
// ---------------------------------------------------------------------------

describe("AppShell — skip-link resolves to #main-content", () => {
  it("desktop: skip link href targets an existing #main-content element", () => {
    spyMatchMedia(true);
    render(
      <Providers>
        <AppShell />
      </Providers>,
    );

    const skipLink = screen.getByRole("link", { name: /Przejdź do treści/i });
    expect(skipLink).toHaveAttribute("href", "#main-content");
    expect(document.getElementById("main-content")).not.toBeNull();
  });

  it("mobile: skip link href targets an existing #main-content element", () => {
    spyMatchMedia(false);
    render(
      <Providers>
        <AppShell />
      </Providers>,
    );

    const skipLink = screen.getByRole("link", { name: /Przejdź do treści/i });
    expect(skipLink).toHaveAttribute("href", "#main-content");
    expect(document.getElementById("main-content")).not.toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Integration: results flow through real context boundary (mobile path)
// ---------------------------------------------------------------------------

const MOCK_RESULT: GenerationResult = {
  promptA: {} as never,
  promptB: {} as never,
  generatedAt: new Date("2026-01-01T12:00:00Z").toISOString(),
};

/** Minimal form slot that triggers generation via the real AppStateContext. */
function GenerateButton() {
  const { setGenerationResult } = useAppStateContext();
  return (
    <button type="button" onClick={() => setGenerationResult(MOCK_RESULT)}>
      Generate
    </button>
  );
}

describe("AppShell — results integration (mobile)", () => {
  it("auto-switches to results panel and renders ResultsView after generation", async () => {
    spyMatchMedia(false);
    const user = userEvent.setup();

    render(
      <Providers>
        <AppShell formSlot={<GenerateButton />} resultsSlot={<ResultsView />} />
      </Providers>,
    );

    // Initially on form tab: results panel hidden, form panel visible
    expect(document.getElementById("tabpanel-results")).toHaveAttribute(
      "hidden",
    );
    expect(document.getElementById("tabpanel-form")).not.toHaveAttribute(
      "hidden",
    );

    await user.click(screen.getByRole("button", { name: /generate/i }));

    // After generation MobileLayout auto-switches to results tab
    expect(document.getElementById("tabpanel-results")).not.toHaveAttribute(
      "hidden",
    );
    expect(document.getElementById("tabpanel-form")).toHaveAttribute("hidden");
    // ResultsView rendered and shows the results heading
    expect(screen.getByText("Wygenerowane prompty")).toBeInTheDocument();
  });
});
