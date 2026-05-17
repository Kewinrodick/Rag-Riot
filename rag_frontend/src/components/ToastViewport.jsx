import { useEffect } from "react";
import Toast from "./Toast";
import { useAppStore } from "../store/useAppStore";

function ToastViewport() {
  const toasts = useAppStore((state) => state.toasts);
  const removeToast = useAppStore((state) => state.removeToast);

  useEffect(() => {
    if (!toasts.length) {
      return undefined;
    }

    const timers = toasts.map((toast) =>
      window.setTimeout(() => removeToast(toast.id), toast.duration || 3200),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [removeToast, toasts]);

  return (
    <div className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex items-start sm:left-auto sm:right-6 sm:top-6 sm:w-[min(92vw,24rem)]">
      <div className="flex w-full flex-col gap-3 sm:w-[min(92vw,24rem)]">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast toast={toast} onDismiss={removeToast} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ToastViewport;
