import { CheckCircleIcon, ExclamationCircleIcon, XMarkIcon } from "@heroicons/react/24/outline";

export function ToastViewport({ toasts, onDismiss }) {
  return (
    <div className="fixed right-4 top-4 z-[60] flex w-full max-w-sm flex-col gap-3">
      {toasts.map((toast) => {
        const isError = toast.tone === "error";

        return (
          <div
            key={toast.id}
            className={`rounded-2xl border px-4 py-3 shadow-soft backdrop-blur ${
              isError
                ? "border-rose-400/20 bg-rose-500/10 text-rose-50"
                : "border-emerald-400/20 bg-emerald-500/10 text-emerald-50"
            }`}
          >
            <div className="flex items-start gap-3">
              {isError ? (
                <ExclamationCircleIcon className="mt-0.5 h-5 w-5 flex-none" />
              ) : (
                <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-none" />
              )}
              <p className="flex-1 text-sm font-semibold">{toast.title}</p>
              <button type="button" onClick={() => onDismiss(toast.id)}>
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
