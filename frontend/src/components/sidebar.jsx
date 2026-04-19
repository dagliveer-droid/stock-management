import {
  ArchiveBoxIcon,
  SparklesIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export function Sidebar({
  items,
  activeView,
  onChangeView,
  open,
  onClose,
  isDarkMode,
}) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-80 transform border-r px-6 py-6 transition duration-300 lg:static lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      } ${
        isDarkMode
          ? "border-white/10 bg-slate-950/80 backdrop-blur"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="mb-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-950 shadow-soft">
            <ArchiveBoxIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-extrabold">StockPilot</p>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
              Stationery operations hub
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className={`rounded-2xl border p-2 lg:hidden ${
            isDarkMode ? "border-white/10" : "border-slate-200"
          }`}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      <div className={`mb-8 rounded-[28px] border p-5 ${isDarkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-slate-50"}`}>
        <div className="flex items-center gap-3">
          <SparklesIcon className="h-5 w-5 text-emerald-300" />
          <p className="text-sm font-semibold">Operations status</p>
        </div>
        <p className={`mt-3 text-sm leading-6 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
          Inventory health, alerts, and stock distribution are centralized here for quick daily decisions.
        </p>
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                active
                  ? "bg-brand-500 text-white shadow-soft"
                  : isDarkMode
                    ? "text-slate-300 hover:bg-white/6"
                    : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
