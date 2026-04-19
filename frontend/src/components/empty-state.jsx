import { InboxIcon } from "@heroicons/react/24/outline";

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  compact = false,
  isDarkMode = true,
}) {
  return (
    <div
      className={`rounded-[28px] border border-dashed text-center ${
        compact ? "p-5" : "p-10"
      } ${isDarkMode ? "border-white/15" : "border-slate-300"}`}
    >
      <div
        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
          isDarkMode ? "bg-white/5" : "bg-slate-100"
        }`}
      >
        <InboxIcon className={`h-7 w-7 ${isDarkMode ? "text-slate-300" : "text-slate-500"}`} />
      </div>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className={`mx-auto mt-2 max-w-md text-sm leading-6 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
        {description}
      </p>
      {actionLabel ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
