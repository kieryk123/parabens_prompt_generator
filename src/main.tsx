import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./i18n/index.ts";
import "./index.css";
import App from "@/App.tsx";
import { LanguageProvider } from "@/context/LanguageContext";
import { AppStateProvider } from "@/context/AppStateContext";
import { HistoryProvider } from "@/context/HistoryContext";
import { ToastProvider } from "@/components/ui/Toast";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <AppStateProvider>
        <HistoryProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </HistoryProvider>
      </AppStateProvider>
    </LanguageProvider>
  </StrictMode>,
);
