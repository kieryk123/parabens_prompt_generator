import { useCallback, useState, type ReactNode } from "react";
import {
  ToastContext,
  type ToastItem,
  type ToastType,
} from "../../context/toast-context";

const typeClasses: Record<ToastType, string> = {
  success: "bg-green-600",
  error: "bg-red-600",
  info: "bg-indigo-600",
};

const typeIcons: Record<ToastType, string> = {
  success: "✓",
  error: "✕",
  info: "i",
};

const AUTO_DISMISS_MS = 3000;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "info") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, AUTO_DISMISS_MS);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toasts.length > 0 && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Notifications"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-4 z-50 flex flex-col gap-2 w-[calc(100vw-2rem)] md:w-auto md:max-w-sm pointer-events-none"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              role="status"
              className={[
                "flex items-center gap-3 text-white text-sm font-medium px-4 py-3 rounded-md shadow-lg",
                typeClasses[toast.type],
              ].join(" ")}
            >
              <span
                aria-hidden="true"
                className="shrink-0 h-5 w-5 flex items-center justify-center rounded-full bg-white/20 text-xs font-bold"
              >
                {typeIcons[toast.type]}
              </span>
              <span>{toast.message}</span>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}
